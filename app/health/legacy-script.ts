// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  'use strict';
  
  const RENDER_URL = 'https://floodsight-starter.onrender.com';
  const API_BASE = (location.hostname === 'localhost' || location.protocol === 'file:')
    ? 'http://localhost:8000'
    : RENDER_URL;
  
  async function loadRiskCard() {
    const list = document.getElementById('risk-list');
    try {
      const data = await fetch(API_BASE + '/health/risk').then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
  
      const lgas = (data.lgas || []).slice(0, 5);
      if (!lgas.length) {
        list.innerHTML = `<div class="risk-row" style="color:var(--paper-on-dark-soft);font-size:0.85rem">No flood alerts in pilot LGAs today — all clear.</div>`;
        return;
      }
  
      list.innerHTML = lgas.map(lga => {
        const pct = Math.round((lga.outbreak_probability || 0) * 100);
        const fillColor = pct >= 75 ? 'var(--tier-critical)'
                        : pct >= 55 ? 'var(--tier-high)'
                        : pct >= 30 ? 'var(--tier-moderate)'
                        : 'var(--tier-low)';
        return `<div class="risk-row">
          <div class="name">${lga.lga_name}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%; background:${fillColor};"></div></div>
          <span class="pct">${pct}%</span>
          <span class="tier tier-${lga.risk_tier}">${lga.risk_tier}</span>
        </div>`;
      }).join('');
    } catch (e) {
      list.innerHTML = `<div class="risk-row" style="color:var(--paper-on-dark-soft);font-size:0.82rem">
        Risk scores update after the morning flood run (07:30 WAT).
        <a href="https://floodsight-starter.onrender.com/dashboard/health/" target="_blank" rel="noopener" style="color:var(--copper-lt)"> View dashboard &rarr;</a>
      </div>`;
    }
  }
  
  async function loadKPIs() {
    try {
      const data = await fetch(API_BASE + '/health/mel/summary').then(r => r.json());
      const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      set('kpi-alerts',  (data.total_alerts_sent || 0).toLocaleString());
      set('kpi-confirm', Math.round((data.chew_confirm_rate || 0) * 100) + '%');
      set('kpi-mel',     (data.mel_events_logged || 0).toLocaleString());
      set('kpi-nets',    (data.nets_distributed || 0).toLocaleString());
      set('kpi-rdt',     (data.rdt_kits_prepositioned || 0).toLocaleString());
    } catch (e) {
      // Silently fall back — em dashes stay
    }
  }
  
  loadRiskCard();
  loadKPIs();
  
  Object.assign(window, { loadRiskCard, loadKPIs });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
