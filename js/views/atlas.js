/** Knowledge Atlas view — radial domain map + domain browser */

import { DOMAINS, TOPICS, topicsOfDomain } from '../data/index.js';
import { esc, evidenceBadge, topicCard, L, evidenceDistribution } from '../ui.js';

export function render(ctx, params = {}) {
  const { t, lang } = ctx;
  const selectedId = params.domainId || DOMAINS[0].id;
  const selected = DOMAINS.find((d) => d.id === selectedId) || DOMAINS[0];
  const topics = topicsOfDomain(selected.id);

  const R = 200;
  const domainNodes = DOMAINS.map((d, i) => {
    const a = (i / DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
    const x = 260 + Math.cos(a) * R;
    const y = 260 + Math.sin(a) * R;
    const active = d.id === selected.id;
    const count = topicsOfDomain(d.id).length;
    return `
      <a href="#/atlas/${esc(d.id)}" class="atlas-node${active ? ' is-active' : ''}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <circle r="${active ? 30 : 24}" fill="${esc(d.color)}" opacity="${active ? 1 : 0.75}"></circle>
        <text y="5" text-anchor="middle" class="atlas-count">${count}</text>
        <title>${esc(L(d.title, lang))}</title>
      </a>`;
  }).join('');

  const labelNodes = DOMAINS.map((d, i) => {
    const a = (i / DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
    const x = 260 + Math.cos(a) * (R + 58);
    const y = 260 + Math.sin(a) * (R + 58);
    const anchor = Math.abs(Math.cos(a)) < 0.25 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
    const label = L(d.title, lang);
    const short = label.length > 26 ? label.slice(0, 25) + '…' : label;
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" class="atlas-label">${esc(short)}</text>`;
  }).join('');

  const ev = evidenceDistribution(topics);
  const evChips = ev.filter((e) => e.count).map((e) => `<span class="chip">${esc(t('evidence.' + e.cls))}: ${e.count}</span>`).join('');

  return `
  <div class="view view-atlas">
    <div class="section-head">
      <h1>${esc(t('atlas.heading'))}</h1>
      <p>${esc(t('atlas.hint'))}</p>
    </div>

    <div class="atlas-stage card">
      <svg viewBox="0 0 520 520" class="atlas-svg" role="img" aria-label="${esc(t('atlas.heading'))}">
        <circle cx="260" cy="260" r="${R}" fill="none" stroke="rgba(201,162,39,0.18)" stroke-dasharray="2 6"></circle>
        <circle cx="260" cy="260" r="44" fill="rgba(201,162,39,0.08)" stroke="rgba(201,162,39,0.4)"></circle>
        <text x="260" y="254" text-anchor="middle" class="atlas-core-top">NINURTA</text>
        <text x="260" y="274" text-anchor="middle" class="atlas-core-sub">${DOMAINS.length} · ${TOPICS.length}</text>
        ${domainNodes}
        ${labelNodes}
      </svg>
    </div>

    <div class="domain-detail card" style="--domain-color:${esc(selected.color)}">
      <div class="domain-detail-head">
        <span class="domain-dot big" style="background:${esc(selected.color)}"></span>
        <div>
          <h2>${esc(L(selected.title, lang))}</h2>
          <p class="muted">${esc(L(selected.blurb, lang))}</p>
        </div>
        <div class="domain-meta">
          <span class="chip">${topics.length} ${esc(t('atlas.topicsIn'))}</span>
          ${evChips}
        </div>
      </div>
      <div class="card-grid">
        ${topics.map((tp) => topicCard(tp, selected, t, lang)).join('')}
      </div>
    </div>
  </div>`;
}

export default { render };
