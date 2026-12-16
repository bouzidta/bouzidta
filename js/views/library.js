/** Research Library view — notebooks, notes, saved sources, bookmarks,
 *  collections, contradiction tracking, cross-references, history, exports */

import { TOPICS, getTopic, getDomain, buildReferenceIndex } from '../data/index.js';
import { esc, L, fmtDate, timeAgo, evidenceBadge, tierBadge } from '../ui.js';
import { workspaceToMarkdown, downloadFile, backupToJson, printToPdf } from '../export.js';

const TABS = ['notebooks', 'notes', 'savedSources', 'bookmarks', 'collections', 'contradictions', 'crossRefs', 'history'];

export function render(ctx, params = {}) {
  const { t, lang, store } = ctx;
  const state = store.state;
  const tab = TABS.includes(params.tab) ? params.tab : 'notebooks';
  const refIndex = buildReferenceIndex();

  const tabBtn = (id) => `<button class="tab ${tab === id ? 'is-on' : ''}" data-tab="${id}">${esc(t('library.' + id))}</button>`;

  /* --- notebooks --- */
  const notebooksHtml = state.notebooks.length
    ? `<ul class="lib-list">${state.notebooks.map((nb) => {
        const count = state.notes.filter((n) => n.notebookId === nb.id).length;
        return `<li class="lib-item">
          <strong>${esc(nb.name)}</strong>
          <span class="muted small">${count} ${esc(t('library.notes'))}</span>
          <button class="btn btn-ghost btn-sm" data-del-notebook="${esc(nb.id)}">${esc(t('common.delete'))}</button>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyNotebooks'))}</div>`;

  /* --- notes --- */
  const notesHtml = state.notes.length
    ? `<ul class="lib-list">${state.notes.map((n) => {
        const topic = n.topicId ? getTopic(n.topicId) : null;
        return `<li class="lib-item note-item">
          <div>
            <strong>${esc(n.title || '(untitled)')}</strong>
            ${topic ? `<a class="muted small" href="#/topic/${esc(topic.id)}">← ${esc(L(topic.title, lang))}</a>` : `<span class="muted small">${esc(t('library.noTopic'))}</span>`}
            <p class="note-preview">${esc(n.body.slice(0, 220))}${n.body.length > 220 ? '…' : ''}</p>
            <span class="muted small">${esc(fmtDate(n.updated, lang))}</span>
          </div>
          <div class="lib-item-actions">
            <button class="btn btn-ghost btn-sm" data-edit-note="${esc(n.id)}">${esc(t('common.open'))}</button>
            <button class="btn btn-ghost btn-sm" data-del-note="${esc(n.id)}">${esc(t('common.delete'))}</button>
          </div>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyNotes'))}</div>`;

  /* --- saved sources --- */
  const savedHtml = state.savedRefs.length
    ? `<ul class="lib-list">${state.savedRefs.map((sr) => {
        const hit = refIndex.get(sr.refId);
        const topic = hit ? getTopic(hit.topicId) : null;
        const r = hit?.reference;
        if (!r) return '';
        return `<li class="lib-item">
          ${tierBadge(r.tier, t)}
          <div>
            <strong>${esc(r.title)}</strong>
            <p class="muted small">${esc(r.authors || '')}${r.year ? ` (${r.year})` : ''} — ${esc(r.publisher || r.lang || '')}</p>
            ${topic ? `<a class="muted small" href="#/topic/${esc(topic.id)}">${esc(L(topic.title, lang))}</a>` : ''}
            ${r.url ? `<a class="ref-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(t('common.sourceLink'))} ↗</a>` : ''}
          </div>
          <button class="btn btn-ghost btn-sm" data-unsave="${esc(sr.refId)}">☆</button>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptySources'))}</div>`;

  /* --- bookmarks --- */
  const bmHtml = state.bookmarks.length
    ? `<ul class="lib-list">${state.bookmarks.map((b) => {
        const topic = getTopic(b.topicId);
        if (!topic) return '';
        const dom = getDomain(topic.domainId);
        return `<li class="lib-item">
          <span class="domain-dot" style="background:${esc(dom?.color || '#999')}"></span>
          <div><a href="#/topic/${esc(topic.id)}"><strong>${esc(L(topic.title, lang))}</strong></a>
          <p class="muted small">${esc(dom ? L(dom.title, lang) : '')}</p></div>
          <button class="btn btn-ghost btn-sm" data-unbookmark="${esc(topic.id)}">${esc(t('common.delete'))}</button>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyBookmarks'))}</div>`;

  /* --- collections --- */
  const colHtml = state.collections.length
    ? `<ul class="lib-list">${state.collections.map((c) => `
        <li class="lib-item">
          <div><strong>${esc(c.name)}</strong>
          <p class="chip-row">${c.topicIds.map((id) => { const tp = getTopic(id); return tp ? `<a class="chip" href="#/topic/${esc(id)}">${esc(L(tp.title, lang))}</a>` : ''; }).join('')}</p></div>
          <button class="btn btn-ghost btn-sm" data-del-col="${esc(c.id)}">${esc(t('common.delete'))}</button>
        </li>`).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyCollections'))}</div>`;

  /* --- contradictions --- */
  const ctHtml = state.contradictions.length
    ? `<ul class="lib-list">${state.contradictions.map((c) => {
        const topic = c.topicId ? getTopic(c.topicId) : null;
        return `<li class="lib-item ${c.status === 'resolved' ? 'is-resolved' : ''}">
          <div>
            <span class="badge ${c.status === 'resolved' ? 'ev-established' : 'ev-debated'}">${esc(c.status === 'resolved' ? t('library.resolved') : t('library.openStatus'))}</span>
            <p>${esc(c.question)}</p>
            ${topic ? `<a class="muted small" href="#/topic/${esc(topic.id)}">${esc(L(topic.title, lang))}</a>` : ''}
            <span class="muted small">${esc(fmtDate(c.updated, lang))}</span>
          </div>
          <div class="lib-item-actions">
            <button class="btn btn-ghost btn-sm" data-toggle-ct="${esc(c.id)}">${esc(c.status === 'resolved' ? t('library.markOpen') : t('library.markResolved'))}</button>
            <button class="btn btn-ghost btn-sm" data-del-ct="${esc(c.id)}">${esc(t('common.delete'))}</button>
          </div>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyContradictions'))}</div>`;

  /* --- cross refs --- */
  const xHtml = state.crossRefs.length
    ? `<ul class="lib-list">${state.crossRefs.map((x) => {
        const a = getTopic(x.fromTopic); const b = getTopic(x.toTopic);
        return `<li class="lib-item">
          <div>
            <strong><a href="#/topic/${esc(x.fromTopic)}">${esc(a ? L(a.title, lang) : x.fromTopic)}</a> ⇄ <a href="#/topic/${esc(x.toTopic)}">${esc(b ? L(b.title, lang) : x.toTopic)}</a></strong>
            ${x.note ? `<p class="muted small">${esc(x.note)}</p>` : ''}
          </div>
          <button class="btn btn-ghost btn-sm" data-del-x="${esc(x.id)}">${esc(t('common.delete'))}</button>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyCrossRefs'))}</div>`;

  /* --- history --- */
  const histHtml = state.history.length
    ? `<ul class="lib-list">${state.history.slice(0, 60).map((h) => {
        const topic = h.topicId ? getTopic(h.topicId) : null;
        return `<li class="lib-item hist-item">
          <span class="muted small">${esc(timeAgo(h.ts, t))}</span>
          <strong>${esc(t('workspace.historyAction.' + h.action) || h.action)}</strong>
          <span>${esc(h.detail)}</span>
          ${topic ? `<a class="muted small" href="#/topic/${esc(topic.id)}">${esc(L(topic.title, lang))}</a>` : ''}
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty">${esc(t('library.emptyHistory'))}</div>`;

  const bodies = {
    notebooks: notebooksHtml,
    notes: notesHtml,
    savedSources: savedHtml,
    bookmarks: bmHtml,
    collections: colHtml,
    contradictions: ctHtml,
    crossRefs: xHtml,
    history: histHtml
  };

  const noteOptions = (sel) => `<option value="">${esc(t('library.noTopic'))}</option>` + TOPICS
    .map((tp) => `<option value="${esc(tp.id)}" ${sel === tp.id ? 'selected' : ''}>${esc(L(tp.title, lang))}</option>`).join('');

  return `
  <div class="view view-library">
    <div class="section-head">
      <h1>${esc(t('library.heading'))}</h1>
      <p>${esc(t('library.hint'))}</p>
    </div>

    <div class="lib-toolbar card">
      <div class="ws-actions">
        <button class="btn btn-gold btn-sm" id="lib-new-notebook">${esc(t('library.newNotebook'))}</button>
        <button class="btn btn-ghost btn-sm" id="lib-new-note">${esc(t('library.addNote'))}</button>
        <button class="btn btn-ghost btn-sm" id="lib-new-ct">${esc(t('library.addContradiction'))}</button>
        <button class="btn btn-ghost btn-sm" id="lib-new-col">${esc(t('library.addCollection'))}</button>
      </div>
      <span class="spacer"></span>
      <div class="ws-actions">
        <button class="btn btn-ghost btn-sm" id="lib-md">${esc(t('library.exportMd'))}</button>
        <button class="btn btn-ghost btn-sm" id="lib-pdf">${esc(t('library.exportPdf'))}</button>
        <button class="btn btn-ghost btn-sm" id="lib-json">${esc(t('library.exportJson'))}</button>
      </div>
    </div>

    <div id="lib-form" class="ws-form card" hidden></div>

    <div class="tabs">${TABS.map(tabBtn).join('')}</div>
    <div class="card panel lib-body" id="lib-body">${bodies[tab]}</div>
  </div>`;
}

