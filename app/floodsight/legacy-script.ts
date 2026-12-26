// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  const API = 'https://floodsight-starter.onrender.com';
  
  // The API sleeps when idle, so the first request can fail or be slow while it wakes.
  async function fetchJson(path, tries = 4) {
    for (let i = 0; ; i++) {
      try {
        const r = await fetch(`${API}${path}`, { signal: AbortSignal.timeout(60000) });
        if (!r.ok) throw new Error(String(r.status));
        return await r.json();
      } catch (err) {
        if (i + 1 >= tries) throw err;
        await new Promise((done) => setTimeout(done, 5000));
      }
    }
  }
  
  // ── Live map ───────────────────────────────────────────────────────
  // While the map server wakes, its host answers page requests with its own
  // loading screen. Wait for a real JSON answer before opening the map.
  const MAP_URL = `${API}/dashboard/?v=2`;
  const MAP_WAIT_MS = 3 * 60 * 1000;
  let _mapStopped = false;
  
  async function openMap() {
    const frame  = document.getElementById('map-frame');
    const iframe = document.getElementById('map-iframe');
    const title  = document.getElementById('map-wait-title');
    const text   = document.getElementById('map-wait-text');
    const retry  = document.getElementById('map-wait-retry');
    if (!frame || !iframe) return;
  
    const say = (heading, body) => { title.textContent = heading; text.textContent = body; };
    frame.classList.remove('is-stopped');
    retry.hidden = true;
    say('Loading the map', 'One moment.');
    const slow = setTimeout(() => say('The map is waking up',
      'It rests when nobody is using it. This can take up to a minute, and the map will open here by itself.'), 2500);
    const slower = setTimeout(() => say('Still waking up',
      'This is taking longer than usual. The map will open here as soon as it is ready.'), 75000);
  
    const deadline = Date.now() + MAP_WAIT_MS;
    let awake = false;
    while (!awake && !_mapStopped && Date.now() < deadline) {
      try {
        const r = await fetch(`${API}/product-status`, { cache: 'no-store', signal: AbortSignal.timeout(60000) });
        if (r.ok) { await r.json(); awake = true; }
      } catch { /* still asleep */ }
      if (!awake) await new Promise((done) => setTimeout(done, 4000));
    }
    clearTimeout(slow);
    clearTimeout(slower);
    if (_mapStopped) return;
  
    if (!awake) {
      frame.classList.add('is-stopped');
      say('The map is not available right now',
        'This does not mean it is safe. Check NiMet or LASEMA for official warnings.');
      retry.hidden = false;
      return;
    }
    iframe.addEventListener('load', () => frame.classList.remove('is-waiting'), { once: true });
    iframe.src = MAP_URL;
  }
  
  document.getElementById('map-wait-retry').addEventListener('click', openMap);
  openMap();
  
  // ── Rainfall plain-English labels ──────────────────────────────────
  function describeRain(mm, period) {
    const isObs = period === 'obs';
    const isDay = period === 24;
    if (mm < 5)   return isObs ? 'Dry. No significant rainfall recorded'
                               : isDay ? 'Barely any rain, a few drops at most'
                               : 'Dry conditions overall';
    if (mm < 20)  return isObs ? 'Light rain fell. Ground still mostly dry'
                               : isDay ? 'A brief but noticeable light shower'
                               : 'Light rainfall across the period';
    if (mm < 40)  return isObs ? 'Steady rain fell. Ground is damp'
                               : isDay ? 'Steady rain. Take an umbrella'
                               : 'Moderate cumulative rainfall';
    if (mm < 80)  return isObs ? 'Heavy rain fell. Drainage already stressed'
                               : isDay ? 'Heavy downpour. Drainage will struggle'
                               : 'Significant rainfall. Watch low areas';
    if (mm < 150) return isObs ? 'Very heavy rain fell. Soil likely saturated'
                               : isDay ? 'Very heavy rain. Flooding likely'
                               : 'High cumulative rain. Flooding risk elevated';
    return isObs ? 'Extreme rain fell. Flooding may already be underway'
                 : isDay ? 'Extreme rainfall. Severe flooding possible'
                 : 'Extreme 3-day total. Major flood risk';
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
        summary: `Active flood warning in effect. Most affected areas: ${lgas}. Avoid low-lying roads. If your area is bright red on the map, move to higher ground now.`,
        barClass: 'warn',
        barText: 'FLOOD WARNING ACTIVE: check the map for affected areas in Lagos'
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
        barText: 'FLOOD WATCH: some Lagos areas are at elevated risk. Stay alert.'
      };
    }
    return {
      dotClass: 'safe', labelClass: 'safe',
      label: 'All Clear',
      headline: 'No flood alert for Lagos today',
      summary: 'Current rainfall is below the threshold for flood alerts across all 20 monitored LGAs. This is not a guarantee that no flooding will happen, so check back after heavy rain.',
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
      'Live conditions are unavailable right now. This does not mean it is safe. Check NiMet or LASEMA for official warnings.';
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
  
    const total    = summary.total_events ?? events.length;
    const exact    = summary.correct ?? 0;
    const flagged  = events.filter((e) => e.detected).length;
  
    document.getElementById('accuracy-num').textContent = `${flagged} of ${total}`;
    document.getElementById('accuracy-label').textContent = 'Past floods flagged';
    document.getElementById('accuracy-desc').innerHTML =
      `<strong>FloodSight would have issued a Watch or Warning for ${flagged} of ${total} documented floods.</strong> ` +
      `It matched the documented severity exactly in ${exact}, and mostly rated floods as less severe than they were. ` +
      `The ${total - flagged} it missed had little rain in the satellite record, which is too coarse for small local storms ` +
      `and does not capture tidal or river flooding. False alarms on dry days have not been measured yet.`;
    document.getElementById('accuracy-hero').style.display = 'flex';
  
    const tbody = document.getElementById('track-tbody');
    tbody.innerHTML = events.map(r => {
      const area = Math.round((r.warning_pct ?? 0) + (r.watch_pct ?? 0));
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
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(area,100)}%"></div></div>
          <span class="bar-pct">${area}% of grid</span>
        </td>
        <td>${r.detected ? 'Yes' : 'No'}</td>
        <td>${r.correct ? 'Yes' : 'No'}</td>
      </tr>`;
    }).join('');
  
    document.getElementById('track-loading').style.display   = 'none';
    document.getElementById('track-table-wrap').hidden        = false;
    document.getElementById('track-note').hidden              = false;
  }
  
  function renderTrackError() {
    document.getElementById('track-loading').textContent =
      'Results are unavailable right now. Please try again later.';
  }
  
  // ── Auto-refreshing live data ──────────────────────────────────────
  const LIVE_REFRESH_MS = 30 * 60 * 1000;
  let _liveNextRefreshAt  = null;
  let _liveCountdownTimer = null;
  
  function loadLiveConditions() {
    fetchJson('/forecast/summary')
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
  
  fetchJson('/validate/events')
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
  
  // Offer a language only when the service has more than one approved.
  fetchJson('/product-status')
    .then((status) => {
      const languages = Object.entries(status.sms_languages || {});
      const select = document.getElementById('sub-language');
      if (languages.length < 2 || !select || select.options.length) return;
      for (const [code, name] of languages) {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = name;
        option.style.color = '#1b1510'; // the list opens on white
        select.append(option);
      }
      document.getElementById('sub-language-field').hidden = false;
    })
    .catch(() => {}); // English only until the service answers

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
  
  let _subPendingPhone = '';
  
  function subSay(text, kind) {
    const el = document.getElementById('sub-status');
    el.style.display = '';
    el.textContent = text;
    el.className = `form-status ${kind}`;
  }
  
  function subDone(data, areaName) {
    const area = data.area_name || areaName || 'your area';
    subSay(`Subscribed! ${area} has ${data.risk_class || 'unknown'} baseline flood risk. ` +
      `You'll receive an SMS when a Watch or Warning is issued for your location.`, 'success');
    ['sub-phone', 'sub-name', 'sub-area', 'sub-code'].forEach((id) => { document.getElementById(id).value = ''; });
    document.getElementById('sub-consent').checked = false;
    document.getElementById('sub-risk-preview').textContent = '';
    document.getElementById('sub-code-step').hidden = true;
    _subLat = null; _subLon = null; _subPendingPhone = '';
    const submitBtn = document.getElementById('sub-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Subscribe to Flood Alerts';
  }
  
  async function confirmSubscription() {
    const code = document.getElementById('sub-code').value.trim();
    if (!/^\d{6}$/.test(code)) { subSay('Enter the 6 digits from the SMS.', 'error'); return; }
    const btn = document.getElementById('sub-confirm');
    btn.disabled = true;
    try {
      const res = await fetch(`${API}/subscribe/confirm`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: _subPendingPhone, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(SUB_CODE_ERRORS[res.status] || 'Could not check the code. Please try again.');
      subDone(data, '');
    } catch (err) {
      subSay(err.message || 'Could not check the code. Please try again.', 'error');
    } finally {
      btn.disabled = false;
    }
  }
  
  const SUB_CODE_ERRORS = {
    401: 'That code is not right. Check the SMS and try again.',
    404: 'We have no sign-up waiting for this number. Please request a new code.',
    410: 'That code has expired. Please request a new one.',
    429: 'Too many attempts. Please wait 10 minutes, then request a new code.',
  };
  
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
  
    try {
      const res = await fetch(`${API}/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone, name: name || null,
          lat: _subLat, lon: _subLon,
          area_name: areaName || null,
          consent: true,
          ...(document.getElementById('sub-language-field').hidden ? {} : { language: document.getElementById('sub-language').value }),
        }),
      });
      const data = await res.json();
  
      if (!res.ok) {
        throw new Error(typeof data.detail === 'string' ? data.detail : 'Please check your phone number and location, then try again.');
      }
  
      if (data.status === 'pending_confirmation') {
        _subPendingPhone = data.phone || phone;
        document.getElementById('sub-code-step').hidden = false;
        document.getElementById('sub-code').value = '';
        document.getElementById('sub-code').focus();
        subSay(`We sent a 6-digit code to ${_subPendingPhone}. Enter it here within ${data.expires_minutes || 10} minutes to finish.`, 'success');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send a new code';
        return;
      }
      subDone(data, areaName);
  
    } catch (err) {
      statusEl.textContent = `${err.message || 'Could not subscribe. Please try again.'}`;
      statusEl.className = 'form-status error';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Subscribe to Flood Alerts';
    }
  }
  
  // Attached here because React ignores onClick on a button it rendered as disabled.
  document.getElementById('sub-submit').addEventListener('click', submitSubscription);
  
  Object.assign(window, { describeRain, rainyLabel, alertCopy, renderStatus, renderError, levelBadge, renderTrackRecord, renderTrackError, loadLiveConditions, startLiveCountdown, subCheckReady, subSetLocation, subGeocode, subUseMyLocation, submitSubscription, confirmSubscription });
  return () => { _mapStopped = true; __timers.forEach((t) => clearInterval(t)); };
}
