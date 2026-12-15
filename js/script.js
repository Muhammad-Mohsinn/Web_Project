/* =====================================================================
   script.js - ONE JavaScript file for ALL pages of Explore Pakistan
   Each block checks that its elements exist, so it is safe on every page.
     1. Theme toggle (dark / light, remembered)
     2. Back to top button
     3. Mobile menu auto-close
     4. Wishlist hearts (home)
     5. Services filter
     6. Portfolio lightbox
     7. Contact form (live validation + counter + success note)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. THEME TOGGLE ----------
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(dark) {
    document.body.classList.toggle('dark-mode', dark);
    if (themeBtn) {
      themeBtn.querySelector('i').className = dark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
  }
  let savedDark = false;
  try { savedDark = localStorage.getItem('theme') === 'dark'; } catch (e) {}
  applyTheme(savedDark);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const dark = !document.body.classList.contains('dark-mode');
      applyTheme(dark);
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    });
  }

  // ---------- 2. BACK TO TOP ----------
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 400);
    });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- 3. MOBILE MENU AUTO-CLOSE ----------
  const menu = document.getElementById('mainMenu');
  if (menu && window.bootstrap) {
    document.querySelectorAll('#mainMenu .nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }

  // ---------- 4. WISHLIST HEARTS ----------
  document.querySelectorAll('.wish').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const on = btn.classList.toggle('active');
      btn.querySelector('i').className = on ? 'bi bi-heart-fill' : 'bi bi-heart';
    });
  });

  // ---------- 5. SERVICES FILTER ----------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  const resultCount = document.getElementById('resultCount');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const filter = button.dataset.filter;
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      button.classList.add('active');

      let visible = 0;
      serviceCards.forEach(function (card) {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) { visible++; }
      });
      if (resultCount) {
        resultCount.textContent = 'Showing ' + visible + ' of ' + serviceCards.length + ' packages';
      }
    });
  });

  // ---------- 6. PORTFOLIO LIGHTBOX ----------
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCaption = document.getElementById('lightboxCaption');
    lightbox.addEventListener('show.bs.modal', function (event) {
      const trigger = event.relatedTarget;
      lightboxImg.src = trigger.dataset.img;
      lightboxImg.alt = trigger.dataset.title;
      lightboxTitle.textContent = trigger.dataset.title;
      lightboxCaption.textContent = trigger.dataset.caption;
    });
  }

  // ---------- 7. CONTACT FORM ----------
  const form = document.getElementById('contactForm');
  if (form) {
    const nameInput = document.getElementById('cName');
    const emailInput = document.getElementById('cEmail');
    const messageInput = document.getElementById('cMessage');
    const sendBtn = document.getElementById('sendBtn');
    const counter = document.getElementById('charCount');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setState(input, msgId, ok, text) {
      const wrapper = input.closest('.field');
      wrapper.classList.toggle('is-valid', ok);
      wrapper.classList.toggle('is-invalid', !ok);
      document.getElementById(msgId).textContent = text;
    }
    function checkName() {
      const ok = nameInput.value.trim().length >= 3;
      setState(nameInput, 'nameMsg', ok, ok ? 'Looks good' : 'Enter at least 3 characters');
    }
    function checkEmail() {
      const ok = emailPattern.test(emailInput.value.trim());
      setState(emailInput, 'emailMsg', ok, ok ? 'Valid email' : 'Enter a valid email address');
    }
    function checkMessage() {
      const ok = messageInput.value.trim().length >= 10;
      setState(messageInput, 'messageMsg', ok, ok ? 'Thanks for the details' : 'Write at least 10 characters');
    }
    function refreshButton() {
      sendBtn.disabled = !(
        nameInput.value.trim().length >= 3 &&
        emailPattern.test(emailInput.value.trim()) &&
        messageInput.value.trim().length >= 10
      );
    }

    nameInput.addEventListener('input', function () { checkName(); refreshButton(); });
    emailInput.addEventListener('input', function () { checkEmail(); refreshButton(); });
    messageInput.addEventListener('input', function () {
      counter.textContent = messageInput.value.length + ' / ' + messageInput.maxLength;
      checkMessage();
      refreshButton();
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const success = document.getElementById('formSuccess');
      success.classList.remove('is-hidden');
      form.reset();
      document.querySelectorAll('.field').forEach(function (f) { f.classList.remove('is-valid', 'is-invalid'); });
      document.querySelectorAll('.field-msg').forEach(function (m) { m.textContent = ''; });
      counter.textContent = '0 / ' + messageInput.maxLength;
      sendBtn.disabled = true;
      setTimeout(function () { success.classList.add('is-hidden'); }, 5000);
    });
  }

});
