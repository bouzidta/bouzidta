/** Knowledge graph model & layout tests */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildGraphModel, simulate, layoutToViewBox, graphStats, rng } from '../js/graph.js';
import { TOPICS, CONNECTIONS } from '../js/data/index.js';

test('graph model covers every topic and connection', () => {
  const m = buildGraphModel();
  assert.equal(m.nodes.length, TOPICS.length);
  assert.equal(m.edges.length, CONNECTIONS.length);
  assert.equal(graphStats(m).nodes, TOPICS.length);
});

test('simulation produces finite, non-colliding coordinates', () => {
  const m = buildGraphModel();
  simulate(m, { iterations: 200 });
  for (const n of m.nodes) {
    assert.ok(Number.isFinite(n.x) && Number.isFinite(n.y), `${n.id} finite`);
    assert.ok(Math.abs(n.x) < 2000 && Math.abs(n.y) < 2000, `${n.id} bounded`);
  }
  // pairwise distance sanity: not all stacked at one point
  const distinct = new Set(m.nodes.map((n) => `${n.x.toFixed(1)},${n.y.toFixed(1)}`));
  assert.ok(distinct.size >= TOPICS.length - 1, 'nodes spread out');
});

test('layout maps every node into the viewport', () => {
  const m = buildGraphModel();
  simulate(m, { iterations: 120 });
  const placed = layoutToViewBox(m, 960, 640, 60);
  assert.equal(placed.size, m.nodes.length);
  for (const p of placed.values()) {
    assert.ok(p.x >= 0 && p.x <= 960, 'x in viewport');
    assert.ok(p.y >= 0 && p.y <= 640, 'y in viewport');
  }
});

test('layout is deterministic for a fixed seed', () => {
  const a = buildGraphModel();
  const b = buildGraphModel();
  simulate(a, { iterations: 60 });
  simulate(b, { iterations: 60 });
  for (let i = 0; i < a.nodes.length; i++) {
    assert.equal(a.nodes[i].x, b.nodes[i].x);
    assert.equal(a.nodes[i].y, b.nodes[i].y);
  }
});

test('seeded rng is reproducible and in [0,1)', () => {
  const r1 = rng(42);
  const r2 = rng(42);
  for (let i = 0; i < 50; i++) {
    const x = r1();
    assert.equal(x, r2());
    assert.ok(x >= 0 && x < 1);
  }
});

test('every node has degree >= 2 (connected dossiers)', () => {
  const m = buildGraphModel();
  for (const n of m.nodes) assert.ok(n.degree >= 2, `${n.id} degree ${n.degree}`);
});
