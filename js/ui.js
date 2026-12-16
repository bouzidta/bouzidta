/**
 * NINURTA KNOWLEDGE ATLAS — shared UI helpers (escaping, badges, formatting)
 */

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function attr(s) { return esc(s); }

export function evidenceBadge(cls, t) {
  return `<span class="badge ev-${cls.toLowerCase()}" title="${attr(t('evidence.desc' + cls))}">${esc(t('evidence.' + cls))}</span>`;
}

export function tierBadge(tier, t) {
  return `<span class="badge tier-${tier}" title="${attr(t('tier.desc' + tier))}">${esc(tier)}</span>`;
}

export function connTypePill(type, t) {
  return `<span class="pill ct-${type}">${esc(t('connType.' + type))}</span>`;
}

export function fmtYear(year, lang) {
  if (year < 0) return `${Math.abs(year)} ${lang === 'ar' ? 'ق.م' : 'BCE'}`;
  return `${year} ${lang === 'ar' ? 'م' : 'CE'}`;
}

export function fmtDate(ts, lang) {
  try {
    return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-MA' : 'en-GB', { dateStyle: 'medium' }).format(new Date(ts));
  } catch {
    return new Date(ts).toISOString().slice(0, 10);
  }
}

export function timeAgo(ts, t) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  if (m < 1) return t('workspace.justNow');
  if (m < 60) return `${m} ${t('workspace.minutesAgo')}`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} ${t('workspace.hoursAgo')}`;
  const d = Math.floor(h / 24);
  return `${d} ${t('workspace.daysAgo')}`;
}

/** Evidence distribution → [{class, count, pct}] */
export function evidenceDistribution(topics) {
  const counts = { ESTABLISHED: 0, SUPPORTED: 0, DEBATED: 0, HYPOTHESIS: 0, SPECULATIVE: 0, SYMBOLIC: 0 };
  let total = 0;
  for (const t of topics) {
    for (const c of t.claims || []) { counts[c.classification] += 1; total += 1; }
  }
  return Object.entries(counts).map(([cls, count]) => ({ cls, count, pct: total ? Math.round((count / total) * 100) : 0 }));
}

/** Tier distribution over all references. */
export function tierDistribution(topics) {
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  let total = 0;
  for (const t of topics) {
    for (const r of t.references || []) { counts[r.tier] += 1; total += 1; }
    for (const o of t.originalTexts || []) { counts[o.tier] += 1; total += 1; }
  }
  return Object.entries(counts).map(([tier, count]) => ({ tier, count, pct: total ? Math.round((count / total) * 100) : 0 }));
}

export function barChart(items, colorFn, labelFn) {
  const max = Math.max(1, ...items.map((i) => i.pct));
  return `<div class="bars">${items.map((i) => `
    <div class="bar-row">
      <span class="bar-label">${labelFn(i)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round((i.pct / max) * 100)}%;background:${colorFn(i)}"></span></span>
      <span class="bar-count">${i.count}</span>
    </div>`).join('')}</div>`;
}

export function toast(msg, kind = 'ok') {
  const host = document.getElementById('toast-host');
  if (!host) return;
  const el = document.createElement('div');
  el.className = `toast toast-${kind}`;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => el.classList.add('show'), 10);
  setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 350); }, 2600);
}

export function emptyState(msg) {
  return `<div class="empty">${esc(msg)}</div>`;
}

export function sectionHead(title, sub = '') {
  return `<div class="section-head"><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>`;
}

export function topicCard(topic, domain, t, lang, extra = '') {
  const evidence = [...new Set((topic.claims || []).map((c) => c.classification))];
  return `
  <a class="card topic-card" href="#/topic/${attr(topic.id)}">
    <div class="topic-card-top">
      <span class="domain-dot" style="background:${attr(domain?.color || '#c9a227')}"></span>
      <span class="topic-domain">${esc(domain ? domain.title[lang] : '')}</span>
    </div>
    <h3>${esc(titleOr(topic, lang))}</h3>
    <p>${esc(clamp(summaryOf(topic, lang), 150))}</p>
    <div class="chip-row">${evidence.map((e) => evidenceBadge(e, t)).join('')}${extra}</div>
  </a>`;
}

export function titleOr(topic, lang) {
  return lang === 'en' ? topic.title.en : topic.title.ar;
}
export function summaryOf(topic, lang) {
  return lang === 'en' ? topic.summary.en : topic.summary.ar;
}
export function L(bilingual, lang) {
  return lang === 'en' ? bilingual.en : bilingual.ar;
}

export function clamp(s, n) {
  s = String(s);
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

export default { esc, evidenceBadge, tierBadge, fmtYear, toast };
