/** Knowledge Graph view — SVG force layout with pan/zoom and edge explanations */

import { DOMAINS, getTopic, connectionsOfTopic, otherEnd } from '../data/index.js';
import { buildGraphModel, simulate, layoutToViewBox, graphStats } from '../graph.js';
import { esc, tierBadge, L, evidenceBadge, connTypePill } from '../ui.js';

let cachedModel = null;

export function getModel() {
  if (!cachedModel) {
    cachedModel = buildGraphModel();
    simulate(cachedModel, { iterations: 340 });
  }
  return cachedModel;
}

export function render(ctx) {
  const { t, lang } = ctx;
  const model = getModel();
  const stats = graphStats(model);

  const W = 960, H = 640;
  const placed = layoutToViewBox(model, W, H, 80);

  const edgesSvg = model.edges.map((e) => {
    const a = placed.get(e.source);
    const b = placed.get(e.target);
    if (!a || !b) return '';
    const cls = `edge edge-${e.type}`;
    return `<line class="${cls}" data-edge="${esc(e.id)}" x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}">
      <title>${esc(L(e.connection.title, lang))}</title></line>`;
  }).join('');

  const nodesSvg = model.nodes.map((n) => {
    const p = placed.get(n.id);
    if (!p) return '';
    const r = 13 + Math.min(8, n.degree * 1.4);
    return `<g class="gnode" data-node="${esc(n.id)}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})" tabindex="0" role="button">
      <circle class="gnode-halo" r="${(r + 7).toFixed(1)}"></circle>
      <circle class="gnode-circle" r="${r.toFixed(1)}" fill="${esc(n.color)}"></circle>
      <text class="gnode-label" y="${(r + 16).toFixed(1)}" text-anchor="middle">${esc(clamp(L(n.topic.title, lang), 26))}</text>
      <title>${esc(L(n.topic.title, lang))} — ${n.degree}</title>
    </g>`;
  }).join('');

  const legend = DOMAINS.map((d) => `<span class="legend-item"><span class="domain-dot" style="background:${esc(d.color)}"></span>${esc(L(d.title, lang))}</span>`).join('');

  return `
  <div class="view view-graph">
    <div class="section-head">
      <h1>${esc(t('graph.heading'))}</h1>
      <p>${esc(t('graph.hint'))}</p>
    </div>

    <div class="graph-layout">
      <div class="card graph-stage" id="graph-stage">
        <svg id="graph-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <g id="graph-world">
            <g id="graph-edges">${edgesSvg}</g>
            <g id="graph-nodes">${nodesSvg}</g>
          </g>
        </svg>
        <div class="graph-toolbar">
          <button class="btn btn-ghost btn-sm" id="g-reset">${esc(t('graph.reset'))}</button>
          <span class="muted small">${stats.nodes} ${esc(t('graph.nodes'))} · ${stats.edges} ${esc(t('graph.edges'))}</span>
        </div>
      </div>

      <aside class="card graph-side" id="graph-side">
        <div class="legend">
          <h3>${esc(t('graph.legend'))}</h3>
          <div class="legend-grid">${legend}</div>
        </div>
        <div id="graph-detail" class="graph-detail">
          <p class="muted">${esc(t('graph.noSelection'))}</p>
        </div>
      </aside>
    </div>
  </div>`;
}

