/**
 * End-to-end DOM integration tests — boots the REAL application (index.html +
 * js/main.js) inside jsdom and exercises navigation, search, filters,
 * workspace persistence, language switching, graph and RTL rendering.
 *
 * This is the closest automated equivalent of clicking through the app.
 */
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { JSDOM, VirtualConsole } from 'jsdom';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

let dom;
let win;
let doc;
let errors = [];

const wait = (ms = 30) => new Promise((r) => setTimeout(r, ms));

async function goto(hash) {
  win.location.hash = hash;
  await wait(45);
}

function fire(el, type, init = {}) {
  el.dispatchEvent(new win.Event(type, { bubbles: true, cancelable: true, ...init }));
}

before(async () => {
  const html = readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const vc = new VirtualConsole();
  vc.on('jsdomError', (e) => {
    // jsdom does not implement window.scrollTo / window.open — harmless here
    if (!/Not implemented/.test(String(e.message || e))) errors.push(String(e.message || e));
  });
  vc.on('error', (...args) => errors.push(args.join(' ')));

  dom = new JSDOM(html, {
    url: 'http://localhost:4173/',
    pretendToBeVisual: true,
    runScripts: 'outside-only',
    virtualConsole: vc
  });
  win = dom.window;
  doc = win.document;

  // expose browser globals for the application modules (defineProperty: some
  // globals are getter-only in modern Node)
  const defineGlobal = (name, value) => {
    try {
      Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
    } catch { /* leave native binding in place */ }
  };
  defineGlobal('window', win);
  defineGlobal('document', doc);
  defineGlobal('location', win.location);
  defineGlobal('localStorage', win.localStorage);
  defineGlobal('navigator', win.navigator);
  defineGlobal('FormData', win.FormData);
  defineGlobal('Event', win.Event);
  defineGlobal('HTMLElement', win.HTMLElement);
  defineGlobal('getComputedStyle', win.getComputedStyle.bind(win));

  await import(pathToFileURL(path.join(ROOT, 'js/main.js')).href);
  await wait(60);
});

after(() => {
  win?.close?.();
});

test('application boots: shell, RTL, Arabic default', () => {
  assert.equal(doc.documentElement.lang, 'ar');
  assert.equal(doc.documentElement.dir, 'rtl');
  assert.equal(doc.querySelectorAll('.nav-item').length, 10, 'ten nav sections');
  assert.ok(doc.getElementById('main-content').innerHTML.includes('view-dashboard'), 'dashboard rendered');
  assert.ok(doc.getElementById('brand-name').textContent.includes('أطلس'), 'Arabic brand');
  assert.ok(doc.getElementById('global-search').placeholder.includes('ابحث'), 'Arabic placeholder');
});

test('every route renders its view without errors', async () => {
  const routes = [
    ['#/dashboard', 'view-dashboard'],
    ['#/atlas', 'atlas-svg'],
    ['#/atlas/kabbalah', 'view-atlas'],
    ['#/explorer', 'explorer-filters'],
    ['#/texts', 'text-card'],
    ['#/science', 'sci-card'],
    ['#/comparative', 'compare-panel'],
    ['#/timeline', 'tl-canvas'],
    ['#/graph', 'gnode'],
    ['#/library', 'lib-body'],
    ['#/settings', 'set-export'],
    ['#/topic/maat-cosmic-order', 'view-dossier'],
    ['#/topic/cosmology-cmb-evidence', 'view-dossier'],
    ['#/nowhere-at-all', 'empty']
  ];
  for (const [hash, marker] of routes) {
    await goto(hash);
    const html = doc.getElementById('main-content').innerHTML;
    assert.ok(html.includes(marker), `${hash} → ${marker}`);
  }
  assert.deepEqual(errors, [], 'no application errors during routing');
});

test('global search finds topics and navigates to the dossier', async () => {
  await goto('#/dashboard');
  const input = doc.getElementById('global-search');
  input.value = 'ماعت';
  fire(input, 'input');
  await wait(30);

  const results = doc.getElementById('search-results');
  assert.equal(results.hidden, false, 'results panel visible');
  const items = results.querySelectorAll('.sr-item');
  assert.ok(items.length > 0, 'has results');

  const firstTopic = [...items].find((a) => a.getAttribute('href')?.startsWith('#/topic/'));
  assert.ok(firstTopic, 'topic result present');
  firstTopic.click();
  await wait(60);
  assert.ok(win.location.hash.startsWith('#/topic/'), 'navigated to dossier');
  assert.ok(doc.getElementById('main-content').innerHTML.includes('view-dossier'));
});

