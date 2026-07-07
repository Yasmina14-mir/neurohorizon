// ============ NEUROHORIZON — shared behavior ============

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.navlinks');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.classList.toggle('active');
  });
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  if (!q) return;
  q.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('open');
      const a = i.querySelector('.faq-a');
      if (a) a.style.maxHeight = null;
    });
    if (!wasOpen) {
      item.classList.add('open');
      const a = item.querySelector('.faq-a');
      if (a) a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// Back-to-top button
const backTop = document.querySelector('.back-top');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 500);
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Contact form validation
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'field-name', check: v => v.trim().length >= 2 },
      { id: 'field-email', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      { id: 'field-message', check: v => v.trim().length >= 10 }
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const row = input.closest('.form-row');
      if (!f.check(input.value)) {
        row.classList.add('invalid');
        valid = false;
      } else {
        row.classList.remove('invalid');
      }
    });

    const msg = document.getElementById('form-msg');
    if (valid) {
      msg.textContent = 'Сообщение отправлено. Мы ответим в течение одного рабочего дня.';
      msg.classList.add('show', 'success');
      contactForm.reset();
    } else {
      msg.classList.remove('show');
    }
  });
}

// Newsletter subscribe (footer / CTA)
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const note = form.querySelector('.newsletter-note');
    if (!input || !note) return;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      note.textContent = 'Готово — вы подписаны на рассылку.';
      note.style.color = 'var(--cyan)';
      input.value = '';
    } else {
      note.textContent = 'Введите корректный email.';
      note.style.color = '#FF8080';
    }
  });
});

// Mark active nav link based on current page
(function highlightActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
})();
