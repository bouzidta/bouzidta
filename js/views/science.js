/** Modern Science view — tier B/C references linked to dossiers */

import { TOPICS, getDomain } from '../data/index.js';
import { esc, tierBadge, L } from '../ui.js';

export function render(ctx, params = {}) {
  const { t, lang } = ctx;
  const only = params.tier || '';
  const allowed = only ? [only] : ['B', 'C'];

  const rows = [];
  for (const topic of TOPICS) {
    for (const r of topic.references || []) {
      if (allowed.includes(r.tier)) rows.push({ topic, r });
    }
  }
  rows.sort((a, b) => a.r.tier.localeCompare(b.r.tier) || (b.r.year || 0) - (a.r.year || 0));

  const cards = rows.map(({ topic, r }) => `
    <article class="card sci-card">
      <div class="text-card-head">
        ${tierBadge(r.tier, t)}
        <a class="text-topic" href="#/topic/${esc(topic.id)}">${esc(L(topic.title, lang))}</a>
        ${r.year ? `<span class="muted small">${r.year}</span>` : ''}
      </div>
      <h3>${esc(r.title)}</h3>
      <p class="ref-cite">${esc(r.authors)} · ${esc(r.publisher)}</p>
      ${r.url
        ? `<a class="ref-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(t('common.sourceLink'))} ↗</a>`
        : `<span class="muted small">(${esc(t('common.noVerifiedLink'))})</span>`}
      <p class="muted small">${esc(L(r.relevance, lang))}</p>
    </article>`).join('');

  const bCount = rows.filter((x) => x.r.tier === 'B').length;
  const cCount = rows.filter((x) => x.r.tier === 'C').length;

  return `
  <div class="view view-science">
    <div class="section-head">
      <h1>${esc(t('science.heading'))}</h1>
      <p>${esc(t('science.hint'))}</p>
    </div>
    <div class="chip-row">
      <a class="chip chip-btn ${only === '' ? 'is-on' : ''}" href="#/science">${esc(t('common.all'))} (${bCount + cCount})</a>
      <a class="chip chip-btn ${only === 'B' ? 'is-on' : ''}" href="#/science?tier=B">${esc(t('science.onlyB'))} (${bCount})</a>
      <a class="chip chip-btn ${only === 'C' ? 'is-on' : ''}" href="#/science?tier=C">${esc(t('science.onlyC'))} (${cCount})</a>
    </div>
    ${rows.length ? `<div class="card-grid">${cards}</div>` : `<div class="empty card">${esc(t('common.none'))}</div>`}
  </div>`;
}

export default { render };
