/** NINURTA KNOWLEDGE ATLAS — application shell & router */

import { makeT } from './i18n.js';
import { Store } from './store.js';
import { buildIndex, search as runSearch, groupResults } from './search.js';
import { esc, toast, L, tierBadge, evidenceBadge } from './ui.js';
import { printToPdf } from './export.js';
import { getTopic, TOPICS } from './data/index.js';

import * as dashboard from './views/dashboard.js';
import * as atlas from './views/atlas.js';
import * as explorer from './views/explorer.js';
import * as dossier from './views/dossier.js';
import * as texts from './views/texts.js';
import * as science from './views/science.js';
import * as comparative from './views/comparative.js';
import * as timeline from './views/timeline.js';
import * as graph from './views/graph.js';
import * as library from './views/library.js';
import * as settings from './views/settings.js';

const NAV = [
  ['dashboard', '/dashboard', '◧'],
  ['atlas', '/atlas', '◎'],
  ['explorer', '/explorer', '☰'],
  ['texts', '/texts', '▤'],
  ['science', '/science', '✦'],
  ['comparative', '/comparative', '⇄'],
  ['timeline', '/timeline', '◫'],
  ['graph', '/graph', '⬡'],
  ['library', '/library', '▣'],
  ['settings', '/settings', '⚙']
];

const store = new Store();
const searchIndex = buildIndex();

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/dashboard';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : '/' + pathPart;
  const params = {};
  if (queryPart) for (const [k, v] of new URLSearchParams(queryPart)) params[k] = v;
  return { path, params };
}

function routeOf(path) {
  const seg = path.split('/').filter(Boolean);
  if (!seg.length) return { view: dashboard, key: 'dashboard' };
  const [head, id] = seg;
  switch (head) {
    case 'dashboard': return { view: dashboard, key: 'dashboard' };
    case 'atlas': return { view: atlas, key: 'atlas', params: { domainId: id } };
    case 'explorer': return { view: explorer, key: 'explorer' };
    case 'topic': return { view: dossier, key: 'explorer', params: { id } };
    case 'texts': return { view: texts, key: 'texts' };
    case 'science': return { view: science, key: 'science' };
    case 'comparative': return { view: comparative, key: 'comparative' };
    case 'timeline': return { view: timeline, key: 'timeline' };
    case 'graph': return { view: graph, key: 'graph' };
    case 'library': return { view: library, key: 'library' };
    case 'settings': return { view: settings, key: 'settings' };
    default: return null;
  }
}

let lang = store.state.lang === 'en' ? 'en' : 'ar';
let t = makeT(lang);

function buildCtx() {
  return {
    store,
    state: store.state,
    lang,
    t,
    searchIndex,
    navigate: (to) => { location.hash = '#' + to; },
    toast,
    setLang: (l) => {
      lang = l === 'en' ? 'en' : 'ar';
      store.setLang(lang);
      t = makeT(lang);
      applyDocumentLang();
      renderShell();
      renderRoute();
    },
    printDoc: (html, title) => printToPdf(html, title),
    fmtYear: (year, l) => (year < 0 ? `${Math.abs(year)} ${l === 'ar' ? 'ق.م' : 'BCE'}` : `${year} ${l === 'ar' ? 'م' : 'CE'}`),
    TOPIC_OPTIONS: (excludeId) => TOPICS
      .filter((tp) => tp.id !== excludeId)
      .map((tp) => `<option value="${esc(tp.id)}">${esc(L(tp.title, lang))}</option>`)
      .join('')
  };
}

