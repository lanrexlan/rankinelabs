// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  /* ── LIBRARY FILTER ─────────────────────────────────────────────────── */
  function setFilter(btn, type) {
    document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    let count = 0;
    document.querySelectorAll('#libraryList .lib-row').forEach(row => {
      const show = type === 'all' || row.dataset.type === type;
      row.classList.toggle('hidden', !show);
      if (show) count++;
    });
    document.getElementById('resultCount').textContent = count;
  }
  
  /* ── SUBSCRIBE FORM ─────────────────────────────────────────────────── */
  function handleSubscribe(e) {
    e.preventDefault();
    const input = document.getElementById('subEmail');
    const val = input.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      input.style.borderColor = 'var(--error)';
      input.placeholder = 'Please enter a valid email address';
      setTimeout(() => { input.style.borderColor = ''; input.placeholder = 'Your email address'; }, 3000);
      return;
    }
    // No mailing-list service is connected, so the request goes by email.
    const to = 'admin@rankineinnovationlab.com';
    document.getElementById('subStatus').hidden = false;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent('Subscribe to Rankine Lab Notes')}&body=${encodeURIComponent(`Please add this address to the Lab Notes list: ${val}`)}`;
  }
  
  Object.assign(window, { setFilter, handleSubscribe });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
