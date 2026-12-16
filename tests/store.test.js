/** Store persistence, workspace CRUD, backup export/import round-trip */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Store, DEFAULT_STATE, STORAGE_KEY, uid } from '../js/store.js';
import { parseBackup, backupToJson, topicToMarkdown, workspaceToMarkdown, safeFilename } from '../js/export.js';
import { getTopic } from '../js/data/index.js';

function memoryAdapter() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    _m: m
  };
}

test('store persists across instances sharing one adapter', () => {
  const adapter = memoryAdapter();
  const s1 = new Store(adapter);
  s1.addNotebook('Thesis');
  s1.addNote({ title: 'Ma\'at notes', body: 'body', topicId: 'maat-cosmic-order' });
  s1.toggleBookmark('gilgamesh-flood-tradition');

  const s2 = new Store(adapter);
  assert.equal(s2.state.notebooks.length, 1);
  assert.equal(s2.state.notes.length, 1);
  assert.equal(s2.state.bookmarks.length, 1);
  assert.equal(s2.state.notebooks[0].name, 'Thesis');
});

test('corrupted or version-mismatched storage falls back to defaults', () => {
  const bad1 = { getItem: () => '{not json', setItem: () => {}, removeItem: () => {} };
  const bad2 = { getItem: () => JSON.stringify({ version: 99 }), setItem: () => {}, removeItem: () => {} };
  assert.equal(new Store(bad1).state.version, 1);
  assert.deepEqual(new Store(bad2).state.notes, []);
});

test('history is capped and logged with actions', () => {
  const s = new Store(memoryAdapter());
  for (let i = 0; i < 260; i++) s.log('search', `q${i}`);
  assert.equal(s.state.history.length, 200);
  assert.equal(s.state.history[0].action, 'search');
});

test('recent topics de-duplicate and cap', () => {
  const s = new Store(memoryAdapter());
  for (let i = 0; i < 20; i++) s.pushRecent('maat-cosmic-order');
  s.pushRecent('gilgamesh-flood-tradition');
  assert.equal(s.state.recentTopics[0], 'gilgamesh-flood-tradition');
  assert.ok(s.state.recentTopics.length <= 12);
});

test('bookmark & saved-reference toggles are reversible', () => {
  const s = new Store(memoryAdapter());
  assert.equal(s.toggleBookmark('maat-cosmic-order'), true);
  assert.equal(s.isBookmarked('maat-cosmic-order'), true);
  assert.equal(s.toggleBookmark('maat-cosmic-order'), false);
  assert.equal(s.isBookmarked('maat-cosmic-order'), false);

  assert.equal(s.toggleSavedRef('ref-allen-2005', 'maat-cosmic-order'), true);
  assert.equal(s.isSavedRef('ref-allen-2005'), true);
  assert.equal(s.toggleSavedRef('ref-allen-2005', 'maat-cosmic-order'), false);
});

test('contradiction tracking flips status and survives persistence', () => {
  const adapter = memoryAdapter();
  const s = new Store(adapter);
  const c = s.addContradiction('Is Zohar late?', 'kabbalah-zohar-sefirot');
  assert.equal(c.status, 'open');
  s.setContradictionStatus(c.id, 'resolved');
  const s2 = new Store(adapter);
  assert.equal(s2.state.contradictions[0].status, 'resolved');
});

test('backup export → JSON → import round-trip preserves workspace', () => {
  const s = new Store(memoryAdapter());
  s.addNotebook('Field notes');
  s.addNote({ title: 'N', body: 'B', topicId: 'cosmology-cmb-evidence' });
  s.toggleBookmark('maat-cosmic-order');
  s.addContradiction('Q1', null);
  s.addCrossRef('maat-cosmic-order', 'hermetic-thoth-corpus', 'syncretism');

  const json = backupToJson(s.exportBackup());
  const parsed = parseBackup(json);
  assert.equal(parsed.ok, true);

  const fresh = new Store(memoryAdapter());
  const res = fresh.importBackup(parsed.payload);
  assert.equal(res.ok, true);
  assert.equal(fresh.state.notebooks[0].name, 'Field notes');
  assert.equal(fresh.state.notes.length, 1);
  assert.equal(fresh.state.bookmarks.length, 1);
  assert.equal(fresh.state.contradictions.length, 1);
  assert.equal(fresh.state.crossRefs.length, 1);
});

test('import rejects foreign / malformed backups', () => {
  assert.equal(parseBackup('not json at all').ok, false);
  assert.equal(parseBackup(JSON.stringify({ app: 'other', version: 1 })).ok, false);
  assert.equal(parseBackup(JSON.stringify({ app: 'ninurta-knowledge-atlas', version: 2 })).ok, false);
  assert.equal(parseBackup(JSON.stringify({ app: 'ninurta-knowledge-atlas', version: 1, userData: {} })).ok, false);

  const s = new Store(memoryAdapter());
  assert.equal(s.importBackup({ app: 'x' }).ok, false);
});

test('reset keeps language preference only', () => {
  const s = new Store(memoryAdapter());
  s.setLang('en');
  s.addNotebook('X');
  s.reset();
  assert.equal(s.state.lang, 'en');
  assert.equal(s.state.notebooks.length, 0);
  assert.deepEqual(Object.keys(s.state).sort(), Object.keys(DEFAULT_STATE()).sort());
});

test('markdown export contains dossier sections & classification', () => {
  const topic = getTopic('maat-cosmic-order');
  const md = topicToMarkdown(topic, { lang: 'ar' });
  assert.match(md, /^# /m);
  assert.match(md, /ماعت/);
  assert.match(md, /ESTABLISHED|DEBATED|SPECULATIVE|SYMBOLIC/);
  assert.match(md, /المراجع/);
  assert.match(md, /أسئلة مفتوحة/);
  const mdEn = topicToMarkdown(topic, { lang: 'en' });
  assert.match(mdEn, /References/);
  assert.match(mdEn, /Open questions/);
});

test('workspace markdown reflects actual workspace contents', () => {
  const s = new Store(memoryAdapter());
  s.addNotebook('Alpha');
  s.addNote({ title: 'Note-1', body: 'hello world' });
  s.addContradiction('Contradiction?');
  const md = workspaceToMarkdown(s.state);
  assert.match(md, /Alpha/);
  assert.match(md, /Note-1/);
  assert.match(md, /Contradiction\?/);
});

test('safeFilename strips path traversal and illegal characters', () => {
  assert.equal(safeFilename('../../etc/passwd'), '..-..-etc-passwd');
  assert.equal(safeFilename('a/b\\c:d'), 'a-b-c-d');
  assert.ok(!/[\\/:*?"<>|]/.test(safeFilename('weird <> name')));
  assert.ok(safeFilename('').length > 0);
});

test('uid produces unique ids', () => {
  const ids = new Set();
  for (let i = 0; i < 500; i++) ids.add(uid('x'));
  assert.equal(ids.size, 500);
});

test('storage key namespacing is stable', () => {
  assert.equal(STORAGE_KEY, 'ninurta.v1.state');
});
