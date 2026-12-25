'use client';

import { useEffect } from 'react';
import init from './legacy-script';

export default function OperatorBody() {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const start = () => {
      cleanup = init();
    };
    if ((window as any).Chart) {
      start();
    } else {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js';
      s.onload = start;
      s.onerror = start;
      document.head.appendChild(s);
    }
    return () => cleanup?.();
  }, []);
  return (
    <main className="op-root">
      <div id="gate"><div id="gate-card"><div className="logo">🌊</div>
      <h1>FloodSight Operator</h1>
      <p>Rankine Innovation Lab, restricted access</p>
      <input id="pwInput" aria-label="Operator password" type="password" placeholder="Enter operator password" />
      <button onClick={(event: any) => { const w = window as any; w.tryLogin(); }}>Sign in</button>
      <div id="gate-err" /></div></div>
      <div id="app"><header><div className="brand"><div><span>🌊 FloodSight Operator</span>{' '}
      <small>Subscriber &amp; Dispatch Analytics · Rankine Innovation Lab</small></div></div>
      <div style={{ display: "flex", alignItems: "center", gap: ".5rem" }}><div className="meta" id="refreshed">Loading…</div>
      <button id="logout" onClick={(event: any) => { const w = window as any; w.doLogout(); }}>Sign out</button></div></header>
      <div className="container"><div className="stat-row" id="kpiRow"><div className="loading">Loading stats…</div></div>
      <div className="grid-2"><div className="card"><h3>📍 Subscribers by LGA</h3>
      <div id="donutWrap"><canvas id="donutChart" />
      <div id="donutCenter"><div className="big" id="donutTotal">—</div>
      <div className="lbl">active</div></div></div>
      <div className="donut-legend" id="donutLegend" /></div>
      <div className="card"><h3>New subscribers over the last 7 dispatches</h3>
      <div id="sparkWrap"><canvas id="sparkChart" /></div>
      <div style={{ height: ".75rem" }} />
      <h3 style={{ marginTop: ".5rem" }}>Delivery rate by dispatch</h3>
      <div id="deliveryBars" style={{ marginTop: ".5rem" }} /></div></div>
      <div className="card"><h3>📋 Recent Dispatch History</h3>
      <div id="histTable"><div className="loading">Loading…</div></div></div>
      <div className="data-note" id="dataNote" /></div></div>
    </main>
  );
}
