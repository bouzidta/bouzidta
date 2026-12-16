/** Ancient Texts view — tier A primary sources across all dossiers */

import { TOPICS, getDomain } from '../data/index.js';
import { esc, tierBadge, L } from '../ui.js';

export function render(ctx) {
  const { t, lang } = ctx;

  const rows = [];
  for (const topic of TOPICS) {
    for (const o of topic.originalTexts || []) {
      rows.push({ topic, o });
    }
  }
  // primary first (tier A), then others
  rows.sort((a, b) => a.o.tier.localeCompare(b.o.tier) || a.o.era.localeCompare(b.o.era));

  const cards = rows.map(({ topic, o }) => `
    <article class="card text-card">
      <div class="text-card-head">
        ${tierBadge(o.tier, t)}
        <a class="text-topic" href="#/topic/${esc(topic.id)}">${esc(L(topic.title, lang))}</a>
      </div>
      <h3>${esc(L(o.title, lang))}</h3>
      ${o.originalTitle ? `<p class="orig-title">${esc(o.originalTitle)}</p>` : ''}
      <ul class="meta-list">
        <li><span>${esc(t('common.language'))}:</span> ${esc(o.lang)}</li>
        <li><span>${esc(t('common.period'))}:</span> ${esc(o.era)}</li>
        <li><span>${esc(t('texts.preservedIn'))}:</span> ${esc(o.preservedIn)}</li>
      </ul>
      <p class="muted small">${esc(L(o.note, lang))}</p>
    </article>`).join('');

  const aCount = rows.filter((r) => r.o.tier === 'A').length;

  return `
  <div class="view view-texts">
    <div class="section-head">
      <h1>${esc(t('texts.heading'))}</h1>
      <p>${esc(t('texts.hint'))}</p>
    </div>
    <p class="result-count">${rows.length} ${esc(t('texts.originalCount'))} · ${aCount} A</p>
    <div class="card-grid">${cards}</div>
  </div>`;
}

export default { render };
