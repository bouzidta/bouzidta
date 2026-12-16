/**
 * NINURTA KNOWLEDGE ATLAS — persistent state store
 * - localStorage-backed (adapter injectable so Node tests can use a fake)
 * - schema-versioned for forward migration
 * - handles backup export / import with validation
 */

export const STORAGE_KEY = 'ninurta.v1.state';

export const DEFAULT_STATE = () => ({
  version: 1,
  lang: 'ar',
  notebooks: [],      // {id, name, created}
  notes: [],          // {id, notebookId|null, topicId|null, refId|null, title, body, created, updated}
  bookmarks: [],      // {id, topicId, created}
  savedRefs: [],      // {id, refId, topicId, created}
  collections: [],    // {id, name, topicIds[], created}
  contradictions: [], // {id, topicId|null, question, status:'open'|'resolved', created, updated}
  crossRefs: [],      // {id, fromTopic, toTopic, note, created}
  history: [],        // {id, action, detail, topicId|null, ts}
  recentTopics: []    // [topicId…] most-recent-first, capped
});

const HISTORY_CAP = 200;
const RECENT_CAP = 12;

let seq = 0;
export function uid(prefix = 'id') {
  seq += 1;
  return `${prefix}-${Date.now().toString(36)}-${seq.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function safeStorage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch { /* ignore */ }
  return null;
}

function memoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    _mem: m
  };
}

export class Store {
  constructor(adapter) {
    this.adapter = adapter || safeStorage() || memoryStorage();
    this.state = this.load();
  }

  load() {
    try {
      const raw = this.adapter.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) return DEFAULT_STATE();
      return { ...DEFAULT_STATE(), ...parsed };
    } catch {
      return DEFAULT_STATE();
    }
  }

  persist() {
    try {
      this.adapter.setItem(STORAGE_KEY, JSON.stringify(this.state));
      return true;
    } catch {
      return false;
    }
  }

  /** Generic immutable-ish update: fn receives draft state, returns (possibly new) state. */
  update(fn) {
    const next = fn(this.state) || this.state;
    this.state = next;
    this.persist();
    return next;
  }

  setLang(lang) {
    this.update((s) => ({ ...s, lang: lang === 'en' ? 'en' : 'ar' }));
  }

  /* ---------- history & recents ---------- */

  log(action, detail, topicId = null) {
    this.update((s) => {
      const entry = { id: uid('h'), action, detail: String(detail || '').slice(0, 300), topicId, ts: Date.now() };
      return { ...s, history: [entry, ...s.history].slice(0, HISTORY_CAP) };
    });
  }

  pushRecent(topicId) {
    this.update((s) => ({
      ...s,
      recentTopics: [topicId, ...s.recentTopics.filter((x) => x !== topicId)].slice(0, RECENT_CAP)
    }));
  }

  /* ---------- notebooks & notes ---------- */

  addNotebook(name) {
    const nb = { id: uid('nb'), name: String(name || 'Notebook').slice(0, 120), created: Date.now() };
    this.update((s) => ({ ...s, notebooks: [...s.notebooks, nb] }));
    return nb;
  }

  removeNotebook(id) {
    this.update((s) => ({
      ...s,
      notebooks: s.notebooks.filter((n) => n.id !== id),
      notes: s.notes.map((n) => (n.notebookId === id ? { ...n, notebookId: null } : n))
    }));
  }

  addNote({ title = '', body = '', notebookId = null, topicId = null, refId = null } = {}) {
    const now = Date.now();
    const note = { id: uid('note'), notebookId, topicId, refId, title: String(title).slice(0, 200), body: String(body).slice(0, 20000), created: now, updated: now };
    this.update((s) => ({ ...s, notes: [note, ...s.notes] }));
    this.log('addNote', note.title || note.body.slice(0, 60), topicId);
    return note;
  }

  updateNote(id, patch) {
    this.update((s) => ({
      ...s,
      notes: s.notes.map((n) => (n.id === id ? { ...n, ...patch, updated: Date.now() } : n))
    }));
  }

  removeNote(id) {
    this.update((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
  }

  /* ---------- bookmarks & saved references ---------- */

  toggleBookmark(topicId) {
    const has = this.state.bookmarks.some((b) => b.topicId === topicId);
    if (has) {
      this.update((s) => ({ ...s, bookmarks: s.bookmarks.filter((b) => b.topicId !== topicId) }));
      return false;
    }
    this.update((s) => ({ ...s, bookmarks: [{ id: uid('bm'), topicId, created: Date.now() }, ...s.bookmarks] }));
    this.log('bookmark', topicId, topicId);
    return true;
  }

  isBookmarked(topicId) {
    return this.state.bookmarks.some((b) => b.topicId === topicId);
  }

  toggleSavedRef(refId, topicId) {
    const has = this.state.savedRefs.some((r) => r.refId === refId);
    if (has) {
      this.update((s) => ({ ...s, savedRefs: s.savedRefs.filter((r) => r.refId !== refId) }));
      return false;
    }
    this.update((s) => ({ ...s, savedRefs: [{ id: uid('sr'), refId, topicId, created: Date.now() }, ...s.savedRefs] }));
    this.log('saveRef', refId, topicId);
    return true;
  }

  isSavedRef(refId) {
    return this.state.savedRefs.some((r) => r.refId === refId);
  }

  /* ---------- collections ---------- */

  addCollection(name, topicIds = []) {
    const col = { id: uid('col'), name: String(name).slice(0, 120), topicIds: [...topicIds], created: Date.now() };
    this.update((s) => ({ ...s, collections: [...s.collections, col] }));
    return col;
  }

  toggleCollectionTopic(colId, topicId) {
    this.update((s) => ({
      ...s,
      collections: s.collections.map((c) => {
        if (c.id !== colId) return c;
        const has = c.topicIds.includes(topicId);
        return { ...c, topicIds: has ? c.topicIds.filter((t) => t !== topicId) : [...c.topicIds, topicId] };
      })
    }));
  }

  removeCollection(id) {
    this.update((s) => ({ ...s, collections: s.collections.filter((c) => c.id !== id) }));
  }

  /* ---------- contradiction tracking ---------- */

  addContradiction(question, topicId = null) {
    const now = Date.now();
    const item = { id: uid('ct'), topicId, question: String(question).slice(0, 500), status: 'open', created: now, updated: now };
    this.update((s) => ({ ...s, contradictions: [item, ...s.contradictions] }));
    this.log('addContradiction', item.question.slice(0, 80), topicId);
    return item;
  }

  setContradictionStatus(id, status) {
    this.update((s) => ({
      ...s,
      contradictions: s.contradictions.map((c) => (c.id === id ? { ...c, status, updated: Date.now() } : c))
    }));
    if (status === 'resolved') this.log('resolve', id, null);
  }

  removeContradiction(id) {
    this.update((s) => ({ ...s, contradictions: s.contradictions.filter((c) => c.id !== id) }));
  }

  /* ---------- cross references ---------- */

  addCrossRef(fromTopic, toTopic, note = '') {
    const x = { id: uid('x'), fromTopic, toTopic, note: String(note).slice(0, 500), created: Date.now() };
    this.update((s) => ({ ...s, crossRefs: [x, ...s.crossRefs] }));
    this.log('addCrossRef', `${fromTopic} ↔ ${toTopic}`, fromTopic);
    return x;
  }

  removeCrossRef(id) {
    this.update((s) => ({ ...s, crossRefs: s.crossRefs.filter((x) => x.id !== id) }));
  }

  /* ---------- backup ---------- */

  exportBackup() {
    return {
      app: 'ninurta-knowledge-atlas',
      version: 1,
      exportedAt: new Date().toISOString(),
      userData: JSON.parse(JSON.stringify(this.state))
    };
  }

  /** Returns {ok, error?}. On success replaces the workspace with imported data. */
  importBackup(payload) {
    if (!payload || payload.app !== 'ninurta-knowledge-atlas' || payload.version !== 1) {
      return { ok: false, error: 'unknown-schema' };
    }
    const d = payload.userData;
    if (!d || typeof d !== 'object' || !Array.isArray(d.notes) || !Array.isArray(d.notebooks) || !Array.isArray(d.history)) {
      return { ok: false, error: 'bad-structure' };
    }
    const merged = { ...DEFAULT_STATE(), ...d, version: 1 };
    // basic hygiene: coerce arrays
    for (const k of ['notebooks', 'notes', 'bookmarks', 'savedRefs', 'collections', 'contradictions', 'crossRefs', 'history', 'recentTopics']) {
      if (!Array.isArray(merged[k])) merged[k] = [];
    }
    this.state = merged;
    this.persist();
    this.log('import', 'backup restored', null);
    return { ok: true };
  }

  reset() {
    const lang = this.state.lang;
    this.state = { ...DEFAULT_STATE(), lang };
    this.persist();
  }

  /** Rough storage usage in bytes (best effort). */
  usageBytes() {
    try {
      const raw = this.adapter.getItem(STORAGE_KEY);
      return raw ? new TextEncoder().encode(raw).length : 0;
    } catch {
      return 0;
    }
  }
}

export default Store;
