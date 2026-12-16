/**
 * NINURTA KNOWLEDGE ATLAS — dataset assembly + integrity validation
 * Used by the app (dashboard stats, lookups) and by tests/data.test.js.
 */

import { DOMAINS } from './domains.js';
import { TOPICS_PART1 } from './topics-part1.js';
import { TOPICS_PART2 } from './topics-part2.js';
import { TOPICS_PART3 } from './topics-part3.js';
import { CONNECTIONS } from './connections.js';
import { TIMELINE } from './timeline.js';

export const TOPICS = [...TOPICS_PART1, ...TOPICS_PART2, ...TOPICS_PART3];

export const EVIDENCE_CLASSES = ['ESTABLISHED', 'SUPPORTED', 'DEBATED', 'HYPOTHESIS', 'SPECULATIVE', 'SYMBOLIC'];
export const SOURCE_TIERS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const CONNECTION_TYPES = ['sharedMotif', 'influence', 'continuity', 'contrast', 'interpretation'];

const topicById = new Map(TOPICS.map((t) => [t.id, t]));
const domainById = new Map(DOMAINS.map((d) => [d.id, d]));

export function getTopic(id) { return topicById.get(id) || null; }
export function getDomain(id) { return domainById.get(id) || null; }
export function topicsOfDomain(domainId) { return TOPICS.filter((t) => t.domainId === domainId); }
export function connectionsOfTopic(id) {
  return CONNECTIONS.filter((c) => c.from === id || c.to === id);
}
export function otherEnd(conn, id) { return conn.from === id ? conn.to : conn.from; }

/** All references of a topic with their tier. */
export function referencesOfTopic(topic) {
  return topic.references || [];
}

/** Cross-topic reference index: refId -> { topicId, reference } */
export function buildReferenceIndex() {
  const index = new Map();
  for (const t of TOPICS) {
    for (const r of t.references || []) index.set(r.id, { topicId: t.id, reference: r });
    for (const o of t.originalTexts || []) index.set(o.id, { topicId: t.id, reference: o, isOriginal: true });
  }
  return index;
}

/**
 * Full offline dataset validation (also surfaced in the app's Settings › Data Health).
 * Returns { ok, errors: string[], stats }.
 */