function clamp(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

export function mount(mountEl, ctx) {
  const { t, lang } = ctx;
  const svg = mountEl.querySelector('#graph-svg');
  const world = mountEl.querySelector('#graph-world');
  const detail = mountEl.querySelector('#graph-detail');
  if (!svg || !world) return;

  let view = { x: 0, y: 0, k: 1 };
  const apply = () => { world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`); };

  // pan
  let dragging = false;
  let last = null;
  svg.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.gnode')) return;
    dragging = true;
    last = { x: e.clientX, y: e.clientY };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('is-panning');
  });
  svg.addEventListener('pointermove', (e) => {
    if (!dragging || !last) return;
    const rect = svg.getBoundingClientRect();
    const scale = 960 / rect.width;
    view.x += (e.clientX - last.x) * scale;
    view.y += (e.clientY - last.y) * scale;
    last = { x: e.clientX, y: e.clientY };
    apply();
  });
  const endPan = () => { dragging = false; last = null; svg.classList.remove('is-panning'); };
  svg.addEventListener('pointerup', endPan);
  svg.addEventListener('pointercancel', endPan);

  // zoom
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 960;
    const py = ((e.clientY - rect.top) / rect.height) * 640;
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    const k2 = Math.max(0.4, Math.min(3.2, view.k * factor));
    view.x = px - ((px - view.x) / view.k) * k2;
    view.y = py - ((py - view.y) / view.k) * k2;
    view.k = k2;
    apply();
  }, { passive: false });

  // node → dossier preview + open
  for (const g of mountEl.querySelectorAll('.gnode')) {
    const open = () => {
      const id = g.getAttribute('data-node');
      const topic = getTopic(id);
      if (!topic) return;
      const conns = connectionsOfTopic(id);
      detail.innerHTML = `
        <div class="node-detail">
          <h3>${esc(L(topic.title, lang))}</h3>
          <p class="muted small">${esc(L(topic.period, lang))}</p>
          <p>${esc(topic.summary[lang].slice(0, 220))}…</p>
          <div class="chip-row">${[...new Set(topic.claims.map((c) => c.classification))].map((c) => evidenceBadge(c, t)).join('')}</div>
          <h4>${esc(t('common.connections'))} (${conns.length})</h4>
          <ul class="mini-conns">
            ${conns.map((c) => {
              const other = getTopic(otherEnd(c, id));
              return `<li>${connTypePill(c.type, t)} <strong>${esc(other ? L(other.title, lang) : '')}</strong>
                <p class="muted small">${esc(clamp(L(c.explanation, lang), 140))}</p></li>`;
            }).join('')}
          </ul>
          <a class="btn btn-gold btn-sm" href="#/topic/${esc(id)}">${esc(t('common.viewDossier'))}</a>
        </div>`;
    };
    g.addEventListener('click', open);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
  }

  // edge → explanation
  for (const line of mountEl.querySelectorAll('.edge')) {
    line.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = line.getAttribute('data-edge');
      const model = getModel();
      const edge = model.edges.find((x) => x.id === id);
      if (!edge) return;
      const c = edge.connection;
      const fa = getTopic(c.from);
      const fb = getTopic(c.to);
      const refs = (c.references || []).map((rf) => {
        const tp = getTopic(rf.topicId);
        const ref = tp?.references?.find((r) => r.id === rf.refId) || tp?.originalTexts?.find((r) => r.id === rf.refId);
        if (!ref) return '';
        return `<li class="muted small">${tierBadge(ref.tier, t)} ${esc(ref.title)}${ref.year ? ` (${ref.year})` : ''}</li>`;
      }).join('');
      detail.innerHTML = `
        <div class="edge-detail">
          ${connTypePill(c.type, t)}
          <h3>${esc(L(c.title, lang))}</h3>
          <p class="edge-ends"><a href="#/topic/${esc(c.from)}">${esc(fa ? L(fa.title, lang) : c.from)}</a>
            ⇄ <a href="#/topic/${esc(c.to)}">${esc(fb ? L(fb.title, lang) : c.to)}</a></p>
          <h4>${esc(t('graph.edgeExplanation'))}</h4>
          <p>${esc(L(c.explanation, lang))}</p>
          ${c.caution ? `<p class="caution">⚠ ${esc(t('common.cautionSimilarity'))}</p>` : ''}
          <h4>${esc(t('graph.supportingRefs'))}</h4>
          <ul>${refs}</ul>
        </div>`;
    });
  }

  mountEl.querySelector('#g-reset')?.addEventListener('click', () => {
    view = { x: 0, y: 0, k: 1 };
    apply();
    detail.innerHTML = `<p class="muted">${esc(t('graph.noSelection'))}</p>`;
  });

  apply();
}

export default { render, mount, getModel };
