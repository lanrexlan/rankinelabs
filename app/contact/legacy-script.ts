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
  
  const CONTACT_EMAIL = 'admin@rankineinnovationlab.com';
  let _contactText = '';
  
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
  
    // The site has no mail server. Open the visitor's own email app with the
    // message filled in, and say plainly that they still have to press send.
    const val = (id) => document.getElementById(id).value.trim();
    const lines = [
      message.value.trim(),
      '\u00a0',
      `Name: ${name.value.trim()}`,
      `Email: ${email.value.trim()}`,
      val('ctOrg') && `Organisation: ${val('ctOrg')}`,
      val('ctRole') && `Role: ${val('ctRole')}`,
    ].filter((line) => line !== '');
    const subject = `${type.options[type.selectedIndex].text}: ${name.value.trim()}`;
    _contactText = `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${lines.join('\n')}`;
    document.getElementById('ctCopyBtn').textContent = 'Copy my message';
    document.getElementById('ctSuccess').classList.add('show');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
  }
  
  async function copyContactMessage() {
    const btn = document.getElementById('ctCopyBtn');
    try {
      await navigator.clipboard.writeText(_contactText);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Could not copy. Please select the text in the form';
    }
  }
  
  /* Clear error state on input */
  ['ctName','ctEmail','ctType','ctMessage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => el.classList.remove('error'));
  });
  
  Object.assign(window, { setType, updateCharCount, validateField, handleFormSubmit, copyContactMessage });
  return () => { __timers.forEach((t) => clearInterval(t)); };
}
