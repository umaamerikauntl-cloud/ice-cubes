// Ice Cubes shop — page behaviour (no libraries)

(function () {
  // Mobile menu
  const nav = document.querySelector('.nav');
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  // Order list: "Add to order" buttons fill the contact form
  const order = {};
  const countEl = document.getElementById('order-count');
  const orderField = document.getElementById('order');

  function renderOrder() {
    const lines = Object.keys(order).map(function (name) {
      return order[name] + ' x ' + name;
    });
    orderField.value = lines.join('\n');
    const total = Object.values(order).reduce(function (a, b) { return a + b; }, 0);
    countEl.textContent = total;
    countEl.classList.remove('bump');
    void countEl.offsetWidth; // restart animation
    countEl.classList.add('bump');
  }

  document.querySelectorAll('.add-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const name = btn.dataset.product;
      order[name] = (order[name] || 0) + 1;
      renderOrder();
      btn.textContent = 'Added (' + order[name] + ') +';
      btn.classList.add('is-added');
    });
  });

  // If the person edits the order text by hand, stop syncing over their text
  orderField.addEventListener('input', function () {
    Object.keys(order).forEach(function (k) { delete order[k]; });
  });

  // Contact form (no backend yet: shows a confirmation only)
  const form = document.getElementById('order-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let firstInvalid = null;

    form.querySelectorAll('[required]').forEach(function (input) {
      const field = input.closest('.field');
      const ok = input.value.trim() !== '';
      field.classList.toggle('is-invalid', !ok);
      input.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      status.textContent = 'Please fill in your name, phone and order.';
      firstInvalid.focus();
      return;
    }

    // Open WhatsApp with the order filled in
    const text = 'Hello Ice Cubes shop, I would like to order:\n' +
      orderField.value.trim() +
      '\n\nName: ' + document.getElementById('name').value.trim() +
      '\nPhone: ' + document.getElementById('phone').value.trim();
    window.open('https://wa.me/67075717580?text=' + encodeURIComponent(text), '_blank', 'noopener');
    status.textContent = 'WhatsApp is opening with your order. Press send there to finish.';
    form.reset();
    Object.keys(order).forEach(function (k) { delete order[k]; });
    countEl.textContent = '0';
    document.querySelectorAll('.add-btn').forEach(function (btn) {
      btn.textContent = 'Add to order +';
      btn.classList.remove('is-added');
    });
  });

  // Animations: cards and blocks move in on load and on scroll
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll('.reveal');

  // Stagger items that sit in the same grid
  document.querySelectorAll('.product-grid, .why-grid').forEach(function (grid) {
    grid.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.setProperty('--delay', (i * 0.12) + 's');
    });
  });

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    document.documentElement.classList.add('js-anim');
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
})();
