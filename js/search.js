/**
 * NINURTA KNOWLEDGE ATLAS — bilingual full-text search
 * Arabic-aware normalisation (diacritics, alef/ya/ta-marbuta variants),
 * English case folding, ranked results over titles > claims > concepts > body.
 */

import { TOPICS, DOMAINS, EVIDENCE_CLASSES } from './data/index.js';

/** Normalise Arabic for matching: strip diacritics, unify variants, fold taa marbuta. */
export function normalizeAr(s) {
  return String(s)
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '') // harakat, tatweel, marks
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')           // آ أ إ ٱ -> ا
    .replace(/\u0649/g, '\u064A')                               // ى -> ي
    .replace(/\u0629/g, '\u0647')                               // ة -> ه
    .replace(/\u0624/g, '\u0648')                               // ؤ -> و
    .replace(/\u0626/g, '\u064A')                               // ئ -> ي
    .toLowerCase()
    .trim();
}

export function normalizeEn(s) {
  return String(s)
    .toLowerCase()
    .replace(/[’'"`]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .trim();
}

/** Combined normalisation used for indexing and querying. */
export function normalize(s) {
  return normalizeEn(normalizeAr(s)).replace(/\s+/g, ' ');
}

export function tokenize(s) {
  return normalize(s).split(/[\s\-–—:,;.()«»"'\[\]]+/).filter((t) => t.length > 1);
}

const FIELD_WEIGHT = { title: 6, concept: 4, claim: 3.5, question: 3, ref: 2, body: 1.5, domain: 3 };

function addDoc(store, doc) {
  const terms = new Set();
  for (const field of ['titleAr', 'titleEn', 'conceptAr', 'conceptEn', 'claimAr', 'claimEn', 'questionAr', 'questionEn', 'bodyAr', 'bodyEn', 'refAr', 'refEn', 'domainAr', 'domainEn']) {
    const text = doc[field];
    if (!text) continue;
    for (const tok of tokenize(text)) terms.add(tok);
  }
  doc._terms = terms;
  store.push(doc);
}

/** Build the searchable index once at startup. */
export function buildIndex() {
  const docs = [];
  const domainMap = new Map(DOMAINS.map((d) => [d.id, d]));

  for (const t of TOPICS) {
    const domain = domainMap.get(t.domainId);
    addDoc(docs, {
      kind: 'topic',
      id: t.id,
      topicId: t.id,
      titleAr: t.title.ar,
      titleEn: t.title.en,
      domainAr: domain?.title?.ar || '',
      domainEn: domain?.title?.en || '',
      bodyAr: `${t.summary.ar} ${t.background.map((p) => p.ar).join(' ')}`,
      bodyEn: `${t.summary.en} ${t.background.map((p) => p.en).join(' ')}`,
      evidence: (t.claims || []).map((c) => c.classification)
    });

    for (const c of t.concepts || []) {
      addDoc(docs, {
        kind: 'concept', id: `${t.id}::${c.id}`, topicId: t.id,
        titleAr: c.term.ar, titleEn: c.term.en,
        bodyAr: c.definition.ar, bodyEn: c.definition.en,
        evidence: [c.evidence]
      });
    }
    for (const c of t.claims || []) {
      addDoc(docs, {
        kind: 'claim', id: `${t.id}::${c.id}`, topicId: t.id,
        titleAr: c.text.ar, titleEn: c.text.en,
        bodyAr: c.basis.ar, bodyEn: c.basis.en,
        evidence: [c.classification]
      });
    }
    for (const q of t.openQuestions || []) {
      addDoc(docs, {
        kind: 'question', id: `${t.id}::q`, topicId: t.id,
        titleAr: q.ar, titleEn: q.en, evidence: []
      });
    }
    for (const r of t.references || []) {
      addDoc(docs, {
        kind: 'ref', id: `${t.id}::${r.id}`, topicId: t.id,
        titleAr: r.title, titleEn: r.title,
        refAr: `${r.authors || ''} ${r.publisher || ''} ${r.year || ''}`,
        refEn: `${r.authors || ''} ${r.publisher || ''} ${r.year || ''}`,
        bodyAr: r.relevance?.ar || '', bodyEn: r.relevance?.en || '',
        evidence: [], tier: r.tier
      });
    }
    for (const o of t.originalTexts || []) {
      addDoc(docs, {
        kind: 'ref', id: `${t.id}::${o.id}`, topicId: t.id,
        titleAr: o.title.ar, titleEn: o.title.en,
        refAr: `${o.lang} ${o.era} ${o.preservedIn}`, refEn: `${o.lang} ${o.era} ${o.preservedIn}`,
        bodyAr: o.note?.ar || '', bodyEn: o.note?.en || '',
        evidence: [], tier: o.tier
      });
    }
  }
  return docs;
}

/**
 * Query the index.
 * @returns [{kind, topicId, id, titleAr, titleEn, score, matchedTerms, field}]
 */
export function search(index, query, { limit = 40, kinds = null } = {}) {
  const qTokens = tokenize(query);
  if (!qTokens.length) return [];
  const qNorm = normalize(query);

  const results = [];
  for (const doc of index) {
    if (kinds && !kinds.includes(doc.kind)) continue;
    let score = 0;
    const matched = [];
    const titleAr = normalize(doc.titleAr || '');
    const titleEn = normalize(doc.titleEn || '');

    for (const tok of qTokens) {
      let tokScore = 0;
      if (titleAr.includes(tok) || titleEn.includes(tok)) tokScore = FIELD_WEIGHT.title;
      if (tokScore < FIELD_WEIGHT.claim && (normalize(doc.claimAr || '').includes(tok) || titleAr.includes(tok) && doc.kind === 'claim')) {
        tokScore = Math.max(tokScore, FIELD_WEIGHT.claim);
      }
      if (doc._terms.has(tok)) tokScore = Math.max(tokScore, FIELD_WEIGHT.body);
      else {
        // prefix match fallback (cheap)
        for (const term of doc._terms) {
          if (term.startsWith(tok) && tok.length >= 3) { tokScore = Math.max(tokScore, FIELD_WEIGHT.body * 0.8); break; }
        }
      }
      if (tokScore > 0) { score += tokScore; matched.push(tok); }
    }

    if (score > 0) {
      // phrase bonus
      if (titleAr.includes(qNorm) || titleEn.includes(qNorm)) score += 4;
      results.push({
        kind: doc.kind, topicId: doc.topicId, id: doc.id,
        titleAr: doc.titleAr, titleEn: doc.titleEn,
        evidence: doc.evidence || [], tier: doc.tier || null,
        score, matchedTerms: [...new Set(matched)]
      });
    }
  }

  results.sort((a, b) => b.score - a.score || String(a.titleEn).localeCompare(String(b.titleEn)));
  return results.slice(0, limit);
}

export function groupResults(results) {
  const groups = { topic: [], claim: [], concept: [], ref: [], question: [] };
  for (const r of results) (groups[r.kind] || groups.topic).push(r);
  return groups;
}

export default { buildIndex, search, groupResults, normalize, tokenize };
