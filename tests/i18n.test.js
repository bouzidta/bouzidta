/** i18n key parity & helper tests */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { I18N, makeT, flatten, LANGS } from '../js/i18n.js';

test('ar and en dictionaries have identical key sets', () => {
  const ar = Object.keys(flatten(I18N.ar)).sort();
  const en = Object.keys(flatten(I18N.en)).sort();
  assert.deepEqual(ar, en);
  assert.ok(ar.length >= 250, 'substantial UI coverage');
});

test('all values are non-empty strings', () => {
  for (const lang of LANGS) {
    for (const [k, v] of Object.entries(flatten(I18N[lang]))) {
      assert.equal(typeof v, 'string', `${lang}:${k}`);
      assert.ok(v.trim().length > 0, `${lang}:${k} empty`);
    }
  }
});

test('makeT resolves nested keys and falls back to the path', () => {
  const tAr = makeT('ar');
  const tEn = makeT('en');
  assert.equal(tAr('nav.dashboard'), 'لوحة القيادة');
  assert.equal(tEn('nav.dashboard'), 'Dashboard');
  assert.equal(tAr('nonexistent.key.path'), 'nonexistent.key.path');
  assert.equal(tAr('evidence.SPECULATIVE'), 'تخميني');
  assert.equal(tEn('evidence.SPECULATIVE'), 'SPECULATIVE');
});

test('evidence classes and tiers are translated in both languages', () => {
  for (const lang of LANGS) {
    const t = makeT(lang);
    for (const cls of ['ESTABLISHED', 'SUPPORTED', 'DEBATED', 'HYPOTHESIS', 'SPECULATIVE', 'SYMBOLIC']) {
      assert.notEqual(t(`evidence.${cls}`), `evidence.${cls}`);
      assert.notEqual(t(`evidence.desc${cls}`), `evidence.desc${cls}`);
    }
    for (const tier of ['A', 'B', 'C', 'D', 'E', 'F']) {
      assert.notEqual(t(`tier.${tier}`), `tier.${tier}`);
    }
  }
});

test('navigation covers the ten required sections in both languages', () => {
  const required = ['dashboard', 'atlas', 'explorer', 'texts', 'science', 'comparative', 'timeline', 'graph', 'library', 'settings'];
  for (const lang of LANGS) {
    const t = makeT(lang);
    for (const key of required) assert.notEqual(t(`nav.${key}`), `nav.${key}`);
  }
});
