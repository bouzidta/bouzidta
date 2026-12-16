/**
 * NINURTA KNOWLEDGE ATLAS — knowledge graph model & force layout
 * Dependency-free: deterministic seeded layout so tests and the UI agree.
 */

import { TOPICS, CONNECTIONS, DOMAINS, connectionsOfTopic, otherEnd } from './data/index.js';

/** Mulberry32 seeded PRNG for reproducible layouts. */
export function rng(seed = 0x9e3779b9) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildGraphModel() {
  const domainIndex = new Map(DOMAINS.map((d, i) => [d.id, i]));
  const nodes = TOPICS.map((t, i) => ({
    id: t.id,
    topic: t,
    domainId: t.domainId,
    color: DOMAINS.find((d) => d.id === t.domainId)?.color || '#c9a227',
    degree: 0,
    x: 0, y: 0, vx: 0, vy: 0
  }));
  const nodeById = new Map(nodes.map((n) => [n.id, n]));
  const edges = CONNECTIONS.map((c) => ({
    id: c.id,
    connection: c,
    source: c.from,
    target: c.to,
    type: c.type
  }));

  const rand = rng(20261216);
  nodes.forEach((n, i) => {
    const di = domainIndex.get(n.domainId) ?? 0;
    const angle = (di / Math.max(1, DOMAINS.length)) * Math.PI * 2;
    const ring = 260 + (i % 3) * 55;
    n.x = Math.cos(angle) * ring + (rand() - 0.5) * 90;
    n.y = Math.sin(angle) * ring + (rand() - 0.5) * 90;
  });
  for (const e of edges) {
    nodeById.get(e.source).degree += 1;
    nodeById.get(e.target).degree += 1;
  }
  return { nodes, edges, nodeById };
}

/**
 * Run a fixed number of simulation ticks.
 * Forces: repulsion (O(n²) — n ≤ ~100 so fine), springs, centre gravity, domain cohesion.
 */
export function simulate(model, { iterations = 300, width = 1000, height = 700 } = {}) {
  const { nodes, edges } = model;
  const domainIndex = new Map(DOMAINS.map((d, i) => [d.id, i]));
  const repulsion = 5200;
  const springLength = 190;
  const springStrength = 0.045;
  const centreStrength = 0.012;
  const domainStrength = 0.02;

  for (let it = 0; it < iterations; it++) {
    const cooling = 1 - it / iterations;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 1) { dx = (rng(i + j)() - 0.5) * 2; dy = (rng(i * 7 + j)() - 0.5) * 2; d2 = dx * dx + dy * dy + 1; }
        const f = repulsion / d2;
        const d = Math.sqrt(d2);
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        a.vx += fx; a.vy += fy;
        b.vx -= fx; b.vy -= fy;
      }
    }

    for (const e of edges) {
      const a = model.nodeById.get(e.source);
      const b = model.nodeById.get(e.target);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.max(1, Math.sqrt(dx * dx + dy * dy));
      const f = ((d - springLength) / d) * springStrength * cooling * 10;
      a.vx += dx * f; a.vy += dy * f;
      b.vx -= dx * f; b.vy -= dy * f;
    }

    for (const n of nodes) {
      n.vx -= n.x * centreStrength * cooling;
      n.vy -= n.y * centreStrength * cooling;
      const di = domainIndex.get(n.domainId) ?? 0;
      const angle = (di / Math.max(1, DOMAINS.length)) * Math.PI * 2;
      const tx = Math.cos(angle) * 240;
      const ty = Math.sin(angle) * 240;
      n.vx += (tx - n.x) * domainStrength * cooling;
      n.vy += (ty - n.y) * domainStrength * cooling;

      const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
      const maxSpeed = 18 * cooling + 0.5;
      if (speed > maxSpeed) { n.vx = (n.vx / speed) * maxSpeed; n.vy = (n.vy / speed) * maxSpeed; }
      n.x += n.vx; n.y += n.vy;
      n.vx *= 0.86; n.vy *= 0.86;

      const bound = Math.min(width, height) * 0.62;
      n.x = Math.max(-bound, Math.min(bound, n.x));
      n.y = Math.max(-bound, Math.min(bound, n.y));
    }
  }
  return model;
}


/** Normalise node positions into a [0..w]×[0..h] viewport with padding. */
export function layoutToViewBox(model, width, height, padding = 70) {
  const xs = model.nodes.map((n) => n.x);
  const ys = model.nodes.map((n) => n.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = Math.min((width - padding * 2) / spanX, (height - padding * 2) / spanY);
  const ox = padding + ((width - padding * 2) - spanX * scale) / 2;
  const oy = padding + ((height - padding * 2) - spanY * scale) / 2;
  const placed = new Map();
  for (const n of model.nodes) {
    placed.set(n.id, { x: ox + (n.x - minX) * scale, y: oy + (n.y - minY) * scale });
  }
  return placed;
}

export function graphStats(model) {
  return { nodes: model.nodes.length, edges: model.edges.length };
}

/** Neighbourhood for a selected node (dossier sidebar preview). */
export function neighboursOf(id) {
  return connectionsOfTopic(id).map((c) => ({
    connection: c,
    other: getTopicSafe(otherEnd(c, id))
  }));
}

function getTopicSafe(id) {
  return TOPICS.find((t) => t.id === id) || null;
}

export default { buildGraphModel, simulate, layoutToViewBox, graphStats, neighboursOf };
