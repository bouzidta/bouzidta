/** Dashboard view */

import { DOMAINS, TOPICS, CONNECTIONS, TIMELINE, validateDataset, getTopic, getDomain } from '../data/index.js';
import { esc, evidenceBadge, barChart, evidenceDistribution, tierDistribution, topicCard, timeAgo, fmtYear, emptyState } from '../ui.js';

export function render(ctx) {
  const { t, lang, store, navigate } = ctx;
  const state = store.state;
  const stats = validateDataset();
  const ev = evidenceDistribution(TOPICS);
  const tiers = tierDistribution(TOPICS);
  const totalRefs = tiers.reduce((n, x) => n + x.count, 0);
  const totalClaims = ev.reduce((n, x) => n + x.count, 0);
  const totalQ = TOPICS.reduce((n, x) => n + x.openQuestions.length, 0);

  const recent = state.history.slice(0, 6).map((h) => {
    const topic = h.topicId ? getTopic(h.topicId) : null;
    const label = t('workspace.historyAction.' + h.action) || h.action;
    return `<li class="activity-item">
      <span class="activity-kind">${esc(label)}</span>
      <span class="activity-detail">${esc(h.detail)}</span>
      ${topic ? `<a class="activity-link" href="#/topic/${esc(topic.id)}">${esc(lang === 'en' ? topic.title.en : topic.title.ar)}</a>` : ''}
      <time>${esc(timeAgo(h.ts, t))}</time>
    </li>`;
  }).join('');

  const contIds = state.recentTopics.length ? state.recentTopics.slice(0, 3) : TOPICS.slice(0, 3).map((x) => x.id);
  const continueCards = contIds.map((id) => {
    const tp = getTopic(id);
    if (!tp) return '';
    return topicCard(tp, getDomain(tp.domainId), t, lang);
  }).join('');

  // radial domain map (mini)
  const R = 118;
  const domainNodes = DOMAINS.map((d, i) => {
    const a = (i / DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
    const x = 160 + Math.cos(a) * R;
    const y = 160 + Math.sin(a) * R;
    const count = TOPICS.filter((tp) => tp.domainId === d.id).length;
    return `<a href="#/atlas/${esc(d.id)}" class="mini-domain" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      <circle r="14" fill="${esc(d.color)}" opacity="0.9"></circle>
      <text y="4" text-anchor="middle" class="mini-domain-count">${count}</text>
      <title>${esc(lang === 'en' ? d.title.en : d.title.ar)}</title>
    </a>`;
  }).join('');

  return `
  <div class="view view-dashboard">
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">${esc(t('app.tagline'))}</p>
        <h1>${esc(t('dashboard.greeting'))}</h1>
        <p class="lede">${esc(t('dashboard.subtitle'))}</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="#/explorer">${esc(t('dashboard.continueResearch'))}</a>
          <a class="btn btn-ghost" href="#/graph">${esc(t('nav.graph'))}</a>
        </div>
      </div>
      <div class="hero-map card">
        <h3>${esc(t('dashboard.atlasPreview'))}</h3>
        <svg viewBox="0 0 320 320" class="mini-atlas" role="img" aria-label="${esc(t('dashboard.atlasPreview'))}">
          <circle cx="160" cy="160" r="${R}" fill="none" stroke="rgba(201,162,39,0.25)" stroke-dasharray="3 5"></circle>
          <line x1="160" y1="160" x2="160" y2="${160 - R}" stroke="rgba(201,162,39,0.15)"></line>
          <circle cx="160" cy="160" r="26" fill="rgba(201,162,39,0.12)" stroke="rgba(201,162,39,0.5)"></circle>
          <text x="160" y="164" text-anchor="middle" class="mini-core">12</text>
          ${domainNodes}
        </svg>
      </div>
    </section>

    <section class="stat-grid">
      <div class="card stat"><span class="stat-num">${DOMAINS.length}</span><span class="stat-label">${esc(t('dashboard.statsDomains'))}</span></div>
      <div class="card stat"><span class="stat-num">${TOPICS.length}</span><span class="stat-label">${esc(t('dashboard.statsTopics'))}</span></div>
      <div class="card stat"><span class="stat-num">${CONNECTIONS.length}</span><span class="stat-label">${esc(t('dashboard.statsConnections'))}</span></div>
      <div class="card stat"><span class="stat-num">${totalRefs}</span><span class="stat-label">${esc(t('dashboard.statsReferences'))}</span></div>
      <div class="card stat"><span class="stat-num">${totalClaims}</span><span class="stat-label">${esc(t('dashboard.statsClaims'))}</span></div>
      <div class="card stat"><span class="stat-num">${totalQ}</span><span class="stat-label">${esc(t('dashboard.statsQuestions'))}</span></div>
    </section>

    <section class="two-col">
      <div class="card panel">
        <h3>${esc(t('dashboard.evidenceSpread'))}</h3>
        ${barChart(ev, (i) => `var(--ev-${i.cls.toLowerCase()})`, (i) => esc(t('evidence.' + i.cls)))}
        <p class="muted small">${esc(t('common.classificationNote'))}</p>
      </div>
      <div class="card panel">
        <h3>${esc(t('dashboard.tierSpread'))}</h3>
        ${barChart(tiers, (i) => `var(--tier-${i.tier.toLowerCase()})`, (i) => esc(t('tier.' + i.tier).split('—')[0].trim()))}
        <p class="muted small">${esc(t('common.sourceHierarchy'))}: ${totalRefs} ${esc(t('common.sources'))}</p>
      </div>
    </section>

    <section class="two-col">
      <div class="card panel">
        <h3>${esc(t('dashboard.recentActivity'))}</h3>
        ${recent ? `<ul class="activity-list">${recent}</ul>` : emptyState(t('dashboard.noActivity'))}
      </div>
      <div class="card panel">
        <h3>${esc(t('dashboard.integrity'))}</h3>
        <p class="${stats.ok ? 'health-ok' : 'health-bad'}">${stats.ok ? esc(t('dashboard.integrityOk')) : esc(t('dashboard.integrityFail'))}</p>
        ${stats.ok ? '' : `<ul class="error-list">${stats.errors.slice(0, 6).map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`}
        <p class="muted small">${TIMELINE.length} ${esc(t('common.events'))} · ${DOMAINS.length} × ${TOPICS.length}</p>
        <a class="btn btn-ghost btn-sm" href="#/settings">${esc(t('settings.dataHealth'))}</a>
      </div>
    </section>

    <section>
      <div class="section-head"><h2>${esc(t('dashboard.continueResearch'))}</h2></div>
      <div class="card-grid">${continueCards}</div>
    </section>
  </div>`;
}

export default { render };
