/** Settings view — language, backup, data health, stats, about */

import { validateDataset, DOMAINS, TOPICS, CONNECTIONS, TIMELINE } from '../data/index.js';
import { esc, barChart, evidenceDistribution, tierDistribution } from '../ui.js';
import { parseBackup, backupToJson, downloadFile } from '../export.js';

export function render(ctx) {
  const { t, lang, store } = ctx;
  const stats = validateDataset();
  const ev = evidenceDistribution(TOPICS);
  const tiers = tierDistribution(TOPICS);
  const bytes = store.usageBytes();
  const kb = (bytes / 1024).toFixed(1);

  const health = stats.ok
    ? `<p class="health-ok">✓ ${esc(t('settings.healthOk'))}</p>`
    : `<p class="health-bad">✗ ${esc(t('settings.healthFail'))}</p><ul class="error-list">${stats.errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`;

  return `
  <div class="view view-settings">
    <div class="section-head">
      <h1>${esc(t('settings.heading'))}</h1>
    </div>

    <div class="two-col">
      <section class="card panel">
        <h3>${esc(t('settings.appearance'))}</h3>
        <p class="muted">${esc(t('settings.interfaceLanguage'))}</p>
        <div class="lang-switch">
          <button class="btn ${lang === 'ar' ? 'btn-gold' : 'btn-ghost'}" data-lang="ar">${esc(t('settings.arabicPrimary'))}</button>
          <button class="btn ${lang === 'en' ? 'btn-gold' : 'btn-ghost'}" data-lang="en">${esc(t('settings.englishSecondary'))}</button>
        </div>
        <p class="muted small">${esc(t('common.language'))}: ${lang === 'ar' ? 'AR · RTL' : 'EN · LTR'}</p>
      </section>

      <section class="card panel">
        <h3>${esc(t('settings.data'))}</h3>
        <div class="ws-actions">
          <button class="btn btn-gold" id="set-export">${esc(t('settings.exportAll'))}</button>
          <label class="btn btn-ghost file-btn">${esc(t('settings.importAll'))}
            <input type="file" id="set-import" accept="application/json,.json" hidden>
          </label>
          <button class="btn btn-danger" id="set-reset">${esc(t('settings.reset'))}</button>
        </div>
        <p class="muted small">${esc(t('settings.importHint'))}</p>
        <p class="muted small">${esc(t('settings.storage'))}: ${kb} KB</p>
      </section>
    </div>

    <section class="card panel">
      <h3>${esc(t('settings.dataHealth'))}</h3>
      ${health}
      <h3 class="mt">${esc(t('settings.stats'))}</h3>
      <div class="stat-grid compact">
        <div class="stat"><span class="stat-num">${DOMAINS.length}</span><span class="stat-label">${esc(t('common.domains'))}</span></div>
        <div class="stat"><span class="stat-num">${TOPICS.length}</span><span class="stat-label">${esc(t('common.topics'))}</span></div>
        <div class="stat"><span class="stat-num">${CONNECTIONS.length}</span><span class="stat-label">${esc(t('common.connections'))}</span></div>
        <div class="stat"><span class="stat-num">${TIMELINE.length}</span><span class="stat-label">${esc(t('common.events'))}</span></div>
        <div class="stat"><span class="stat-num">${stats.stats.references}</span><span class="stat-label">${esc(t('common.references'))}</span></div>
        <div class="stat"><span class="stat-num">${stats.stats.claims}</span><span class="stat-label">${esc(t('common.claims'))}</span></div>
      </div>
      <div class="two-col mt">
        <div>
          <h4>${esc(t('dashboard.evidenceSpread'))}</h4>
          ${barChart(ev, (i) => `var(--ev-${i.cls.toLowerCase()})`, (i) => esc(t('evidence.' + i.cls)))}
        </div>
        <div>
          <h4>${esc(t('dashboard.tierSpread'))}</h4>
          ${barChart(tiers, (i) => `var(--tier-${i.tier.toLowerCase()})`, (i) => esc(t('tier.' + i.tier).split('—')[0].trim()))}
        </div>
      </div>
    </section>

    <section class="card panel">
      <h3>${esc(t('settings.about'))}</h3>
      <p class="prose">${esc(t('settings.aboutBody'))}</p>
      <p class="muted small">NINURTA Knowledge Atlas v1.0 · MIT · static web application · no external services.</p>
    </section>
  </div>`;
}

export function mount(mountEl, ctx) {
  const { t, store, navigate, toast, setLang } = ctx;

  for (const btn of mountEl.querySelectorAll('[data-lang]')) {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.lang);
      store.log('langChange', btn.dataset.lang, null);
      navigate('/settings');
    });
  }

  mountEl.querySelector('#set-export')?.addEventListener('click', () => {
    downloadFile('ninurta-backup.json', backupToJson(store.exportBackup()), 'application/json;charset=utf-8');
    store.log('export', 'full backup', null);
    toast(t('common.export'));
  });

  mountEl.querySelector('#set-import')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = parseBackup(String(reader.result || ''));
      if (!res.ok) { toast(t('settings.importInvalid'), 'bad'); return; }
      if (!window.confirm(t('settings.importConfirm'))) return;
      const applied = store.importBackup(res.payload);
      if (applied.ok) { toast(t('settings.importDone')); navigate('/settings'); }
      else toast(t('settings.importInvalid'), 'bad');
    };
    reader.readAsText(file);
  });

  mountEl.querySelector('#set-reset')?.addEventListener('click', () => {
    if (!window.confirm(t('settings.resetConfirm'))) return;
    store.reset();
    toast(t('settings.resetDone'));
    navigate('/settings');
  });
}

export default { render, mount };
