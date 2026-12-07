// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  const API = 'https://floodsight-starter.onrender.com';
  
  // ── Rainfall plain-English labels ──────────────────────────────────
  function describeRain(mm, period) {
    const isObs = period === 'obs';
    const isDay = period === 24;
    if (mm < 5)   return isObs ? 'Dry — no significant rainfall recorded'
                               : isDay ? 'Barely any rain — a few drops at most'
                               : 'Dry conditions overall';
    if (mm < 20)  return isObs ? 'Light rain fell — ground still mostly dry'
                               : isDay ? 'Light shower — brief but noticeable'
                               : 'Light rainfall across the period';
    if (mm < 40)  return isObs ? 'Steady rain — ground is damp'
                               : isDay ? 'Steady rain — umbrella weather'
                               : 'Moderate cumulative rainfall';
    if (mm < 80)  return isObs ? 'Heavy rain fell — drainage already stressed'
                               : isDay ? 'Heavy downpour — drainage will struggle'
                               : 'Significant rainfall — watch low areas';
    if (mm < 150) return isObs ? 'Very heavy rain fell — soil likely saturated'
                               : isDay ? 'Very heavy rain — flooding likely'
                               : 'High cumulative rain — flooding risk elevated';
    return isObs ? 'Extreme rain fell — flooding may already be underway'
                 : isDay ? 'Extreme rainfall — severe flooding possible'
                 : 'Extreme 3-day total — major flood risk';
  }
  
  function rainyLabel(mm) {
    if (mm < 5)   return `${mm} mm`;
    if (mm < 20)  return `${mm} mm`;
    if (mm < 40)  return `${mm} mm`;
    if (mm < 80)  return `${mm} mm`;
    if (mm < 150) return `${mm} mm`;
    return `${mm} mm`;
  }
  
  // ── Alert level language ──────────────────────────────────────────
  const STATIC_WATCH_AREAS = 'Alimosho, Kosofe, Mushin and Oshodi-Isolo';
  const STATIC_WARN_AREAS  = 'Kosofe, Alimosho, Eti-Osa and Lagos Island';
  
  function alertCopy(level, counts, lgaAlerts) {
    function topLgas(n, fallback) {
      const names = Object.keys(lgaAlerts || {}).slice(0, n);
      if (!names.length) return fallback;
      if (names.length === 1) return names[0];
      return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
    }
  
    if (level === 'Warning') {
      const lgas = topLgas(3, STATIC_WARN_AREAS);
      return {
        dotClass: 'warn', labelClass: 'warn',
        label: 'Flood Warning',
        headline: 'Flooding is expected in parts of Lagos',
        summary: `Active flood warning in effect. Most affected areas: ${lgas}. Avoid low-lying roads. If you are in a red area on the map, move to higher ground now.`,
        barClass: 'warn',
        barText: 'FLOOD WARNING ACTIVE — Check the map for affected areas in Lagos'
      };
    }
    if (level === 'Watch') {
      const lgas = topLgas(3, STATIC_WATCH_AREAS);
      return {
        dotClass: 'watch', labelClass: 'watch',
        label: 'Flood Watch',
        headline: 'Flooding is possible in some parts of Lagos',
        summary: `Areas most at risk: ${lgas}. Conditions may worsen. Avoid parking in low-lying streets and keep valuables off ground floors in at-risk areas.`,
        barClass: 'watch',
        barText: 'FLOOD WATCH — Some Lagos areas are at elevated risk. Stay alert.'
      };
    }
    return {
      dotClass: 'safe', labelClass: 'safe',
      label: 'All Clear',
      headline: 'Lagos looks safe from flooding today',
      summary: 'Current rainfall is below the threshold for flood alerts across all 15 monitored LGAs. Conditions are calm — check back after any heavy rain.',
      barClass: '', barText: ''
    };
  }
  
  function renderStatus(data) {
    const fc        = data.forecast;
    const level     = data.highest_alert;
    const counts    = data.alert_counts;
    const lgaAlerts = data.lga_alerts || {};
    const copy      = alertCopy(level, counts, lgaAlerts);
  
    const obs24  = Math.round(fc.observed_24h_mm ?? 0);
    const fc24   = Math.round(fc.forecast_24h_mm ?? fc.rain_24h_mm ?? 0);
    const fc48   = Math.round(fc.forecast_48h_mm ?? fc24 * 2);
    const r72    = Math.round(fc.rain_72h_mm ?? 0);
    const isDual = fc.data_mode === 'observed+forecast';
  
    const bar = document.getElementById('alert-bar');
    if (copy.barClass) {
      bar.textContent = copy.barText;
      bar.className   = `alert-top-bar mono ${copy.barClass}`;
    }
  
    document.getElementById('level-dot').className     = `level-dot ${copy.dotClass}`;
    document.getElementById('level-label').className   = `mono level-label ${copy.labelClass}`;
    document.getElementById('level-label').textContent = copy.label;
  
    document.getElementById('status-headline').textContent = copy.headline;
    document.getElementById('status-summary').textContent  = copy.summary;
  
    document.getElementById('rain-obs-val').textContent   = rainyLabel(obs24);
    document.getElementById('rain-obs-plain').textContent = describeRain(obs24, 'obs');
    document.getElementById('rain-fc-val').textContent    = rainyLabel(fc24);
    document.getElementById('rain-fc-plain').textContent  = describeRain(fc24, 24);
  
    const note72 = document.getElementById('rain-72-note');
    if (note72 && isDual) {
      note72.innerHTML =
        `72h risk window: <strong>${obs24} mm</strong> observed ` +
        `+ <strong>${fc48} mm</strong> forecast = <strong>${r72} mm</strong> combined`;
    } else if (note72) {
      note72.innerHTML = `72h forecast total: <strong>${r72} mm</strong>`;
    }
  
    const fetched = new Date(fc.fetched_at);
    const timeStr = fetched.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' });
    document.getElementById('status-updated').textContent =
      isDual ? `Dual-stream · observed + forecast · ${timeStr} Lagos time`
             : `Last updated ${timeStr} Lagos time`;
  
    document.getElementById('status-loading').style.display = 'none';
    document.getElementById('status-content').style.display = 'block';
  }
  
  function renderError() {
    document.getElementById('status-loading').innerHTML =
      'Could not load live conditions. The server may be starting up — please refresh in 30 seconds.';
  }
  
  function levelBadge(level) {
    if (level === 'Warning')  return '<span class="status-tag warn">Warning</span>';
    if (level === 'Watch')    return '<span class="status-tag watch">Watch</span>';
    if (level === 'No Alert') return '<span class="status-tag safe">All Clear</span>';
    return '<span class="status-tag na">—</span>';
  }
  
  function renderTrackRecord(data) {
    const events  = data.events;
    const summary = data.summary;
  
    const totalEvents   = summary.total_events  ?? 0;
    const correct       = summary.correct       ?? 0;
    const meaningfulAcc = summary.meaningful_accuracy_pct;
    const meaningfulN   = summary.meaningful_rain_events ?? 0;
    const era5Misses    = summary.era5_misses ?? 0;
    const damEvents     = summary.dam_release_events ?? 0;
  
    if (meaningfulAcc != null && meaningfulN > 0) {
      document.getElementById('accuracy-num').textContent = meaningfulAcc + '%';
      document.getElementById('accuracy-label').textContent = 'Accuracy on rainfall events';
    } else {
      document.getElementById('accuracy-num').textContent = correct + ' / ' + totalEvents;
      document.getElementById('accuracy-label').textContent = 'Events correctly flagged';
    }
  
    document.getElementById('accuracy-desc').innerHTML =
      `<strong>Where satellite data captured meaningful rainfall (&ge;10 mm), FloodSight correctly ` +
      `flagged ${meaningfulAcc}% of events</strong> (${correct}/${totalEvents} overall). ` +
      (era5Misses > 0
        ? `The ${era5Misses} overall miss${era5Misses > 1 ? 'es are' : ' is'} explained by ERA5 ` +
          `underestimating localised Lagos convective storms — a known limitation of global reanalysis ` +
          `data at ~30 km resolution. Upgrading to IMERG or NIMET gauge data would close this gap. `
        : '') +
      (damEvents > 0
        ? `${damEvents} event${damEvents > 1 ? 's are' : ' is'} dam-release flooding, undetectable by any rainfall-threshold system. `
        : '');
    document.getElementById('accuracy-hero').style.display = 'flex';
  
    const tbody = document.getElementById('track-tbody');
    tbody.innerHTML = events.map(r => {
      const warnPct = r.warning_pct;
      return `<tr>
        <td>
          <div class="event-name">${r.name}</div>
          <div class="event-areas">${r.areas}</div>
        </td>
        <td>${r.rain_24h_mm} mm<br><span style="color:var(--ink-soft);font-size:0.76rem">${r.rain_24h_label}</span></td>
        <td>${r.rain_72h_mm} mm<br><span style="color:var(--ink-soft);font-size:0.76rem">${r.rain_72h_label}</span></td>
        <td>${levelBadge(r.reported_severity)}</td>
        <td>${levelBadge(r.predicted_alert)}</td>
        <td>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(warnPct,100)}%"></div></div>
          <span class="bar-pct">${warnPct}% of grid</span>
        </td>
        <td>${r.correct ? 'Yes' : 'No'}</td>
      </tr>`;
    }).join('');
  
    document.getElementById('track-loading').style.display   = 'none';
    document.getElementById('track-table-wrap').hidden        = false;
    document.getElementById('track-note').hidden              = false;
  }
  
  function renderTrackError() {
    document.getElementById('track-loading').textContent =
      'Validation data temporarily unavailable. The server may still be loading — please refresh in 60 seconds.';
  }
  
  // ── Auto-refreshing live data ──────────────────────────────────────
  const LIVE_REFRESH_MS = 30 * 60 * 1000;
  let _liveNextRefreshAt  = null;
  let _liveCountdownTimer = null;
  
  function loadLiveConditions() {
    fetch(`${API}/forecast/summary`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        renderStatus(data);
        startLiveCountdown(data.forecast?.fetched_at);
      })
      .catch(renderError);
  }
  
  function startLiveCountdown(fetchedAt) {
    const badge  = document.getElementById('live-badge');
    const nextEl = document.getElementById('status-next-refresh');
    _liveNextRefreshAt = Date.now() + LIVE_REFRESH_MS;
    const updatedStr = fetchedAt
      ? new Date(fetchedAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' })
      : new Date().toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' });
    clearInterval(_liveCountdownTimer);
    _liveCountdownTimer = __setInterval(() => {
      const remaining = Math.max(0, _liveNextRefreshAt - Date.now());
      const m = Math.floor(remaining / 60000);
      const s = Math.floor((remaining % 60000) / 1000);
      const tick = remaining > 0
        ? `${m}:${String(s).padStart(2, '0')}`
        : null;
      if (badge) {
        badge.textContent = tick
          ? `Live · Updated ${updatedStr} · Next in ${tick}`
          : 'Refreshing…';
      }
      if (nextEl) {
        nextEl.textContent = tick
          ? `Auto-refreshes in ${tick}`
          : 'Refreshing…';
      }
    }, 1000);
  }
  
  fetch(`${API}/validate/events`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(renderTrackRecord)
    .catch(renderTrackError);
  
  loadLiveConditions();
  __setInterval(loadLiveConditions, LIVE_REFRESH_MS);
  
  // ═══════════════════════════════════════════════════════════════════
  // Subscription form
  // ═══════════════════════════════════════════════════════════════════
  let _subLat = null, _subLon = null, _subGeoTimer = null;
  
  const RISK_COLORS_SUB = {
    'Very High': '#f87171',
    'High':      '#fb923c',
    'Moderate':  '#fbbf24',
    'Low':       '#34d399',
  };
  
  function subCheckReady() {
    const phone   = document.getElementById('sub-phone').value.trim();
    const consent = document.getElementById('sub-consent').checked;
    const ready   = phone.length >= 7 && _subLat !== null && consent;
    document.getElementById('sub-submit').disabled = !ready;
  }
  
  function subSetLocation(lat, lon, areaLabel) {
    _subLat = lat;
    _subLon = lon;
    document.getElementById('sub-area').value = areaLabel;
    subCheckReady();
    fetch(`${API}/risk/point?lat=${lat}&lon=${lon}`)
      .then(r => r.json())
      .then(d => {
        const rc    = d.risk_class || 'Unknown';
        const color = RISK_COLORS_SUB[rc] || '#aaa';
        document.getElementById('sub-risk-preview').innerHTML =
          `Baseline flood risk for this location: <strong style="color:${color}">${rc}</strong>`;
        subCheckReady();
      })
      .catch(() => {
        document.getElementById('sub-risk-preview').textContent = '';
      });
  }
  
  function subGeocode(query) {
    _subLat = null; _subLon = null;
    document.getElementById('sub-risk-preview').textContent = '';
    subCheckReady();
    clearTimeout(_subGeoTimer);
    if (query.trim().length < 3) return;
    _subGeoTimer = setTimeout(() => {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query + ', Lagos, Nigeria')}&format=json&limit=1&accept-language=en`;
      fetch(url, { headers: { 'User-Agent': 'FloodSight-Subscribe/1.0' } })
        .then(r => r.json())
        .then(results => {
          if (results && results.length > 0) {
            const { lat, lon, display_name } = results[0];
            subSetLocation(parseFloat(lat), parseFloat(lon), display_name.split(',').slice(0,2).join(', '));
          }
        })
        .catch(() => {});
    }, 600);
  }
  
  function subUseMyLocation() {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    const btn = document.querySelector('.btn-locate');
    btn.textContent = 'Locating…';
    btn.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        btn.textContent = 'Locate me';
        btn.disabled = false;
        const lat = pos.coords.latitude, lon = pos.coords.longitude;
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=14&accept-language=en`, {
          headers: { 'User-Agent': 'FloodSight-Subscribe/1.0' }
        })
          .then(r => r.json())
          .then(d => {
            const a = d.address || {};
            const label = a.neighbourhood || a.suburb || a.city_district || a.town || d.display_name.split(',')[0];
            subSetLocation(lat, lon, label);
          })
          .catch(() => subSetLocation(lat, lon, `${lat.toFixed(4)}°N, ${lon.toFixed(4)}°E`));
      },
      (err) => {
        btn.textContent = 'Locate me';
        btn.disabled = false;
        alert('Could not get your location. Please type your area instead.');
      },
      { timeout: 10000 }
    );
  }
  
  async function submitSubscription() {
    const phone    = document.getElementById('sub-phone').value.trim();
    const name     = document.getElementById('sub-name').value.trim();
    const areaName = document.getElementById('sub-area').value.trim();
    const statusEl = document.getElementById('sub-status');
    const submitBtn= document.getElementById('sub-submit');
  
    if (!phone || _subLat === null) return;
  
    submitBtn.disabled = true;
    submitBtn.textContent = 'Subscribing…';
    statusEl.className = 'form-status';
    statusEl.style.display = 'none';
  
    try {
      const res = await fetch(`${API}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone, name: name || null,
          lat: _subLat, lon: _subLon,
          area_name: areaName || null,
          consent: true,
        }),
      });
      const data = await res.json();
  
      if (!res.ok) {
        throw new Error(data.detail || `Error ${res.status}`);
      }
  
      const rc    = data.risk_class || '';
      const area  = data.area_name  || areaName || 'your area';
      const color = RISK_COLORS_SUB[rc] || '#4fc3f7';
      statusEl.innerHTML =
        `Subscribed! Your area (<strong>${area}</strong>) has ` +
        `<strong style="color:${color}">${rc || 'unknown'}</strong> baseline flood risk. ` +
        `You'll receive an SMS when a Watch or Warning is issued for your location.`;
      statusEl.className = 'form-status success';
  
      document.getElementById('sub-phone').value   = '';
      document.getElementById('sub-name').value    = '';
      document.getElementById('sub-area').value    = '';
      document.getElementById('sub-consent').checked = false;
      document.getElementById('sub-risk-preview').textContent = '';
      _subLat = null; _subLon = null;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Subscribe to Flood Alerts';
  
    } catch (err) {
      statusEl.textContent = `${err.message || 'Could not subscribe. Please try again.'}`;
      statusEl.className = 'form-status error';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Subscribe to Flood Alerts';
    }
  }
  
  Object.assign(window, { describeRain, rainyLabel, alertCopy, renderStatus, renderError, levelBadge, renderTrackRecord, renderTrackError, loadLiveConditions, startLiveCountdown, subCheckReady, subSetLocation, subGeocode, subUseMyLocation, submitSubscription });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