test('explorer filters re-route with query parameters', async () => {
  await goto('#/explorer');
  const form = doc.getElementById('explorer-filters');
  assert.ok(form, 'filter form present');
  form.querySelector('[name="domain"]').value = 'physics';
  form.querySelector('[name="evidence"]').value = 'HYPOTHESIS';
  fire(form, 'submit');
  await wait(60);
  assert.ok(win.location.hash.includes('domain=physics'), 'domain param routed');
  assert.ok(win.location.hash.includes('evidence=HYPOTHESIS'), 'evidence param routed');
  const cards = doc.querySelectorAll('.topic-card');
  assert.equal(cards.length, 1, 'single HYPOTHESIS physics dossier (inflation)');
});

test('explorer text query narrows results (Arabic + English)', async () => {
  await goto('#/explorer?q=epigenetics');
  let cards = doc.querySelectorAll('.topic-card');
  assert.equal(cards.length, 1, 'one dossier for epigenetics');
  assert.ok(cards[0].getAttribute('href').includes('epigenetics-inheritance-debate'));

  await goto('#/explorer?q=غلغيش');
  cards = doc.querySelectorAll('.topic-card');
  assert.ok(cards.length >= 1, 'Arabic query finds Gilgamesh');
});

test('dossier workspace actions persist to localStorage (survive refresh)', async () => {
  await goto('#/topic/gilgamesh-flood-tradition');

  // bookmark
  const bm = doc.getElementById('btn-bookmark');
  assert.ok(bm, 'bookmark button');
  bm.click();
  await wait(20);
  assert.ok(bm.textContent.includes('★'), 'bookmark toggled on');

  // save a reference
  const saveRef = doc.querySelector('[data-save-ref]');
  saveRef.click();
  await wait(20);
  assert.ok(saveRef.classList.contains('is-on'), 'reference saved');

  // add a note through the dossier form
  doc.getElementById('btn-note').click();
  await wait(10);
  doc.getElementById('nf-title').value = 'Integration note';
  doc.getElementById('nf-body').value = 'created by e2e test';
  doc.getElementById('nf-save').click();
  await wait(20);

  // "refresh": brand-new Store over the same localStorage sees the data
  const { Store } = await import(pathToFileURL(path.join(ROOT, 'js/store.js')).href);
  const restored = new Store(win.localStorage);
  assert.equal(restored.state.bookmarks.length, 1, 'bookmark persisted');
  assert.equal(restored.state.bookmarks[0].topicId, 'gilgamesh-flood-tradition');
  assert.equal(restored.state.savedRefs.length, 1, 'saved ref persisted');
  assert.equal(restored.state.notes.length, 1, 'note persisted');
  assert.equal(restored.state.notes[0].title, 'Integration note');
  assert.ok(restored.state.history.length > 0, 'history persisted');
  assert.ok(restored.state.recentTopics.includes('gilgamesh-flood-tradition'), 'recents persisted');
});

test('dossier export buttons produce downloads (MD) without errors', async () => {
  await goto('#/topic/maat-cosmic-order');
  // jsdom lacks URL.createObjectURL — downloadFile guards should keep it safe;
  // we assert the click path executes without throwing.
  try {
    doc.getElementById('btn-md').click();
    doc.getElementById('btn-print').click();
  } catch (e) {
    // URL.createObjectURL missing in jsdom is acceptable; anything else is a bug
    assert.ok(/createObjectURL|not implemented/i.test(String(e)), `unexpected error: ${e}`);
  }
  await wait(20);
});

test('library notebook creation works end-to-end', async () => {
  await goto('#/library');
  assert.ok(doc.getElementById('lib-body').innerHTML.includes('empty'), 'empty state first');

  doc.getElementById('lib-new-notebook').click();
  await wait(10);
  doc.getElementById('nb-name').value = 'Thesis chapter 1';
  doc.getElementById('nb-save').click();
  await wait(60);

  const body = doc.getElementById('lib-body').innerHTML;
  assert.ok(body.includes('Thesis chapter 1'), 'notebook listed');

  // tab switching via real clicks
  const notesTab = [...doc.querySelectorAll('.tab')].find((b) => b.dataset.tab === 'notes');
  notesTab.click();
  await wait(50);
  assert.ok(win.location.hash.includes('tab=notes'), 'tab routed');
  const notesBody = doc.getElementById('lib-body').innerHTML;
  assert.ok(notesBody.includes('Integration note') || notesBody.includes('empty'), 'notes tab shows persisted note or empty state');
});