function applyDocumentLang() {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

/* ---------- shell ---------- */

function renderShell() {
  const navHost = document.getElementById('main-nav');
  const { path } = parseHash();
  const activeKey = routeOf(path)?.key || 'dashboard';

  navHost.innerHTML = NAV.map(([key, href]) => `
    <a class="nav-item ${activeKey === key ? 'is-on' : ''}" href="#${href}">
      <span class="nav-icon" aria-hidden="true">${NAV_ICON[key]}</span>
      <span class="nav-label">${esc(t('nav.' + key))}</span>
    </a>`).join('');

  document.getElementById('brand-name').textContent = t('app.name');
  document.getElementById('brand-tag').textContent = t('app.tagline');
  const searchInput = document.getElementById('global-search');
  searchInput.placeholder = t('common.searchPlaceholder');
  document.getElementById('lang-toggle').textContent = lang === 'ar' ? 'EN' : 'عربي';
}

const NAV_ICON = {
  dashboard: '◧', atlas: '◎', explorer: '⌕', texts: '▤', science: '✦',
  comparative: '⇄', timeline: '◫', graph: '⬡', library: '▣', settings: '⚙'
};

/* ---------- global search ---------- */

function wireGlobalSearch() {
  const input = document.getElementById('global-search');
  const resultsHost = document.getElementById('search-results');
  let hideTimer = null;

  const hide = () => { resultsHost.hidden = true; };

  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearTimeout(hideTimer);
    if (q.length < 2) { hide(); return; }
    const results = runSearch(searchIndex, q, { limit: 24 });
    if (!results.length) {
      resultsHost.innerHTML = `<div class="sr-empty">${esc(t('common.noResults'))}</div>`;
      resultsHost.hidden = false;
      return;
    }
    const groups = groupResults(results);
    const label = { topic: t('search.groupTopics'), claim: t('search.groupClaims'), concept: t('search.groupConcepts'), ref: t('search.groupRefs'), question: t('search.groupQuestions') };
    const order = ['topic', 'claim', 'concept', 'ref', 'question'];
    let html = '';
    for (const kind of order) {
      const items = groups[kind];
      if (!items.length) continue;
      html += `<div class="sr-group"><div class="sr-group-title">${esc(label[kind])}</div>`;
      html += items.slice(0, kind === 'topic' ? 6 : 3).map((r) => {
        const topic = getTopic(r.topicId);
        const title = lang === 'en' ? r.titleEn : r.titleAr;
        const evidence = r.evidence?.[0];
        return `<a class="sr-item" href="#/topic/${esc(r.topicId)}">
          <span class="sr-kind">${esc(label[kind])}</span>
          <span class="sr-title">${esc(title || r.id)}</span>
          ${topic && kind === 'topic' ? `<span class="sr-topic">${esc(L(topic.title, lang))}</span>` : ''}
          ${evidence ? evidenceBadge(evidence, t) : ''}
          ${r.tier ? tierBadge(r.tier, t) : ''}
        </a>`;
      }).join('');
      html += '</div>';
    }
    resultsHost.innerHTML = html;
    resultsHost.hidden = false;
    for (const a of resultsHost.querySelectorAll('a')) {
      a.addEventListener('click', () => {
        hide(); input.value = '';
        store.log('search', q, null);
      });
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const q = input.value.trim();
      hide();
      if (q) { store.log('search', q, null); location.hash = `#/explorer?q=${encodeURIComponent(q)}`; }
    }
    if (e.key === 'Escape') hide();
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#global-search') && !e.target.closest('#search-results')) hide();
  });
}

/* ---------- routing ---------- */

function renderRoute() {
  const main = document.getElementById('main-content');
  const { path, params } = parseHash();
  const route = routeOf(path);

  if (!route) {
    main.innerHTML = `
      <div class="view">
        <div class="empty card">
          <h2>${esc(t('error.notFound'))}</h2>
          <p>${esc(t('error.notFoundHint'))}</p>
          <a class="btn btn-gold" href="#/dashboard">${esc(t('error.home'))}</a>
        </div>
      </div>`;
    return;
  }

  const ctx = buildCtx();
  const mergedParams = { ...params, ...(route.params || {}) };
  main.innerHTML = route.view.render(ctx, mergedParams);
  if (route.view.mount) route.view.mount(main, ctx, mergedParams);

  // re-highlight nav (topic routes belong to explorer)
  const currentHref = '#/' + (path.split('/').filter(Boolean)[0] || 'dashboard');
  const activeHref = path.startsWith('/topic') ? '#/explorer' : currentHref;
  for (const el of document.querySelectorAll('.nav-item')) {
    el.classList.toggle('is-on', el.getAttribute('href') === activeHref);
  }

  try { window.scrollTo(0, 0); } catch { /* non-fatal */ }
}

/* ---------- boot ---------- */

function boot() {
  applyDocumentLang();
  renderShell();
  wireGlobalSearch();

  document.getElementById('lang-toggle').addEventListener('click', () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    store.setLang(next);
    lang = next;
    t = makeT(lang);
    store.log('langChange', lang, null);
    applyDocumentLang();
    renderShell();
    renderRoute();
  });

  const menuBtn = document.getElementById('menu-toggle');
  menuBtn.addEventListener('click', () => document.body.classList.toggle('nav-open'));

  document.getElementById('main-nav').addEventListener('click', (e) => {
    if (e.target.closest('.nav-item')) document.body.classList.remove('nav-open');
  });

  document.getElementById('nav-scrim').addEventListener('click', () => {
    document.body.classList.remove('nav-open');
  });

  window.addEventListener('hashchange', () => {
    renderShell();
    renderRoute();
    document.body.classList.remove('nav-open');
  });

  if (!location.hash) location.hash = '#/dashboard';
  renderRoute();
}

boot();
