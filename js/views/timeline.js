/** Timeline view — unified scale (3000 BCE → today), zoom, event markers */

import { TIMELINE, getTopic, getDomain } from '../data/index.js';
import { esc, fmtYear, L } from '../ui.js';

const MIN_YEAR = -3000;
const MAX_YEAR = new Date().getFullYear();

const ERAS = [
  { from: -3000, to: -1200, ar: 'العصور القديمة المبكرة', en: 'Early antiquity' },
  { from: -1200, to: -500, ar: 'العصور الكلاسيكية المبكرة', en: 'Early classical' },
  { from: -500, to: 500, ar: 'العصر الكلاسيكي المتأخر', en: 'Late antiquity' },
  { from: 500, to: 1500, ar: 'القرون الوسطى', en: 'Medieval' },
  { from: 1500, to: 1800, ar: 'النهضة والحديث المبكر', en: 'Renaissance & early modern' },
  { from: 1800, to: 1950, ar: 'العلم الحديث المبكر', en: 'Early modern science' },
  { from: 1950, to: MAX_YEAR + 1, ar: 'العصر الرقمي', en: 'Digital age' }
];

export function render(ctx, params = {}) {
  const { t, lang } = ctx;
  const zoom = Math.max(1, Math.min(6, Number(params.zoom) || 1));
  const width = Math.round(1400 * zoom);

  const yearToX = (year) => {
    const span = MAX_YEAR - MIN_YEAR;
    return ((year - MIN_YEAR) / span) * (width - 120) + 60;
  };

  const eraBands = ERAS.map((era) => {
    const x1 = yearToX(era.from);
    const x2 = yearToX(Math.min(era.to, MAX_YEAR + 1));
    return `<div class="era-band" style="left:${x1.toFixed(1)}px;width:${Math.max(2, x2 - x1).toFixed(1)}px">
      <span class="era-label">${esc(lang === 'en' ? era.en : era.ar)}</span>
      <span class="era-years small">${esc(fmtYear(era.from, lang))} – ${esc(fmtYear(Math.min(era.to, MAX_YEAR), lang))}</span>
    </div>`;
  }).join('');

  const events = [...TIMELINE].sort((a, b) => a.year - b.year);
  const markers = events.map((e, i) => {
    const x = yearToX(e.year);
    const topic = getTopic(e.topicId);
    const dom = topic ? getDomain(topic.domainId) : null;
    const lane = i % 3; // stagger labels in3 lanes
    const above = lane === 0;
    const stem = above ? -1 : 1;
    const stemLen = 26 + lane * 34;
    return `
      <a class="tl-marker ${above ? 'is-above' : 'is-below'}" href="#/topic/${esc(e.topicId)}"
         style="left:${x.toFixed(1)}px;--stem:${(stem * stemLen).toFixed(0)}px;--lane:${lane}"
         title="${esc(L(e.display, lang))}">
        <span class="tl-dot" style="background:${esc(dom?.color || '#c9a227')}"></span>
        <span class="tl-stem"></span>
        <span class="tl-tag"><span class="tl-tag-year">${esc(fmtYear(e.year, lang))}</span>${esc(clampLabel(L(e.display, lang), 54))}</span>
      </a>`;
  }).join('');

  const gridlines = [];
  for (let y = -3000; y <= 2000; y += 500) {
    gridlines.push(`<div class="tl-grid" style="left:${yearToX(y).toFixed(1)}px"><span>${esc(fmtYear(y, lang))}</span></div>`);
  }
  gridlines.push(`<div class="tl-grid tl-now" style="left:${yearToX(MAX_YEAR).toFixed(1)}px"><span>${esc(t('timeline.today'))}</span></div>`);

  // list fallback grouped by era
  const listHtml = ERAS.map((era) => {
    const items = events.filter((e) => e.year >= era.from && e.year < era.to);
    if (!items.length) return '';
    return `
      <div class="tl-era-group">
        <h3>${esc(lang === 'en' ? era.en : era.ar)}</h3>
        <ul class="tl-list">
          ${items.map((e) => {
            const topic = getTopic(e.topicId);
            const dom = topic ? getDomain(topic.domainId) : null;
            return `<li class="tl-list-item" data-year="${e.year}">
              <span class="tl-list-year">${esc(fmtYear(e.year, lang))}</span>
              <span class="kind-pill kind-${esc(e.kind)}">${esc(t('kind.' + e.kind))}</span>
              <a href="#/topic/${esc(e.topicId)}"><span class="domain-dot" style="background:${esc(dom?.color || '#999')}"></span> ${esc(L(e.display, lang))}</a>
            </li>`;
          }).join('')}
        </ul>
      </div>`;
  }).join('');

  return `
  <div class="view view-timeline">
    <div class="section-head">
      <h1>${esc(t('timeline.heading'))}</h1>
      <p>${esc(t('timeline.hint'))}</p>
    </div>

    <div class="filter-bar card">
      <span class="muted">${events.length} ${esc(t('common.events'))}</span>
      <span class="spacer"></span>
      <button class="btn btn-ghost btn-sm" id="tl-out">${esc(t('timeline.zoomOut'))}</button>
      <button class="btn btn-ghost btn-sm" id="tl-in">${esc(t('timeline.zoomIn'))}</button>
    </div>

    <div class="tl-scroll card" id="tl-scroll">
      <div class="tl-canvas" style="width:${width}px">
        ${eraBands}
        ${gridlines.join('')}
        <div class="tl-axis"></div>
        ${markers}
      </div>
    </div>

    <div class="tl-lists">
      ${listHtml}
    </div>
  </div>`;
}

function clampLabel(s, n) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

export function mount(mountEl, ctx, params) {
  const setZoom = (z) => {
    const qs = new URLSearchParams();
    if (z !== 1) qs.set('zoom', String(z));
    ctx.navigate('/timeline' + (qs.toString() ? `?${qs}` : ''));
  };
  const cur = Math.max(1, Math.min(6, Number(params.zoom) || 1));
  mountEl.querySelector('#tl-in')?.addEventListener('click', () => setZoom(cur + 1));
  mountEl.querySelector('#tl-out')?.addEventListener('click', () => setZoom(cur - 1));

  // horizontal wheel → scroll timeline
  const scroller = mountEl.querySelector('#tl-scroll');
  scroller?.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      scroller.scrollLeft += e.deltaY;
      if (scroller.scrollLeft > 0 && scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 1) e.preventDefault();
    }
  }, { passive: false });

  // start near the modern end for convenience
  if (scroller) scroller.scrollLeft = scroller.scrollWidth;
}

export default { render, mount };
