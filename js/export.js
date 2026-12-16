/**
 * NINURTA KNOWLEDGE ATLAS — export & import utilities
 * JSON backup, Markdown dossier/notebook export, print-to-PDF.
 * Browser-only helpers are guarded so Node tests can import the pure functions.
 */

import { TOPICS, DOMAINS, getTopic, getDomain, EVIDENCE_CLASSES, SOURCE_TIERS } from './data/index.js';

const MD_TIER_LABEL = {
  A: 'A · Primary historical source',
  B: 'B · Peer-reviewed research',
  C: 'C · University / institutional publication',
  D: 'D · Academic book',
  E: 'E · Secondary publication',
  F: 'F · Unverified / speculative'
};

export function downloadFile(filename, content, mime = 'text/plain;charset=utf-8') {
  if (typeof document === 'undefined' || typeof URL === 'undefined' || !URL.createObjectURL) return false;
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return true;
}

export function safeFilename(s) {
  return String(s)
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .slice(0, 80)
    .replace(/-+$/, '') || 'export';
}

/* ---------------- Markdown: single dossier ---------------- */

function mdEscape(s) {
  return String(s).replace(/\|/g, '\\|');
}

export function topicToMarkdown(topic, { lang = 'ar' } = {}) {
  const domain = getDomain(topic.domainId);
  const L = (bilingual) => (lang === 'ar' ? bilingual.ar : bilingual.en);
  const lines = [];

  lines.push(`# ${L(topic.title)}`);
  lines.push('');
  lines.push(`- **${lang === 'ar' ? 'المجال' : 'Domain'}:** ${domain ? L(domain.title) : topic.domainId}`);
  lines.push(`- **${lang === 'ar' ? 'الفترة' : 'Period'}:** ${L(topic.period)}`);
  lines.push(`- **ID:** \`${topic.id}\``);
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'الملخص' : 'Summary'}`);
  lines.push('');
  lines.push(L(topic.summary));
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'الخلفية التاريخية' : 'Historical background'}`);
  lines.push('');
  for (const p of topic.background) lines.push(`${L(p)}\n`);
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'المفاهيم الأساسية' : 'Core concepts'}`);
  lines.push('');
  lines.push(`| ${lang === 'ar' ? 'المفهوم' : 'Concept'} | ${lang === 'ar' ? 'التعريف' : 'Definition'} | ${lang === 'ar' ? 'الدليل' : 'Evidence'} |`);
  lines.push('|---|---|---|');
  for (const c of topic.concepts) lines.push(`| ${mdEscape(L(c.term))} | ${mdEscape(L(c.definition))} | ${c.evidence} |`);
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'النصوص الأصلية' : 'Original texts'}`);
  lines.push('');
  for (const o of topic.originalTexts) {
    lines.push(`- **${L(o.title)}** (${o.lang}, ${o.era}) — ${lang === 'ar' ? 'الحفظ' : 'Preserved in'} ${o.preservedIn} [${o.tier}]`);
  }
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'المراجع' : 'References'}`);
  lines.push('');
  for (const r of topic.references) {
    const url = r.url ? ` — ${r.url}` : '';
    lines.push(`- [${r.tier}] ${r.authors} (${r.year || 'n.d.'}). *${r.title}*. ${r.publisher}${url}`);
  }
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'الادعاءات وتصنيف الدليل' : 'Claims & evidence classification'}`);
  lines.push('');
  for (const c of topic.claims) {
    lines.push(`### [${c.classification}] ${L(c.text)}`);
    lines.push(`*${lang === 'ar' ? 'الأساس:' : 'Basis:'}* ${L(c.basis)}`);
    lines.push('');
  }

  lines.push(`## ${lang === 'ar' ? 'القراءات العلمية' : 'Scholarly readings'}`);
  lines.push('');
  for (const i of topic.interpretations || []) {
    lines.push(`- **${L(i.school)}** — ${L(i.claim)} *(${L(i.assessment)})*`);
  }
  lines.push('');

  if (topic.contradictions?.length) {
    lines.push(`## ${lang === 'ar' ? 'تناقضات ونقاشات' : 'Contradictions & debates'}`);
    lines.push('');
    for (const c of topic.contradictions) {
      lines.push(`- **${L(c.question)}**`);
      for (const p of c.positions) lines.push(`  - ${L(p.side)}: ${L(p.summary)}`);
    }
    lines.push('');
  }

  lines.push(`## ${lang === 'ar' ? 'أسئلة مفتوحة' : 'Open questions'}`);
  lines.push('');
  for (const q of topic.openQuestions) lines.push(`- ${L(q)}`);
  lines.push('');

  lines.push(`## ${lang === 'ar' ? 'مواضيع ذات صلة' : 'Related topics'}`);
  lines.push('');
  for (const id of topic.related || []) {
    const t = getTopic(id);
    if (t) lines.push(`- [${L(t.title)}](#/topic/${t.id})`);
  }
  lines.push('');
  lines.push(`---`);
  lines.push(lang === 'ar'
    ? '*مُصدَّر من أطلس النورا المعرفي — التصنيف يخص قوة الدليل لا صحة المعتقد.*'
    : '*Exported from NINURTA Knowledge Atlas — classification rates evidential strength, not belief truth.*');
  return lines.join('\n');
}