export function validateDataset() {
  const errors = [];
  const seen = (set, id, what) => {
    if (set.has(id)) errors.push(`duplicate ${what}: ${id}`);
    set.add(id);
  };

  const domainIds = new Set();
  for (const d of DOMAINS) {
    seen(domainIds, d.id, 'domain id');
    if (!d.title?.ar || !d.title?.en) errors.push(`domain ${d.id}: missing bilingual title`);
    if (!d.color) errors.push(`domain ${d.id}: missing color`);
  }

  const topicIds = new Set();
  for (const t of TOPICS) {
    seen(topicIds, t.id, 'topic id');
    if (!domainIds.has(t.domainId)) errors.push(`topic ${t.id}: unknown domain ${t.domainId}`);
    for (const f of ['title', 'summary', 'period']) if (!t[f]?.ar || !t[f]?.en) errors.push(`topic ${t.id}: missing bilingual ${f}`);
    if (!Array.isArray(t.background) || !t.background.length) errors.push(`topic ${t.id}: empty background`);
    for (const p of t.background || []) if (!p.ar || !p.en) errors.push(`topic ${t.id}: background paragraph missing language`);
    if (!Array.isArray(t.concepts) || t.concepts.length < 3) errors.push(`topic ${t.id}: needs >= 3 concepts`);
    if (!Array.isArray(t.originalTexts) || !t.originalTexts.length) errors.push(`topic ${t.id}: needs original texts`);
    if (!Array.isArray(t.references) || t.references.length < 3) errors.push(`topic ${t.id}: needs >= 3 references`);
    if (!Array.isArray(t.claims) || !t.claims.length) errors.push(`topic ${t.id}: needs claims`);
    if (!Array.isArray(t.openQuestions) || !t.openQuestions.length) errors.push(`topic ${t.id}: needs open questions`);
    if (!Array.isArray(t.related) || !t.related.length) errors.push(`topic ${t.id}: needs related topics`);

    for (const c of t.concepts || []) {
      if (!c.term?.ar || !c.term?.en || !c.definition?.ar || !c.definition?.en) errors.push(`topic ${t.id}: concept ${c.id} bilingual missing`);
      if (!EVIDENCE_CLASSES.includes(c.evidence)) errors.push(`topic ${t.id}: concept ${c.id} bad evidence class ${c.evidence}`);
    }
    for (const r of t.references || []) {
      if (!r.id || !r.title || !r.authors) errors.push(`topic ${t.id}: reference missing fields`);
      if (!SOURCE_TIERS.includes(r.tier)) errors.push(`reference ${r.id}: bad tier ${r.tier}`);
      if (r.url !== null && r.url !== undefined && !/^https:\/\/[^\s]+\.[^\s]+/.test(r.url)) errors.push(`reference ${r.id}: suspicious url ${r.url}`);
      if (r.url && /example\.com|localhost|127\.0\.0\.1/.test(r.url)) errors.push(`reference ${r.id}: placeholder url`);
    }
    for (const o of t.originalTexts || []) {
      if (!o.id || !o.title?.ar || !o.lang || !o.era || !o.preservedIn) errors.push(`topic ${t.id}: originalText missing fields (${o.id || '?'})`);
      if (!SOURCE_TIERS.includes(o.tier)) errors.push(`originalText ${o.id}: bad tier ${o.tier}`);
    }
    for (const c of t.claims || []) {
      if (!c.text?.ar || !c.text?.en || !c.basis?.ar || !c.basis?.en) errors.push(`topic ${t.id}: claim ${c.id} bilingual missing`);
      if (!EVIDENCE_CLASSES.includes(c.classification)) errors.push(`claim ${c.id}: bad classification ${c.classification}`);
    }
    for (const rel of t.related || []) if (!topicIds.has(rel) && rel !== t.id) {
      // topicIds only partially filled during iteration; checked again below
    }
  }

  // second pass: cross references
  for (const t of TOPICS) {
    for (const rel of t.related || []) {
      if (!topicIds.has(rel)) errors.push(`topic ${t.id}: related topic not found: ${rel}`);
      if (rel === t.id) errors.push(`topic ${t.id}: related to itself`);
    }
    if (t.related && new Set(t.related).size !== t.related.length) errors.push(`topic ${t.id}: duplicate related entries`);
  }

  const connIds = new Set();
  for (const c of CONNECTIONS) {
    seen(connIds, c.id, 'connection id');
    if (!topicIds.has(c.from)) errors.push(`connection ${c.id}: unknown from ${c.from}`);
    if (!topicIds.has(c.to)) errors.push(`connection ${c.id}: unknown to ${c.to}`);
    if (c.from === c.to) errors.push(`connection ${c.id}: self connection`);
    if (!CONNECTION_TYPES.includes(c.type)) errors.push(`connection ${c.id}: bad type ${c.type}`);
    if (!c.explanation?.ar || !c.explanation?.en || !c.title?.ar || !c.title?.en) errors.push(`connection ${c.id}: bilingual missing`);
    if (!Array.isArray(c.references) || !c.references.length) errors.push(`connection ${c.id}: no supporting references`);
    const refIndex = buildReferenceIndex();
    for (const ref of c.references || []) {
      if (!topicIds.has(ref.topicId)) errors.push(`connection ${c.id}: ref topic ${ref.topicId} unknown`);
      if (!refIndex.has(ref.refId)) errors.push(`connection ${c.id}: ref id ${ref.refId} not found in any topic`);
      else if (refIndex.get(ref.refId).topicId !== ref.topicId) errors.push(`connection ${c.id}: ref ${ref.refId} belongs to another topic`);
    }
  }

  const tlIds = new Set();
  for (const e of TIMELINE) {
    seen(tlIds, e.id, 'timeline id');
    if (!topicIds.has(e.topicId)) errors.push(`timeline ${e.id}: unknown topic ${e.topicId}`);
    if (typeof e.year !== 'number') errors.push(`timeline ${e.id}: year must be number`);
    if (!e.display?.ar || !e.display?.en) errors.push(`timeline ${e.id}: bilingual missing`);
  }

  // every topic should appear on the timeline at least once
  const tlTopics = new Set(TIMELINE.map((e) => e.topicId));
  for (const t of TOPICS) if (!tlTopics.has(t.id)) errors.push(`topic ${t.id}: no timeline events`);

  const stats = {
    domains: DOMAINS.length,
    topics: TOPICS.length,
    connections: CONNECTIONS.length,
    timelineEvents: TIMELINE.length,
    references: TOPICS.reduce((n, t) => n + (t.references?.length || 0), 0),
    originalTexts: TOPICS.reduce((n, t) => n + (t.originalTexts?.length || 0), 0),
    claims: TOPICS.reduce((n, t) => n + (t.claims?.length || 0), 0),
    openQuestions: TOPICS.reduce((n, t) => n + (t.openQuestions?.length || 0), 0)
  };

  return { ok: errors.length === 0, errors, stats };
}

export { DOMAINS, CONNECTIONS, TIMELINE };
