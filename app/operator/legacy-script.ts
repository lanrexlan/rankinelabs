// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  const API      = 'https://floodsight-starter.onrender.com';
  const PW_KEY   = 'fs_op_auth';
  // Operator password — change this before deploying to production
  const VALID_PW = 'floodsight2026';
  
  const COLOURS = ['#1565C0','#2E7D32','#E65100','#6A1B9A','#00838F','#AD1457'];
  const LEVEL_ORDER = { Red: 0, Orange: 1, Yellow: 2, Green: 3 };
  
  // ── Auth ──────────────────────────────────────────────────────────────
  function tryLogin() {
    const pw = document.getElementById('pwInput').value.trim();
    if (pw === VALID_PW) {
      sessionStorage.setItem(PW_KEY, '1');
      showDash();
    } else {
      document.getElementById('gate-err').textContent = 'Incorrect password.';
    }
  }
  document.getElementById('pwInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') tryLogin();
  });
  function doLogout() {
    sessionStorage.removeItem(PW_KEY);
    location.reload();
  }
  function showDash() {
    document.getElementById('gate').style.display = 'none';
    document.getElementById('app').style.display  = 'block';
    loadAll();
  }
  if (sessionStorage.getItem(PW_KEY) === '1') showDash();
  
  // ── Data loading ─────────────────────────────────────────────────────
  async function loadAll() {
    const [stats, history] = await Promise.all([
      fetch(`${API}/subscribers/stats`).then(r => r.json()).catch(() => null),
      fetch(`${API}/alerts/history?limit=10`).then(r => r.json()).catch(() => null),
    ]);
  
    const now = new Date().toLocaleString('en-NG', {
      dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Lagos'
    });
    document.getElementById('refreshed').textContent = `Last updated: ${now} (WAT)`;
  
    if (stats)   renderStats(stats);
    if (history) renderHistory(history);
  
    // data-source note
    const src = (stats?.data_source === 'synthetic_demo' || history?.data_source === 'synthetic_demo')
      ? '⚠ Demo mode — displaying synthetic data (Supabase not connected)'
      : '✓ Live data from Supabase';
    const noteEl = document.getElementById('dataNote');
    noteEl.textContent = src;
    if (src.startsWith('⚠')) noteEl.classList.add('demo');
  }
  
  // ── KPI cards ────────────────────────────────────────────────────────
  function renderStats(stats) {
    const dispatches = window._lastHistory;
    const totalDisp  = dispatches ? dispatches.total_dispatches : '—';
    const avgDel     = dispatches
      ? (dispatches.dispatches.reduce((a,d) => a + d.delivery_rate, 0) /
         Math.max(dispatches.dispatches.length, 1) * 100).toFixed(1)
      : '—';
  
    document.getElementById('kpiRow').innerHTML = `
      <div class="stat-card">
        <label>Active Subscribers</label>
        <div class="val">${stats.active.toLocaleString()}</div>
        <div class="sub">${stats.total.toLocaleString()} total registered</div>
      </div>
      <div class="stat-card green">
        <label>Consent Rate</label>
        <div class="val">${(stats.consent_rate * 100).toFixed(1)}%</div>
        <div class="sub">NDPR-compliant sign-ups</div>
      </div>
      <div class="stat-card orange">
        <label>LGAs Covered</label>
        <div class="val">${stats.by_area.length}</div>
        <div class="sub">${stats.by_area.map(a => a.area).join(', ')}</div>
      </div>
      <div class="stat-card red">
        <label>Avg Delivery Rate</label>
        <div class="val">${avgDel}%</div>
        <div class="sub">via Africa's Talking SMS</div>
      </div>
    `;
  
    renderDonut(stats);
  }
  
  // ── Donut chart ───────────────────────────────────────────────────────
  let donutInst = null;
  function renderDonut(stats) {
    document.getElementById('donutTotal').textContent = stats.active.toLocaleString();
    const labels = stats.by_area.map(a => a.area);
    const data   = stats.by_area.map(a => a.count);
    const colours = COLOURS.slice(0, data.length);
  
    if (donutInst) donutInst.destroy();
    donutInst = new Chart(document.getElementById('donutChart'), {
      type: 'doughnut',
      data: { labels, datasets: [{ data, backgroundColor: colours, borderWidth: 2, borderColor: '#fff' }] },
      options: {
        cutout: '68%',
        plugins: { legend: { display: false }, tooltip: {
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} subscribers` }
        }},
        animation: { duration: 600 },
      }
    });
  
    const legend = document.getElementById('donutLegend');
    legend.innerHTML = labels.map((l, i) =>
      `<span><i style="background:${colours[i]}"></i>${l} (${data[i]})</span>`
    ).join('');
  }
  
  // ── History ───────────────────────────────────────────────────────────
  let sparkInst = null;
  function renderHistory(history) {
    window._lastHistory = history;
    const rows = history.dispatches;
  
    // ── History table
    const tbody = rows.map(r => `
      <tr>
        <td>${r.event_date}</td>
        <td><span class="badge ${r.alert_level}">${r.alert_level}</span></td>
        <td>${r.recipients.toLocaleString()}</td>
        <td>${r.delivered.toLocaleString()}</td>
        <td>
          <div class="delivery-bar">
            <div class="bar-bg"><div class="bar-fill" style="width:${(r.delivery_rate*100).toFixed(0)}%"></div></div>
            ${(r.delivery_rate*100).toFixed(0)}%
          </div>
        </td>
      </tr>
    `).join('');
  
    document.getElementById('histTable').innerHTML = rows.length ? `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Level</th>
            <th>Recipients</th>
            <th>Delivered</th>
            <th>Delivery Rate</th>
          </tr>
        </thead>
        <tbody>${tbody}</tbody>
      </table>
    ` : '<div class="loading">No dispatches recorded yet.</div>';
  
    // ── Sparkline (recipient growth across dispatches)
    const sorted   = [...rows].sort((a, b) => a.event_date.localeCompare(b.event_date));
    const sparkLbl = sorted.map(r => r.event_date.slice(5));   // MM-DD
    const sparkDat = sorted.map(r => r.recipients);
    const levelCol = sorted.map(r => ({
      Red: '#B71C1C', Orange: '#E65100', Yellow: '#F9A825', Green: '#2E7D32'
    }[r.alert_level] || '#1565C0'));
  
    if (sparkInst) sparkInst.destroy();
    sparkInst = new Chart(document.getElementById('sparkChart'), {
      type: 'bar',
      data: {
        labels: sparkLbl,
        datasets: [{
          label: 'Recipients',
          data: sparkDat,
          backgroundColor: levelCol,
          borderRadius: 4,
        }]
      },
      options: {
        plugins: { legend: { display: false }, tooltip: {
          callbacks: { title: ctx => sorted[ctx[0].dataIndex].event_date,
                       label:  ctx => ` ${ctx.parsed.y} recipients` }
        }},
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 10 } } },
          y: { beginAtZero: true, ticks: { font: { size: 10 } } }
        },
        animation: { duration: 500 },
      }
    });
  
    // ── Delivery mini-bars (per dispatch, compact)
    const barsHtml = sorted.slice(-5).map(r => `
      <div style="display:flex;align-items:center;gap:.5rem;margin-bottom:.3rem;font-size:.78rem">
        <span style="width:42px;color:var(--grey)">${r.event_date.slice(5)}</span>
        <div class="bar-bg" style="flex:1">
          <div class="bar-fill" style="width:${(r.delivery_rate*100).toFixed(0)}%;background:${
            r.delivery_rate >= 0.9 ? 'var(--green)' : r.delivery_rate >= 0.8 ? 'var(--yellow)' : 'var(--red)'
          }"></div>
        </div>
        <span style="width:34px;text-align:right">${(r.delivery_rate*100).toFixed(0)}%</span>
      </div>
    `).join('');
    document.getElementById('deliveryBars').innerHTML = barsHtml ||
      '<span style="font-size:.8rem;color:var(--grey)">No dispatch data yet</span>';
  
    // Now that history is available, refresh KPI delivery avg
    const statsEl = document.getElementById('kpiRow').querySelector('.stat-card.red .val');
    if (statsEl) {
      const avg = rows.reduce((a, d) => a + d.delivery_rate, 0) / Math.max(rows.length, 1);
      statsEl.textContent = (avg * 100).toFixed(1) + '%';
    }
  }
  
  Object.assign(window, { tryLogin, doLogout, showDash, loadAll, renderStats, renderDonut, renderHistory });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