/* ---------------- Markdown: whole workspace ---------------- */

export function workspaceToMarkdown(state) {
  const lines = ['# NINURTA Knowledge Atlas — Workspace Export', ''];
  lines.push(`- ${state.notes.length} notes`);
  lines.push(`- ${state.notebooks.length} notebooks`);
  lines.push(`- ${state.bookmarks.length} bookmarks`);
  lines.push(`- ${state.contradictions.length} tracked contradictions`);
  lines.push('');

  lines.push('## Notebooks', '');
  if (!state.notebooks.length) lines.push('_none_');
  for (const nb of state.notebooks) lines.push(`- ${nb.name}`);
  lines.push('');

  lines.push('## Notes', '');
  if (!state.notes.length) lines.push('_none_');
  for (const n of state.notes) {
    const topic = n.topicId ? getTopic(n.topicId) : null;
    lines.push(`### ${n.title || '(untitled)'}`);
    if (topic) lines.push(`*topic:* ${topic.title.ar} / ${topic.title.en}`);
    lines.push('');
    lines.push(n.body);
    lines.push('');
  }

  lines.push('## Bookmarked topics', '');
  for (const b of state.bookmarks) {
    const t = getTopic(b.topicId);
    if (t) lines.push(`- [${t.title.en}](#/topic/${t.id})`);
  }
  lines.push('');

  lines.push('## Tracked contradictions', '');
  for (const c of state.contradictions) {
    lines.push(`- [${c.status}] ${c.question}`);
  }
  lines.push('');

  lines.push('## Cross-references', '');
  for (const x of state.crossRefs) {
    lines.push(`- ${x.fromTopic} ↔ ${x.toTopic}${x.note ? ` — ${x.note}` : ''}`);
  }
  return lines.join('\n');
}

/* ---------------- JSON backup ---------------- */

export function backupToJson(backup) {
  return JSON.stringify(backup, null, 2);
}

/** Parse + validate an imported backup payload (pure, testable). */
export function parseBackup(text) {
  let payload;
  try {
    payload = JSON.parse(text);
  } catch {
    return { ok: false, error: 'not-json' };
  }
  if (!payload || payload.app !== 'ninurta-knowledge-atlas' || payload.version !== 1) return { ok: false, error: 'unknown-schema' };
  const d = payload.userData;
  if (!d || typeof d !== 'object' || !Array.isArray(d.notes) || !Array.isArray(d.notebooks) || !Array.isArray(d.history)) {
    return { ok: false, error: 'bad-structure' };
  }
  return { ok: true, payload };
}

/* ---------------- PDF (print pipeline) ---------------- */

/** Render a printable document and open the browser print dialog (save-as-PDF). */
export function printToPdf(markup, title = 'NINURTA') {
  if (typeof document === 'undefined') return false;
  const win = window.open('', '_blank');
  if (!win) return false;
  win.document.write(`<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${title}</title>
<style>
  body{font-family:Georgia,'Times New Roman',serif;direction:rtl;margin:2.5cm;color:#111;line-height:1.7}
  h1,h2,h3{color:#6b5322} table{border-collapse:collapse;width:100%} td,th{border:1px solid #999;padding:6px;font-size:12px}
  a{color:#6b5322;text-decoration:none} .badge{border:1px solid #6b5322;padding:1px 6px;border-radius:3px;font-size:11px}
  @media print{body{margin:1.5cm}}
</style></head><body>${markup}</body></html>`);
  win.document.close();
  setTimeout(() => { win.focus(); win.print(); }, 350);
  return true;
}

/** Convert a topic dossier to standalone printable HTML. */
export function topicToPrintHtml(topic, { lang = 'ar' } = {}) {
  const md = topicToMarkdown(topic, { lang });
  const escaped = md
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/^### (.*)$/gm, '<h3>$1</h3>')
    .replace(/^## (.*)$/gm, '<h2>$1</h2>')
    .replace(/^# (.*)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/^- (.*)$/gm, '<li>$1</li>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br>');
  return `<div dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><p>${escaped}</p></div>`;
}

export const EXPORT_STATS_HINT = { EVIDENCE_CLASSES, SOURCE_TIERS, DOMAINS, TOPICS };

export default {
  downloadFile, topicToMarkdown, workspaceToMarkdown, backupToJson, parseBackup, printToPdf, topicToPrintHtml, safeFilename
};
