/**
 * Dataset integrity tests — structure, bilingual parity, source tiers,
 * evidence classes, cross-references, connection endpoints, timeline,
 * and URL hygiene (no placeholders, no fabrication-prone patterns).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  DOMAINS, TOPICS, CONNECTIONS, TIMELINE, EVIDENCE_CLASSES, SOURCE_TIERS,
  validateDataset, getTopic, getDomain, buildReferenceIndex, connectionsOfTopic
} from '../js/data/index.js';

test('dataset validates with zero structural errors', () => {
  const r = validateDataset();
  assert.deepEqual(r.errors, []);
  assert.equal(r.ok, true);
});

test('scale requirements: >= 12 topics across >= 12 domains, unlimited growth intact', () => {
  assert.ok(DOMAINS.length >= 12, 'at least 12 domains');
  assert.ok(TOPICS.length >= 12, 'at least 12 topics');
  const usedDomains = new Set(TOPICS.map((t) => t.domainId));
  assert.ok(usedDomains.size >= 10, 'topics spread across most domains');
  // architecture allows unlimited domains: schema is plain data
  assert.ok(DOMAINS.every((d) => d.id && d.title.ar && d.title.en && d.color));
});

test('every topic carries the required research fields', () => {
  for (const t of TOPICS) {
    assert.ok(t.title.ar && t.title.en, `${t.id} bilingual title`);
    assert.ok(t.summary.ar && t.summary.en, `${t.id} summary`);
    assert.ok(t.period.ar && t.period.en, `${t.id} period`);
    assert.ok(t.background.length >= 2, `${t.id} background paragraphs`);
    assert.ok(t.concepts.length >= 3, `${t.id} concepts`);
    assert.ok(t.originalTexts.length >= 1, `${t.id} original texts`);
    assert.ok(t.references.length >= 3, `${t.id} references`);
    assert.ok(t.claims.length >= 3, `${t.id} claims`);
    assert.ok(t.interpretations?.length >= 1, `${t.id} interpretations`);
    assert.ok(t.contradictions?.length >= 1, `${t.id} contradictions`);
    assert.ok(t.openQuestions.length >= 3, `${t.id} open questions`);
    assert.ok(t.related.length >= 2, `${t.id} related`);
    for (const c of t.claims) {
      assert.ok(EVIDENCE_CLASSES.includes(c.classification), `${t.id}/${c.id} classification`);
      assert.ok(c.basis.ar && c.basis.en, `${t.id}/${c.id} bilingual basis`);
    }
  }
});

test('source hierarchy tiers are valid and every topic spans its evidence well', () => {
  const refIndex = buildReferenceIndex();
  assert.ok(refIndex.size > 0);
  for (const t of TOPICS) {
    for (const r of t.references) {
      assert.ok(SOURCE_TIERS.includes(r.tier), `${r.id} tier`);
      assert.ok(r.authors && r.title && r.publisher, `${r.id} citation fields`);
      assert.ok(r.relevance?.ar && r.relevance?.en, `${r.id} bilingual relevance`);
    }
    for (const o of t.originalTexts) assert.ok(SOURCE_TIERS.includes(o.tier), `${o.id} tier`);
  }
  // platform-wide: each tier A–F is represented
  const tiers = new Set();
  for (const t of TOPICS) {
    t.references.forEach((r) => tiers.add(r.tier));
    t.originalTexts.forEach((o) => tiers.add(o.tier));
  }
  for (const tier of SOURCE_TIERS) assert.ok(tiers.has(tier), `tier ${tier} used at least once`);
});

test('URLs are real-format only: no placeholders, no localhost, no http (insecure)', () => {
  const refIndex = buildReferenceIndex();
  for (const [, { reference: r }] of refIndex) {
    if (!r.url) continue;
    assert.match(r.url, /^https:\/\//, `${r.id} must use https`);
    assert.doesNotMatch(r.url, /localhost|127\.0\.0\.1|example\.(com|org|net)|your-|placeholder/i, `${r.id} placeholder`);
    assert.doesNotMatch(r.url, /\s/, `${r.id} whitespace in url`);
    assert.doesNotMatch(r.url, /\.\.+/, `${r.id} suspicious dots`);
  }
  // a meaningful number of references intentionally have NO url (never fabricated)
  const all = [...refIndex.values()];
  const withUrl = all.filter((x) => x.reference.url).length;
  assert.ok(withUrl >= 3, 'some verified links exist');
  assert.ok(all.length - withUrl > withUrl, 'most references carry no unverified link');
});

test('connection endpoints, types and supporting references resolve', () => {
  assert.ok(CONNECTIONS.length >= 20, 'meaningful graph density');
  const refIndex = buildReferenceIndex();
  const types = new Set();
  for (const c of CONNECTIONS) {
    assert.ok(getTopic(c.from), `${c.id} from`);
    assert.ok(getTopic(c.to), `${c.id} to`);
    types.add(c.type);
    assert.ok(c.explanation.ar.length > 60, `${c.id} substantive AR explanation`);
    assert.ok(c.explanation.en.length > 60, `${c.id} substantive EN explanation`);
    for (const ref of c.references) {
      const hit = refIndex.get(ref.refId);
      assert.ok(hit, `${c.id} ref ${ref.refId}`);
      assert.equal(hit.topicId, ref.topicId, `${c.id} ref owner`);
    }
  }
  // every topic participates in the graph
  for (const t of TOPICS) assert.ok(connectionsOfTopic(t.id).length >= 2, `${t.id} has graph links`);
  // similarity-type edges must carry the anti-inference caution
  for (const c of CONNECTIONS) {
    if (c.type === 'sharedMotif' || c.type === 'interpretation') {
      assert.ok(c.caution === true, `${c.id} caution required for type ${c.type}`);
    }
  }
  assert.ok(types.size >= 4, 'multiple connection types used');
});

test('timeline: every topic has events, years are sane, bilingual labels present', () => {
  assert.ok(TIMELINE.length >= 40, 'timeline has meaningful density');
  const currentYear = new Date().getFullYear();
  for (const e of TIMELINE) {
    assert.ok(getTopic(e.topicId), `${e.id} topic`);
    assert.ok(e.year > -4000 && e.year <= currentYear + 1, `${e.id} year range`);
    assert.ok(e.display.ar && e.display.en, `${e.id} bilingual`);
    assert.ok(['text', 'event', 'publication', 'discovery', 'science'].includes(e.kind), `${e.id} kind`);
  }
  const tlTopics = new Set(TIMELINE.map((e) => e.topicId));
  for (const t of TOPICS) assert.ok(tlTopics.has(t.id), `${t.id} on timeline`);
});

test('no duplicated ids anywhere', () => {
  const dup = (arr) => arr.filter((x, i) => arr.indexOf(x) !== i);
  assert.deepEqual(dup(DOMAINS.map((d) => d.id)), []);
  assert.deepEqual(dup(TOPICS.map((t) => t.id)), []);
  assert.deepEqual(dup(CONNECTIONS.map((c) => c.id)), []);
  assert.deepEqual(dup(TIMELINE.map((e) => e.id)), []);
  const refIds = [];
  for (const t of TOPICS) {
    t.references.forEach((r) => refIds.push(r.id));
    t.originalTexts.forEach((o) => refIds.push(o.id));
  }
  assert.deepEqual(dup(refIds), []);
});

test('domain lookups and cross-links resolve', () => {
  for (const t of TOPICS) {
    assert.ok(getDomain(t.domainId), `${t.id} domain`);
    for (const rel of t.related) assert.ok(getTopic(rel), `${t.id} → ${rel}`);
  }
});
