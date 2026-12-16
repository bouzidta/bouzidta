/** Research Explorer — filters, search, sorted dossier list */

import { DOMAINS, TOPICS, EVIDENCE_CLASSES, getDomain } from '../data/index.js';
import { esc, evidenceBadge, topicCard, L } from '../ui.js';
import { search as runSearch } from '../search.js';

const SORTS = ['domain', 'title', 'evidence'];
const EVIDENCE_ORDER = { ESTABLISHED: 0, SUPPORTED: 1, DEBATED: 2, HYPOTHESIS: 3, SPECULATIVE: 4, SYMBOLIC: 5 };

export function render(ctx, params = {}) {
  const { t, lang, searchIndex } = ctx;
  const q = params.q || '';
  const domain = params.domain || '';
  const evidence = params.evidence || '';
  const sort = SORTS.includes(params.sort) ? params.sort : 'domain';

  let list = TOPICS.slice();
  if (domain) list = list.filter((tp) => tp.domainId === domain);
  if (evidence) list = list.filter((tp) => (tp.claims || []).some((c) => c.classification === evidence));

  let matchedIds = null;
  if (q.trim()) {
    const results = runSearch(searchIndex, q, { limit: 60 });
    matchedIds = new Set(results.filter((r) => r.kind === 'topic').map((r) => r.topicId));
    // also keep topics matched through inner docs
    for (const r of results) matchedIds.add(r.topicId);
    list = list.filter((tp) => matchedIds.has(tp.id));
  }

  if (sort === 'title') {
    list.sort((a, b) => L(a.title, lang).localeCompare(L(b.title, lang), lang === 'ar' ? 'ar' : 'en'));
  } else if (sort === 'evidence') {
    const best = (tp) => Math.min(...(tp.claims || []).map((c) => EVIDENCE_ORDER[c.classification] ?? 9));
    list.sort((a, b) => best(a) - best(b));
  } else {
    list.sort((a, b) => a.domainId.localeCompare(b.domainId) || L(a.title, lang).localeCompare(L(b.title, lang)));
  }

  const domainOpts = [`<option value="">${esc(t('common.allDomains'))}</option>`]
    .concat(DOMAINS.map((d) => `<option value="${esc(d.id)}" ${domain === d.id ? 'selected' : ''}>${esc(L(d.title, lang))}</option>`))
    .join('');
  const evOpts = [`<option value="">${esc(t('common.anyEvidence'))}</option>`]
    .concat(EVIDENCE_CLASSES.map((c) => `<option value="${c}" ${evidence === c ? 'selected' : ''}>${esc(t('evidence.' + c))}</option>`))
    .join('');
  const sortOpts = [
    ['domain', t('explorer.sortDomain')],
    ['title', t('explorer.sortTitle')],
    ['evidence', t('explorer.sortEvidence')]
  ].map(([v, label]) => `<option value="${v}" ${sort === v ? 'selected' : ''}>${esc(label)}</option>`).join('');

  return `
  <div class="view view-explorer">
    <div class="section-head">
      <h1>${esc(t('explorer.heading'))}</h1>
      <p>${esc(t('explorer.hint'))}</p>
    </div>

    <form class="filter-bar card" id="explorer-filters">
      <div class="filter-field grow">
        <label for="fx-q">${esc(t('common.search'))}</label>
        <input id="fx-q" name="q" type="search" value="${esc(q)}" placeholder="${esc(t('common.searchPlaceholder'))}">
      </div>
      <div class="filter-field">
        <label for="fx-domain">${esc(t('common.domain'))}</label>
        <select id="fx-domain" name="domain">${domainOpts}</select>
      </div>
      <div class="filter-field">
        <label for="fx-evidence">${esc(t('common.evidence'))}</label>
        <select id="fx-evidence" name="evidence">${evOpts}</select>
      </div>
      <div class="filter-field">
        <label for="fx-sort">${esc(t('explorer.sort'))}</label>
        <select id="fx-sort" name="sort">${sortOpts}</select>
      </div>
      <button class="btn btn-gold" type="submit">${esc(t('common.apply'))}</button>
      <a class="btn btn-ghost" href="#/explorer">${esc(t('explorer.reset'))}</a>
    </form>

    <p class="result-count">${list.length} ${esc(t('explorer.resultsCount'))}${q ? ` · «${esc(q)}»` : ''}</p>

    ${list.length
      ? `<div class="card-grid">${list.map((tp) => topicCard(tp, getDomain(tp.domainId), t, lang)).join('')}</div>`
      : `<div class="empty card">${esc(t('explorer.empty'))}</div>`}
  </div>`;
}

export function mount(mountEl, ctx, params) {
  const form = mountEl.querySelector('#explorer-filters');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const qs = new URLSearchParams();
    for (const [k, v] of fd.entries()) if (v) qs.set(k, String(v));
    const suffix = qs.toString();
    ctx.navigate('/explorer' + (suffix ? `?${suffix}` : ''));
  });
}

export default { render, mount };