test('contradiction tracking from dossier appears in library', async () => {
  await goto('#/topic/kabbalah-zohar-sefirot');
  const track = doc.querySelector('.track-contradiction');
  assert.ok(track, 'track button on contradiction rows');
  track.click();
  await wait(20);
  await goto('#/library?tab=contradictions');
  const body = doc.getElementById('lib-body').innerHTML;
  assert.ok(body.includes('open') || body.includes('مفتوح'), 'tracked contradiction listed');
});

test('language toggle flips direction, labels and persists', async () => {
  await goto('#/dashboard');
  doc.getElementById('lang-toggle').click();
  await wait(50);

  assert.equal(doc.documentElement.lang, 'en');
  assert.equal(doc.documentElement.dir, 'ltr');
  const navLabels = [...doc.querySelectorAll('.nav-label')].map((n) => n.textContent);
  assert.ok(navLabels.includes('Dashboard'), 'English nav');
  assert.ok(navLabels.includes('Knowledge Graph'), 'English nav item');
  assert.ok(doc.getElementById('brand-name').textContent.includes('NINURTA'), 'English brand');

  // persisted
  const raw = JSON.parse(win.localStorage.getItem('ninurta.v1.state'));
  assert.equal(raw.lang, 'en');

  // switch back to Arabic
  doc.getElementById('lang-toggle').click();
  await wait(50);
  assert.equal(doc.documentElement.dir, 'rtl');
});

test('knowledge graph renders 12 nodes, edges and node detail', async () => {
  await goto('#/graph');
  const nodes = doc.querySelectorAll('.gnode');
  assert.equal(nodes.length, 12, 'all topic nodes');
  const edges = doc.querySelectorAll('.edge');
  assert.ok(edges.length >= 30, 'connection edges drawn');
  assert.ok(doc.querySelectorAll('.legend-item').length >= 12, 'legend complete');

  nodes[0].dispatchEvent(new win.Event('click', { bubbles: true }));
  await wait(20);
  const detail = doc.getElementById('graph-detail').innerHTML;
  assert.ok(detail.includes('view-dossier') || detail.includes('node-detail'), 'node detail panel');
});

test('timeline renders markers and zoom controls', async () => {
  await goto('#/timeline');
  assert.ok(doc.querySelectorAll('.tl-marker').length >= 45, 'event markers');
  assert.ok(doc.querySelectorAll('.tl-list-item').length >= 45, 'list entries');
  doc.getElementById('tl-in').click();
  await wait(50);
  assert.ok(win.location.hash.includes('zoom=2'), 'zoom routed');
  const canvas = doc.querySelector('.tl-canvas');
  assert.ok(canvas.getAttribute('style').includes('width:2800px'), 'canvas widened');
});

test('comparative view connection filtering works', async () => {
  await goto('#/comparative');
  assert.ok(doc.querySelectorAll('.conn-card').length >= 20, 'all connections listed');
  const sel = doc.getElementById('conn-type');
  sel.value = 'influence';
  fire(sel, 'change');
  await wait(50);
  assert.ok(win.location.hash.includes('type=influence'), 'type filter routed');
  const cards = doc.querySelectorAll('.conn-card');
  assert.ok(cards.length >= 1 && cards.length < 20, 'filtered subset');
  assert.ok(doc.getElementById('main-content').innerHTML.includes('caution'), 'anti-inference rule shown');
});

test('settings data-health panel reports clean validation', async () => {
  await goto('#/settings');
  const html = doc.getElementById('main-content').innerHTML;
  assert.ok(html.includes('health-ok'), 'validation green');
  assert.ok(html.includes('set-export') && html.includes('set-import'), 'backup controls');
  assert.ok(html.includes('knowledge') || html.includes('معرف'), 'about section');
});

test('RTL logical layout classes present throughout', async () => {
  await goto('#/topic/hermetic-thoth-corpus');
  const html = doc.getElementById('main-content').innerHTML;
  assert.ok(html.includes('view-dossier'));
  assert.ok(html.includes('dossier-head'), 'dossier header');
  // no direction-breaking inline styles
  assert.ok(!/style="direction:\s*ltr"/.test(html), 'no forced LTR inline');
});

test('zero application errors accumulated across the whole session', () => {
  assert.deepEqual(errors, []);
});
