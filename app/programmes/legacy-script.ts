// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  /* ── TAB SWITCHING ──────────────────────────────────────────────────── */
  function switchTab(target) {
    const tabs = ['learners', 'professionals', 'organisations'];
    tabs.forEach(name => {
      const btn = document.getElementById('tab-' + name);
      const panel = document.getElementById('panel-' + name);
      const active = name === target;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      panel.classList.toggle('active', active);
    });
    document.querySelectorAll('#panel-' + target + ' .reveal').forEach(el => el.classList.add('revealed'));
  }
  
  /* Arrow-key navigation between tabs */
  document.querySelectorAll('.tab-btn').forEach((btn, i, btns) => {
    btn.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = btns[(i + 1) % btns.length];
      if (e.key === 'ArrowLeft')  next = btns[(i - 1 + btns.length) % btns.length];
      if (next) { e.preventDefault(); next.focus(); next.click(); }
    });
  });
  
  Object.assign(window, { switchTab });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
