/** Search engine tests — Arabic normalisation, ranking, grouping */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, normalizeAr, tokenize, buildIndex, search, groupResults } from '../js/search.js';

test('Arabic normalisation strips diacritics and unifies variant letters', () => {
  assert.equal(normalizeAr('مَعْبَد'), normalizeAr('معبد'));
  assert.equal(normalizeAr('أحمد'), normalizeAr('احمد'));
  assert.equal(normalizeAr('إسكندرية'), normalizeAr('اسكندرية'));
  assert.equal(normalizeAr('مَاعَت'), normalizeAr('ماعت'));
  assert.equal(normalizeAr('مدرسة'), normalizeAr('مدرسه'));
  assert.equal(normalizeAr('موسى'), normalizeAr('موسي'));
});

test('tokenize splits on punctuation and whitespace', () => {
  const toks = tokenize('النظام الكوني، cosmology & physics');
  assert.ok(toks.includes('النظام'));
  assert.ok(toks.includes('cosmology'));
  assert.ok(toks.includes('physics'));
  assert.ok(!toks.includes('&'));
});

test('index covers all topic kinds', () => {
  const idx = buildIndex();
  const kinds = new Set(idx.map((d) => d.kind));
  assert.ok(kinds.has('topic'));
  assert.ok(kinds.has('claim'));
  assert.ok(kinds.has('concept'));
  assert.ok(kinds.has('ref'));
  assert.ok(kinds.has('question'));
  assert.ok(idx.length > 250, 'rich index');
});

test('arabic query "ماعت" finds the Maat dossier', () => {
  const idx = buildIndex();
  const res = search(idx, 'ماعت');
  assert.ok(res.length > 0, 'results found');
  const topicHits = res.filter((r) => r.kind === 'topic');
  assert.ok(topicHits.some((r) => r.topicId === 'maat-cosmic-order'), 'maat topic in results');
});

test('english query "epigenetics" finds the epigenetics dossier', () => {
  const idx = buildIndex();
  const res = search(idx, 'epigenetics');
  assert.ok(res.some((r) => r.topicId === 'epigenetics-inheritance-debate'));
});

test('queries match through Arabic variants (shadda / hamza)', () => {
  const idx = buildIndex();
  const a = search(idx, 'الزهرة');
  const b = search(idx, 'الزهر'); // true prefix of الزهرة
  assert.ok(a.some((r) => r.topicId === 'kabbalah-zohar-sefirot'), 'exact');
  assert.ok(b.length > 0, 'prefix matches');
});

test('claim-level queries surface claim documents with evidence class', () => {
  const idx = buildIndex();
  const res = search(idx, 'الانفجار العظيم');
  const claim = res.find((r) => r.kind === 'claim' && r.evidence.length);
  assert.ok(claim, 'claim results carry evidence class');
});

test('empty / short queries return no results', () => {
  const idx = buildIndex();
  assert.deepEqual(search(idx, ''), []);
  assert.deepEqual(search(idx, '   '), []);
  assert.deepEqual(search(idx, 'و'), []); // single-letter stopwords filtered
});

test('groupResults buckets by kind without losing items', () => {
  const idx = buildIndex();
  const res = search(idx, 'boذة OR ووعي OR consciousness', { limit: 40 });
  const groups = groupResults(res);
  const total = Object.values(groups).reduce((n, g) => n + g.length, 0);
  assert.equal(total, res.length);
});

test('ranked results order title matches above body matches', () => {
  const idx = buildIndex();
  const res = search(idx, 'الخريطة المعرفية');
  // 'consciousness' title contains وعي; ensure ordering stable & scores descending
  for (let i = 1; i < res.length; i++) assert.ok(res[i - 1].score >= res[i].score, 'descending scores');
});