export function mount(mountEl, ctx, params) {
  const { t, lang, store, navigate, toast } = ctx;
  const state = store.state;
  const formHost = mountEl.querySelector('#lib-form');

  const openForm = (html, wire) => {
    formHost.hidden = false;
    formHost.innerHTML = html;
    wire(formHost);
  };
  const closeForm = () => { formHost.hidden = true; formHost.innerHTML = ''; };

  for (const btn of mountEl.querySelectorAll('.tab')) {
    btn.addEventListener('click', () => navigate(`/library?tab=${btn.dataset.tab}`));
  }

  mountEl.querySelector('#lib-new-notebook')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('library.notebookName'))}<input id="nb-name" type="text"></label>
      <div class="ws-actions"><button class="btn btn-gold" id="nb-save">${esc(t('common.save'))}</button>
      <button class="btn btn-ghost" id="nb-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        root.querySelector('#nb-cancel').onclick = closeForm;
        root.querySelector('#nb-save').onclick = () => {
          const name = root.querySelector('#nb-name').value.trim();
          if (name) store.addNotebook(name);
          closeForm(); toast(t('common.save')); navigate('/library?tab=notebooks');
        };
      });
  });

  mountEl.querySelector('#lib-new-note')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('common.title'))}<input id="ln-title" type="text" placeholder="${esc(t('workspace.noteTitlePlaceholder'))}"></label>
      <label>${esc(t('library.attachTopic'))}<select id="ln-topic"></select></label>
      <label>${esc(t('common.body'))}<textarea id="ln-body" rows="4" placeholder="${esc(t('workspace.noteBodyPlaceholder'))}"></textarea></label>
      <div class="ws-actions"><button class="btn btn-gold" id="ln-save">${esc(t('workspace.saveNote'))}</button>
      <button class="btn btn-ghost" id="ln-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        const sel = root.querySelector('#ln-topic');
        sel.innerHTML = `<option value="">${esc(t('library.noTopic'))}</option>` + TOPICS.map((tp) => `<option value="${esc(tp.id)}">${esc(L(tp.title, lang))}</option>`).join('');
        root.querySelector('#ln-cancel').onclick = closeForm;
        root.querySelector('#ln-save').onclick = () => {
          store.addNote({ title: root.querySelector('#ln-title').value, body: root.querySelector('#ln-body').value, topicId: sel.value || null });
          closeForm(); toast(t('workspace.noteSaved')); navigate('/library?tab=notes');
        };
      });
  });

  mountEl.querySelector('#lib-new-ct')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('library.contradictionQuestion'))}<textarea id="lc-q" rows="2"></textarea></label>
      <label>${esc(t('library.attachTopic'))}<select id="lc-topic"></select></label>
      <div class="ws-actions"><button class="btn btn-gold" id="lc-save">${esc(t('common.save'))}</button>
      <button class="btn btn-ghost" id="lc-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        const sel = root.querySelector('#lc-topic');
        sel.innerHTML = `<option value="">${esc(t('library.noTopic'))}</option>` + TOPICS.map((tp) => `<option value="${esc(tp.id)}">${esc(L(tp.title, lang))}</option>`).join('');
        root.querySelector('#lc-cancel').onclick = closeForm;
        root.querySelector('#lc-save').onclick = () => {
          const q = root.querySelector('#lc-q').value.trim();
          if (q) store.addContradiction(q, sel.value || null);
          closeForm(); toast(t('common.save')); navigate('/library?tab=contradictions');
        };
      });
  });

  mountEl.querySelector('#lib-new-col')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('library.collections'))} — ${esc(t('common.title'))}<input id="cl-name" type="text"></label>
      <div class="ws-actions"><button class="btn btn-gold" id="cl-save">${esc(t('common.save'))}</button>
      <button class="btn btn-ghost" id="cl-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        root.querySelector('#cl-cancel').onclick = closeForm;
        root.querySelector('#cl-save').onclick = () => {
          const name = root.querySelector('#cl-name').value.trim();
          if (name) store.addCollection(name, []);
          closeForm(); toast(t('common.save')); navigate('/library?tab=collections');
        };
      });
  });

  // row actions
  mountEl.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const d = btn.dataset;
    if (d.delNotebook) { store.removeNotebook(d.delNotebook); navigate('/library?tab=notebooks'); }
    else if (d.delNote) { store.removeNote(d.delNote); navigate('/library?tab=notes'); }
    else if (d.editNote) {
      const n = state.notes.find((x) => x.id === d.editNote);
      if (n) openForm(`
        <label>${esc(t('common.title'))}<input id="en-title" type="text" value="${esc(n.title)}"></label>
        <label>${esc(t('common.body'))}<textarea id="en-body" rows="5">${esc(n.body)}</textarea></label>
        <div class="ws-actions"><button class="btn btn-gold" id="en-save">${esc(t('common.save'))}</button>
        <button class="btn btn-ghost" id="en-cancel">${esc(t('common.cancel'))}</button></div>`,
        (root) => {
          root.querySelector('#en-cancel').onclick = closeForm;
          root.querySelector('#en-save').onclick = () => {
            store.updateNote(n.id, { title: root.querySelector('#en-title').value, body: root.querySelector('#en-body').value });
            closeForm(); toast(t('common.save')); navigate('/library?tab=notes');
          };
        });
    }
    else if (d.unsave) { store.toggleSavedRef(d.unsave, null); navigate('/library?tab=savedSources'); }
    else if (d.unbookmark) { store.toggleBookmark(d.unbookmark); navigate('/library?tab=bookmarks'); }
    else if (d.delCol) { store.removeCollection(d.delCol); navigate('/library?tab=collections'); }
    else if (d.toggleCt) {
      const item = state.contradictions.find((c) => c.id === d.toggleCt);
      if (item) store.setContradictionStatus(item.id, item.status === 'resolved' ? 'open' : 'resolved');
      navigate('/library?tab=contradictions');
    }
    else if (d.delCt) { store.removeContradiction(d.delCt); navigate('/library?tab=contradictions'); }
    else if (d.delX) { store.removeCrossRef(d.delX); navigate('/library?tab=crossRefs'); }
  });

  // exports
  mountEl.querySelector('#lib-md')?.addEventListener('click', () => {
    downloadFile('ninurta-workspace.md', workspaceToMarkdown(store.state), 'text/markdown;charset=utf-8');
    store.log('export', 'workspace markdown', null);
    toast(t('common.export'));
  });
  mountEl.querySelector('#lib-json')?.addEventListener('click', () => {
    downloadFile('ninurta-backup.json', backupToJson(store.exportBackup()), 'application/json;charset=utf-8');
    store.log('export', 'workspace json', null);
    toast(t('common.export'));
  });
  mountEl.querySelector('#lib-pdf')?.addEventListener('click', () => {
    const md = workspaceToMarkdown(store.state);
    const html = md.split('\n').map((line) => {
      if (line.startsWith('# ')) return `<h1>${esc(line.slice(2))}</h1>`;
      if (line.startsWith('## ')) return `<h2>${esc(line.slice(3))}</h2>`;
      if (line.startsWith('### ')) return `<h3>${esc(line.slice(4))}</h3>`;
      if (line.startsWith('- ')) return `<li>${esc(line.slice(2))}</li>`;
      return `<p>${esc(line)}</p>`;
    }).join('\n');
    printToPdf(html, 'NINURTA Workspace');
    store.log('export', 'workspace pdf', null);
  });
}

export default { render, mount };
