/** Comparative Studies view — side-by-side topic comparison + connection catalogue */

import { TOPICS, CONNECTIONS, getTopic, getDomain, CONNECTION_TYPES } from '../data/index.js';
import { esc, evidenceBadge, tierBadge, L, connTypePill } from '../ui.js';

function conceptOverlap(a, b, lang) {
  const norm = (s) => String(s).toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '');
  const tokensOf = (topic) => {
    const set = new Set();
    for (const c of topic.concepts) {
      for (const part of `${c.term.ar} ${c.term.en}`.split(/[\s/(),.«»:]+/)) {
        const p = norm(part);
        if (p.length > 3) set.add(p);
      }
    }
    return set;
  };
  const ta = tokensOf(a);
  const tb = tokensOf(b);
  const shared = [...ta].filter((x) => tb.has(x));
  return shared.slice(0, 10);
}

export function render(ctx, params = {}) {
  const { t, lang } = ctx;

  const a = getTopic(params.a) || getTopic('maat-cosmic-order') || TOPICS[0];
  const b = getTopic(params.b) || getTopic('gilgamesh-flood-tradition') || TOPICS[1];
  const typeFilter = CONNECTION_TYPES.includes(params.type) ? params.type : '';

  let conns = CONNECTIONS.slice();
  if (typeFilter) conns = conns.filter((c) => c.type === typeFilter);
  conns.sort((x, y) => x.type.localeCompare(y.type));

  const options = (selectedId, exclude) => TOPICS
    .filter((tp) => tp.id !== exclude)
    .map((tp) => `<option value="${esc(tp.id)}" ${tp.id === selectedId ? 'selected' : ''}>${esc(L(tp.title, lang))}</option>`)
    .join('');

  const shared = conceptOverlap(a, b, lang);

  const connCards = conns.map((c) => {
    const fa = getTopic(c.from);
    const fb = getTopic(c.to);
    const refs = (c.references || []).map((rf) => {
      const tp = getTopic(rf.topicId);
      const ref = tp?.references?.find((r) => r.id === rf.refId) || tp?.originalTexts?.find((r) => r.id === rf.refId);
      if (!ref) return '';
      return `<li class="muted small">${tierBadge(ref.tier, t)} ${esc(ref.title)}${ref.year ? ` (${ref.year})` : ''}</li>`;
    }).join('');
    return `
    <article class="card conn-card">
      <div class="conn-card-top">
        ${connTypePill(c.type, t)}
        <div class="conn-endpoints">
          <a href="#/topic/${esc(c.from)}">${esc(fa ? L(fa.title, lang) : c.from)}</a>
          <span class="arrow">⇄</span>
          <a href="#/topic/${esc(c.to)}">${esc(fb ? L(fb.title, lang) : c.to)}</a>
        </div>
      </div>
      <h3>${esc(L(c.title, lang))}</h3>
      <p>${esc(L(c.explanation, lang))}</p>
      ${c.caution ? `<p class="caution">⚠ ${esc(t('common.cautionSimilarity'))}</p>` : ''}
      ${refs ? `<details><summary>${esc(t('graph.supportingRefs'))}</summary><ul>${refs}</ul></details>` : ''}
    </article>`;
  }).join('');

  const typeOpts = [`<option value="">${esc(t('common.all'))}</option>`]
    .concat(CONNECTION_TYPES.map((ct) => `<option value="${ct}" ${typeFilter === ct ? 'selected' : ''}>${esc(t('connType.' + ct))}</option>`))
    .join('');

  const panel = (topic) => {
    const dom = getDomain(topic.domainId);
    return `
    <div class="card compare-panel" style="--domain-color:${esc(dom?.color || '#999')}">
      <div class="compare-head">
        <span class="domain-dot" style="background:${esc(dom?.color || '#999')}"></span>
        <a href="#/topic/${esc(topic.id)}"><h3>${esc(L(topic.title, lang))}</h3></a>
      </div>
      <p class="muted small">${esc(L(topic.period, lang))}</p>
      <p>${esc(L(topic.summary, lang))}</p>
      <h4>${esc(t('common.concepts'))}</h4>
      <div class="chip-row">${topic.concepts.map((c) => `<span class="chip">${esc(L(c.term, lang))}</span>`).join('')}</div>
      <h4>${esc(t('common.claims'))}</h4>
      <ul class="claim-list compact">
        ${topic.claims.slice(0, 4).map((c) => `<li class="claim-line">${evidenceBadge(c.classification, t)} <span>${esc(L(c.text, lang))}</span></li>`).join('')}
      </ul>
      <h4>${esc(t('common.openQuestions'))}</h4>
      <ul class="q-list">${topic.openQuestions.slice(0, 3).map((q) => `<li>${esc(L(q, lang))}</li>`).join('')}</ul>
      <a class="btn btn-ghost btn-sm" href="#/topic/${esc(topic.id)}">${esc(t('common.viewDossier'))}</a>
    </div>`;
  };

  return `
  <div class="view view-comparative">
    <div class="section-head">
      <h1>${esc(t('comparative.heading'))}</h1>
      <p>${esc(t('comparative.hint'))}</p>
    </div>

    <div class="card panel compare-picker">
      <h3>${esc(t('comparative.chooseTopics'))}</h3>
      <form id="compare-form" class="filter-bar">
        <div class="filter-field grow"><label>${esc(t('comparative.pickFirst'))}</label>
          <select name="a">${options(a.id, b.id)}</select></div>
        <div class="filter-field grow"><label>${esc(t('comparative.pickSecond'))}</label>
          <select name="b">${options(b.id, a.id)}</select></div>
        <button class="btn btn-gold" type="submit">${esc(t('common.apply'))}</button>
      </form>
      <p class="caution">⚠ ${esc(t('comparative.similarityRule'))}</p>
      <div class="shared-box">
        <strong>${esc(t('comparative.sharedConcepts'))}:</strong>
        ${shared.length ? `<span class="chip-row">${shared.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</span>` : `<span class="muted"> ${esc(t('comparative.noShared'))}</span>`}
      </div>
    </div>

    <div class="compare-grid">${panel(a)}${panel(b)}</div>

    <section>
      <div class="section-head"><h2>${esc(t('comparative.allConnections'))}</h2></div>
      <div class="filter-bar card">
        <div class="filter-field grow"><label>${esc(t('comparative.filterType'))}</label>
          <select id="conn-type">${typeOpts}</select></div>
      </div>
      <div class="conn-grid">${connCards}</div>
    </section>
  </div>`;
}

export function mount(mountEl, ctx, params) {
  const cmp = mountEl.querySelector('#compare-form');
  cmp?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(cmp);
    ctx.navigate(`/comparative?a=${encodeURIComponent(fd.get('a'))}&b=${encodeURIComponent(fd.get('b'))}`);
  });
  mountEl.querySelector('#conn-type')?.addEventListener('change', (e) => {
    const qs = new URLSearchParams({ a: params.a || '', b: params.b || '', type: e.target.value });
    ctx.navigate('/comparative?' + qs.toString());
  });
}

export default { render, mount };
