// @ts-nocheck
// Behaviour carried over unchanged from the static page; runs once the DOM is mounted.
export default function init() {
  const __timers = [];
  const __setInterval = (...a) => { const id = window.setInterval(...a); __timers.push(id); return id; };
  
  /* ── SET ENQUIRY TYPE FROM BAND / OPTION ROWS / FOOTER ─────────────── */
  function setType(typeName) {
    setTimeout(() => {
      const sel = document.getElementById('ctType');
      if (!sel) return;
      for (let i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === typeName) {
          sel.selectedIndex = i;
          sel.focus();
          setTimeout(() => sel.blur(), 800);
          break;
        }
      }
    }, 600);
  }
  
  /* ── CHARACTER COUNT ────────────────────────────────────────────────── */
  function updateCharCount(textarea) {
    const count = textarea.value.length;
    const max = parseInt(textarea.getAttribute('maxlength')) || 1200;
    const display = document.getElementById('charCount');
    if (!display) return;
    display.textContent = count + ' / ' + max + ' characters';
    display.classList.toggle('near-limit', count >= max - 100);
  }
  
  /* ── FORM VALIDATION + SUBMISSION ───────────────────────────────────── */
  function validateField(el) {
    const valid = el.value.trim() !== '' && (el.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));
    el.classList.remove('error');
    if (!valid) {
      void el.offsetWidth;
      el.classList.add('error');
    }
    return valid;
  }
  
  function handleFormSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('ctName');
    const email = document.getElementById('ctEmail');
    const type = document.getElementById('ctType');
    const message = document.getElementById('ctMessage');
  
    const allValid = [
      validateField(name),
      validateField(email),
      validateField(type),
      validateField(message),
    ].every(Boolean);
  
    if (!allValid) {
      [name, email, type, message].find(el => el.classList.contains('error'))?.focus();
      return;
    }
  
    /*
      ── PRODUCTION HOOK ──
      Replace the timeout below with:
      const formData = new FormData(e.target);
      await fetch('/api/contact', { method: 'POST', body: formData });
      Then show the success state on the resolved promise.
    */
  
    const form = document.getElementById('contactForm');
    const successEl = document.getElementById('ctSuccess');
    const btn = document.getElementById('ctSubmitBtn');
  
    btn.textContent = 'Sending…';
    btn.style.opacity = '0.7';
    btn.disabled = true;
  
    setTimeout(() => {
      form.style.display = 'none';
      successEl.classList.add('show');
    }, 800);
  }
  
  /* Clear error state on input */
  ['ctName','ctEmail','ctType','ctMessage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => el.classList.remove('error'));
  });
  
  Object.assign(window, { setType, updateCharCount, validateField, handleFormSubmit });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
