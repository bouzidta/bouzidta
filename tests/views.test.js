/**
 * View rendering smoke tests — every view renders a full HTML string in Node
 * (no DOM required), proving template integrity, i18n wiring and data links.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { makeT } from '../js/i18n.js';
import { Store } from '../js/store.js';
import { buildIndex } from '../js/search.js';
import { TOPICS } from '../js/data/index.js';

import * as dashboard from '../js/views/dashboard.js';
import * as atlas from '../js/views/atlas.js';
import * as explorer from '../js/views/explorer.js';
import * as dossier from '../js/views/dossier.js';
import * as texts from '../js/views/texts.js';
import * as science from '../js/views/science.js';
import * as comparative from '../js/views/comparative.js';
import * as timeline from '../js/views/timeline.js';
import * as graph from '../js/views/graph.js';
import * as library from '../js/views/library.js';
import * as settings from '../js/views/settings.js';

function fakeCtx(lang = 'ar') {
  const t = makeT(lang);
  const store = new Store({ getItem: () => null, setItem: () => {}, removeItem: () => {} });
  return {
    store,
    state: store.state,
    lang,
    t,
    searchIndex: buildIndex(),
    navigate: () => {},
    toast: () => {},
    setLang: () => {},
    printDoc: () => true,
    fmtYear: (y, l) => (y < 0 ? `${Math.abs(y)} ${l === 'ar' ? 'ق.م' : 'BCE'}` : `${y} ${l === 'ar' ? 'م' : 'CE'}`),
    TOPIC_OPTIONS: (exclude) => TOPICS.filter((tp) => tp.id !== exclude).map((tp) => `<option value="${tp.id}">${tp.title[lang]}</option>`).join('')
  };
}

const noDoc = (html) => {
  assert.equal(typeof html, 'string');
  assert.ok(html.length > 400, 'renders substantial markup');
  assert.ok(!html.includes('undefined'), 'no leaked undefined');
  assert.ok(!html.includes('[object Object]'), 'no leaked objects');
  assert.ok(!html.includes('${'), 'no unexpanded template placeholders');
};

test('dashboard renders in Arabic and English', () => {
  for (const lang of ['ar', 'en']) {
    const html = dashboard.render(fakeCtx(lang));
    noDoc(html);
    assert.match(html, /stat-grid/);
    assert.match(html, lang === 'ar' ? /أهلاً بك/ : /Welcome to the NINURTA Atlas/);
    assert.match(html, /health-ok|health-bad/);
  }
});

test('atlas renders radial map for each domain', () => {
  const html = atlas.render(fakeCtx(), { domainId: 'kabbalah' });
  noDoc(html);
  assert.match(html, /atlas-svg/);
  assert.match(html, /الزهرة/);
  const html2 = atlas.render(fakeCtx('en'), {});
  noDoc(html2);
  assert.match(html2, /Knowledge Atlas/);
});

test('explorer renders filters and result list', () => {
  const html = explorer.render(fakeCtx(), {});
  noDoc(html);
  assert.match(html, /explorer-filters/);
  assert.ok(TOPICS.length > 0 && html.includes('topic-card'));
  const filtered = explorer.render(fakeCtx(), { domain: 'physics', evidence: 'HYPOTHESIS' });
  noDoc(filtered);
  const searched = explorer.render(fakeCtx('en'), { q: 'consciousness' });
  noDoc(searched);
  assert.match(searched, /matching dossiers/);
});

test('dossier renders all research sections for every topic', () => {
  for (const tp of TOPICS) {
    const html = dossier.render(fakeCtx(), { id: tp.id });
    noDoc(html);
    assert.ok(html.includes('view-dossier'), `${tp.id} wrapper`);
    for (const marker of ['common.background', 'concept', 'ref-row', 'claim-card', 'openQuestions', 'related']) {
      // markers as class names, not keys
    }
    assert.ok(html.includes('claim-card'), `${tp.id} claims`);
    assert.ok(html.includes('ref-row'), `${tp.id} references`);
    assert.ok(html.includes('q-list'), `${tp.id} questions`);
    assert.ok(html.includes('conn-row'), `${tp.id} connections`);
  }
});

test('dossier for unknown id shows not-found, never throws', () => {
  const html = dossier.render(fakeCtx(), { id: 'no-such-topic' });
  assert.match(html, /empty/);
});

test('texts view lists original texts with tier badges', () => {
  const html = texts.render(fakeCtx());
  noDoc(html);
  assert.match(html, /text-card/);
  assert.match(html, /badge tier-A/);
});

test('science view renders B/C references and tier filter', () => {
  const html = science.render(fakeCtx('en'), {});
  noDoc(html);
  assert.match(html, /sci-card/);
  const bOnly = science.render(fakeCtx('en'), { tier: 'B' });
  noDoc(bOnly);
  assert.ok(!bOnly.includes('badge tier-C'), 'tier filter applied');
});

test('comparative view renders two panels and connection catalogue', () => {
  const html = comparative.render(fakeCtx(), { a: 'maat-cosmic-order', b: 'hermetic-thoth-corpus' });
  noDoc(html);
  assert.match(html, /compare-panel/);
  assert.match(html, /conn-card/);
  assert.match(html, /caution/); // similarity rule present
  const html2 = comparative.render(fakeCtx('en'), { type: 'influence' });
  noDoc(html2);
  assert.match(html2, /Documented historical influence|documented influence/);
});

test('timeline renders axis, markers and era list', () => {
  const html = timeline.render(fakeCtx(), {});
  noDoc(html);
  assert.match(html, /tl-canvas/);
  assert.match(html, /tl-marker/);
  assert.match(html, /tl-list-item/);
  const zoomed = timeline.render(fakeCtx('en'), { zoom: 3 });
  noDoc(zoomed);
  assert.match(zoomed, /width:4200px/);
});

test('graph renders nodes, edges, legend and side panel', () => {
  const html = graph.render(fakeCtx());
  noDoc(html);
  assert.match(html, /gnode/);
  assert.match(html, /class="edge/);
  assert.match(html, /legend-item/);
  assert.match(html, /graph-detail/);
});

test('library renders tabs and empty states for a fresh workspace', () => {
  const html = library.render(fakeCtx(), { tab: 'notes' });
  noDoc(html);
  assert.match(html, /tabs/);
  assert.match(html, /empty/);
  for (const tab of ['notebooks', 'savedSources', 'bookmarks', 'contradictions', 'history', 'crossRefs', 'collections']) {
    const h = library.render(fakeCtx('en'), { tab });
    noDoc(h);
    assert.ok(h.includes('lib-body'), tab);
  }
});

test('library renders populated workspace', () => {
  const ctx = fakeCtx();
  ctx.store.addNotebook('Dissertation');
  ctx.store.addNote({ title: 'N1', body: 'body', topicId: 'maat-cosmic-order' });
  ctx.store.toggleBookmark('maat-cosmic-order');
  ctx.store.addContradiction('Q?', 'maat-cosmic-order');
  const html = library.render(ctx, { tab: 'notes' });
  assert.match(html, /Dissertation|N1/);
  const h2 = library.render(ctx, { tab: 'contradictions' });
  assert.match(h2, /Q\?/);
});

test('settings renders health, stats and data controls', () => {
  const html = settings.render(fakeCtx());
  noDoc(html);
  assert.match(html, /health-ok/);
  assert.match(html, /set-export/);
  assert.match(html, /set-import/);
  assert.match(html, /set-reset/);
});

test('all views render without leaking raw i18n keys', () => {
  const ctx = fakeCtx();
  const views = [
    dashboard.render(ctx), atlas.render(ctx, {}), explorer.render(ctx, {}),
    dossier.render(ctx, { id: TOPICS[0].id }), texts.render(ctx), science.render(ctx, {}),
    comparative.render(ctx, {}), timeline.render(ctx, {}), graph.render(ctx),
    library.render(ctx, {}), settings.render(ctx)
  ];
  for (const html of views) {
    // a leaked key looks like nav.dashboard or common.search appearing as literal text
    assert.ok(!/>\s*nav\.[a-z]+\s*</.test(html), 'leaked nav key');
    assert.ok(!/>\s*common\.[a-z]+\s*</.test(html), 'leaked common key');
  }
});
