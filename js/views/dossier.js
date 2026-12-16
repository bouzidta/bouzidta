/** Research dossier (topic detail) — the core reading surface */

import { getTopic, getDomain, connectionsOfTopic, otherEnd, TIMELINE } from '../data/index.js';
import { esc, evidenceBadge, tierBadge, L, clamp, toast } from '../ui.js';
import { topicToMarkdown, topicToPrintHtml, downloadFile, safeFilename } from '../export.js';

export function render(ctx, params = {}) {
  const { t, lang, store } = ctx;
  const topic = getTopic(params.id);
  if (!topic) return `<div class="view"><div class="empty card">${esc(t('error.notFound'))} — <a href="#/explorer">${esc(t('error.home'))}</a></div></div>`;

  const domain = getDomain(topic.domainId);
  const bookmarked = store.isBookmarked(topic.id);
  const conns = connectionsOfTopic(topic.id);
  const events = TIMELINE.filter((e) => e.topicId === topic.id).sort((a, b) => a.year - b.year);
  const related = (topic.related || []).map(getTopic).filter(Boolean);

  const refRows = topic.references.map((r) => {
    const saved = store.isSavedRef(r.id);
    return `
    <li class="ref-row" data-ref="${esc(r.id)}">
      ${tierBadge(r.tier, t)}
      <div class="ref-body">
        <strong>${esc(r.authors)}${r.year ? ` (${r.year})` : ''}</strong>. <em>${esc(r.title)}</em>. ${esc(r.publisher)}
        ${r.url ? `<a class="ref-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(t('common.sourceLink'))} ↗</a>` : `<span class="muted small">(${esc(t('common.noVerifiedLink'))})</span>`}
        <p class="muted small">${esc(L(r.relevance, lang))}</p>
      </div>
      <button class="btn btn-ghost btn-sm save-ref ${saved ? 'is-on' : ''}" data-save-ref="${esc(r.id)}">${saved ? '★' : '☆'}</button>
    </li>`;
  }).join('');

  const originalRows = topic.originalTexts.map((o) => `
    <li class="ref-row">
      ${tierBadge(o.tier, t)}
      <div class="ref-body">
        <strong>${esc(L(o.title, lang))}</strong>
        ${o.originalTitle ? `<span class="orig-title">${esc(o.originalTitle)}</span>` : ''}
        <p class="muted small">${esc(o.lang)} · ${esc(o.era)} · ${esc(o.preservedIn)}</p>
        <p class="muted small">${esc(L(o.note, lang))}</p>
      </div>
      <button class="btn btn-ghost btn-sm save-ref ${store.isSavedRef(o.id) ? 'is-on' : ''}" data-save-ref="${esc(o.id)}">${store.isSavedRef(o.id) ? '★' : '☆'}</button>
    </li>`).join('');

  const claimCards = topic.claims.map((c) => `
    <article class="claim-card card ev-border-${c.classification.toLowerCase()}">
      <div class="claim-head">${evidenceBadge(c.classification, t)}</div>
      <h4>${esc(L(c.text, lang))}</h4>
      <p class="muted small"><strong>${esc(t('common.evidenceBasis'))}:</strong> ${esc(L(c.basis, lang))}</p>
    </article>`).join('');

  const conceptCards = topic.concepts.map((c) => `
    <article class="concept-card card">
      <div class="concept-head"><h4>${esc(L(c.term, lang))}</h4>${evidenceBadge(c.evidence, t)}</div>
      <p>${esc(L(c.definition, lang))}</p>
    </article>`).join('');

  const interpretationRows = (topic.interpretations || []).map((i) => `
    <li class="interp-row">
      <strong>${esc(L(i.school, lang))}</strong>
      <p>${esc(L(i.claim, lang))}</p>
      <p class="muted small">${esc(L(i.assessment, lang))}</p>
    </li>`).join('');

  const contradictionRows = (topic.contradictions || []).map((c) => `
    <li class="contra-row">
      <h4>${esc(L(c.question, lang))}</h4>
      <div class="contra-pair">
        ${c.positions.map((p) => `<div class="contra-side"><span class="side-label">${esc(L(p.side, lang))}</span><p>${esc(L(p.summary, lang))}</p></div>`).join('')}
      </div>
      <button class="btn btn-ghost btn-sm track-contradiction" data-question="${esc(L(c.question, lang))}">${esc(t('library.addContradiction'))}</button>
    </li>`).join('');

  const relatedCards = related.map((rt) => `
    <a class="related-chip" href="#/topic/${esc(rt.id)}">
      <span class="domain-dot" style="background:${esc(getDomain(rt.domainId)?.color || '#999')}"></span>
      ${esc(L(rt.title, lang))}
    </a>`).join('');

  const connRows = conns.map((c) => {
    const otherId = otherEnd(c, topic.id);
    const other = getTopic(otherId);
    return `
    <li class="conn-row">
      <div class="conn-top">
        <span class="pill ct-${esc(c.type)}">${esc(t('connType.' + c.type))}</span>
        <a href="#/topic/${esc(otherId)}">${esc(other ? L(other.title, lang) : otherId)}</a>
      </div>
      <strong>${esc(L(c.title, lang))}</strong>
      <p>${esc(L(c.explanation, lang))}</p>
      ${c.caution ? `<p class="caution">⚠ ${esc(t('common.cautionSimilarity'))}</p>` : ''}
    </li>`;
  }).join('');

  const eventRows = events.map((e) => `
    <li class="tl-mini"><span class="tl-year">${esc(ctx.fmtYear(e.year, lang))}</span><span>${esc(L(e.display, lang))}</span></li>`).join('');

  return `
  <div class="view view-dossier" data-topic="${esc(topic.id)}">
    <nav class="crumbs"><a href="#/explorer">← ${esc(t('explorer.heading'))}</a> <span>/</span> <a href="#/atlas/${esc(domain.id)}">${esc(L(domain.title, lang))}</a></nav>

    <header class="dossier-head card" style="--domain-color:${esc(domain.color)}">
      <div class="dossier-head-text">
        <span class="domain-dot big" style="background:${esc(domain.color)}"></span>
        <div>
          <p class="eyebrow">${esc(L(domain.title, lang))} · ${esc(L(topic.period, lang))}</p>
          <h1>${esc(L(topic.title, lang))}</h1>
          <p class="lede">${esc(L(topic.summary, lang))}</p>
        </div>
      </div>
      <div class="dossier-actions">
        <button class="btn ${bookmarked ? 'btn-gold' : 'btn-ghost'}" id="btn-bookmark">${bookmarked ? '★ ' + esc(t('library.bookmarked')) : '☆ ' + esc(t('library.bookmark'))}</button>
        <button class="btn btn-ghost" id="btn-md">${esc(t('library.exportMd'))}</button>
        <button class="btn btn-ghost" id="btn-print">${esc(t('library.exportPdf'))}</button>
      </div>
    </header>

    <section class="card panel">
      <h3>${esc(t('common.background'))}</h3>
      ${topic.background.map((p) => `<p class="prose">${esc(L(p, lang))}</p>`).join('')}
    </section>

    <section>
      <div class="section-head"><h2>${esc(t('common.concepts'))}</h2></div>
      <div class="concept-grid">${conceptCards}</div>
    </section>

    <section class="two-col">
      <div class="card panel">
        <h3>${esc(t('common.originalTexts'))}</h3>
        <ul class="ref-list">${originalRows}</ul>
      </div>
      <div class="card panel">
        <h3>${esc(t('common.claims'))}</h3>
        <div class="claim-list">${claimCards}</div>
        <p class="muted small">${esc(t('common.classificationNote'))}</p>
      </div>
    </section>

    <section class="card panel">
      <h3>${esc(t('common.references'))}</h3>
      <ul class="ref-list">${refRows}</ul>
    </section>

    <section class="two-col">
      <div class="card panel">
        <h3>${esc(t('common.interpretations'))}</h3>
        <ul class="interp-list">${interpretationRows || `<li class="muted">${esc(t('common.none'))}</li>`}</ul>
      </div>
      <div class="card panel">
        <h3>${esc(t('common.contradictions'))}</h3>
        <ul class="contra-list">${contradictionRows || `<li class="muted">${esc(t('common.none'))}</li>`}</ul>
      </div>
    </section>

    <section class="two-col">
      <div class="card panel">
        <h3>${esc(t('common.connections'))} (${conns.length})</h3>
        <ul class="conn-list">${connRows || `<li class="muted">${esc(t('common.none'))}</li>`}</ul>
      </div>
      <div class="card panel">
        <h3>${esc(t('nav.timeline'))}</h3>
        <ul class="tl-mini-list">${eventRows || `<li class="muted">${esc(t('common.none'))}</li>`}</ul>
        <h3 class="mt">${esc(t('common.openQuestions'))}</h3>
        <ul class="q-list">${topic.openQuestions.map((q) => `<li>${esc(L(q, lang))}</li>`).join('')}</ul>
      </div>
    </section>

    <section>
      <div class="section-head"><h2>${esc(t('common.relatedTopics'))}</h2></div>
      <div class="chip-row related-row">${relatedCards}</div>
    </section>

    <section class="card panel workspace-box">
      <h3>${esc(t('library.heading'))}</h3>
      <div class="ws-actions">
        <button class="btn btn-ghost" id="btn-note">${esc(t('library.addNote'))}</button>
        <button class="btn btn-ghost" id="btn-track">${esc(t('library.addContradiction'))}</button>
        <button class="btn btn-ghost" id="btn-xref">${esc(t('library.addCrossRef'))}</button>
      </div>
      <div id="ws-form" class="ws-form" hidden></div>
    </section>
  </div>`;
}

export function mount(mountEl, ctx, params) {
  const { t, lang, store, navigate } = ctx;
  const topic = getTopic(params.id);
  if (!topic) return;

  const log = () => { store.pushRecent(topic.id); };

  mountEl.querySelector('#btn-bookmark')?.addEventListener('click', (e) => {
    const on = store.toggleBookmark(topic.id);
    e.currentTarget.className = `btn ${on ? 'btn-gold' : 'btn-ghost'}`;
    e.currentTarget.textContent = on ? `★ ${t('library.bookmarked')}` : `☆ ${t('library.bookmark')}`;
    toast(on ? t('library.bookmarked') : t('common.clear'));
    log();
  });

  mountEl.querySelector('#btn-md')?.addEventListener('click', () => {
    const md = topicToMarkdown(topic, { lang });
    downloadFile(`ninurta-${safeFilename(topic.id)}.md`, md, 'text/markdown;charset=utf-8');
    store.log('export', `markdown ${topic.id}`, topic.id);
    toast(t('common.export'));
  });

  mountEl.querySelector('#btn-print')?.addEventListener('click', () => {
    // print via hidden print container handled by app shell
    const html = topicToPrintHtml(topic, { lang });
    ctx.printDoc(html, L(topic.title, lang));
    store.log('export', `pdf ${topic.id}`, topic.id);
  });

  for (const btn of mountEl.querySelectorAll('[data-save-ref]')) {
    btn.addEventListener('click', () => {
      const refId = btn.getAttribute('data-save-ref');
      const on = store.toggleSavedRef(refId, topic.id);
      btn.classList.toggle('is-on', on);
      btn.textContent = on ? '★' : '☆';
      toast(on ? t('library.saved') : t('library.unsave'));
      log();
    });
  }

  // workspace form (note / contradiction / cross-ref)
  const formHost = mountEl.querySelector('#ws-form');
  const openForm = (html, wire) => {
    formHost.hidden = false;
    formHost.innerHTML = html;
    wire(formHost);
  };

  mountEl.querySelector('#btn-note')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('common.title'))}<input id="nf-title" type="text" placeholder="${esc(t('workspace.noteTitlePlaceholder'))}"></label>
      <label>${esc(t('common.body'))}<textarea id="nf-body" rows="4" placeholder="${esc(t('workspace.noteBodyPlaceholder'))}"></textarea></label>
      <div class="ws-actions"><button class="btn btn-gold" id="nf-save">${esc(t('workspace.saveNote'))}</button>
      <button class="btn btn-ghost" id="nf-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        root.querySelector('#nf-cancel').onclick = () => { formHost.hidden = true; formHost.innerHTML = ''; };
        root.querySelector('#nf-save').onclick = () => {
          store.addNote({
            title: root.querySelector('#nf-title').value,
            body: root.querySelector('#nf-body').value,
            topicId: topic.id
          });
          formHost.hidden = true; formHost.innerHTML = '';
          toast(t('workspace.noteSaved'));
          log();
        };
      });
  });

  mountEl.querySelector('#btn-track')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('library.contradictionQuestion'))}<textarea id="cf-q" rows="2"></textarea></label>
      <div class="ws-actions"><button class="btn btn-gold" id="cf-save">${esc(t('common.save'))}</button>
      <button class="btn btn-ghost" id="cf-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        root.querySelector('#cf-cancel').onclick = () => { formHost.hidden = true; formHost.innerHTML = ''; };
        root.querySelector('#cf-save').onclick = () => {
          const q = root.querySelector('#cf-q').value.trim();
          if (q) store.addContradiction(q, topic.id);
          formHost.hidden = true; formHost.innerHTML = '';
          toast(t('common.save'));
          log();
        };
      });
  });

  mountEl.querySelector('#btn-xref')?.addEventListener('click', () => {
    openForm(`
      <label>${esc(t('library.addCrossRef'))}
        <select id="xf-other">${ctx.TOPIC_OPTIONS(topic.id)}</select>
      </label>
      <label>${esc(t('library.crossRefNote'))}<input id="xf-note" type="text"></label>
      <div class="ws-actions"><button class="btn btn-gold" id="xf-save">${esc(t('common.save'))}</button>
      <button class="btn btn-ghost" id="xf-cancel">${esc(t('common.cancel'))}</button></div>`,
      (root) => {
        root.querySelector('#xf-cancel').onclick = () => { formHost.hidden = true; formHost.innerHTML = ''; };
        root.querySelector('#xf-save').onclick = () => {
          store.addCrossRef(topic.id, root.querySelector('#xf-other').value, root.querySelector('#xf-note').value);
          formHost.hidden = true; formHost.innerHTML = '';
          toast(t('common.save'));
          log();
        };
      });
  });

  // contradiction rows inside dossier
  for (const btn of mountEl.querySelectorAll('.track-contradiction')) {
    btn.addEventListener('click', () => {
      store.addContradiction(btn.getAttribute('data-question') || topic.id, topic.id);
      btn.disabled = true;
      btn.textContent = '✓ ' + t('library.saved');
      toast(t('library.saved'));
      log();
    });
  }

  log();
}

export default { render, mount };
