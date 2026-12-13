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

    // TODO: connect to email, WhatsApp or a form service.
    status.textContent = 'Thanks, ' + document.getElementById('name').value.trim() + '. This is a demo form, so nothing was sent yet.';
    form.reset();
    Object.keys(order).forEach(function (k) { delete order[k]; });
    countEl.textContent = '0';
    document.querySelectorAll('.add-btn').forEach(function (btn) {
      btn.textContent = 'Add to order +';
      btn.classList.remove('is-added');
    });
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
})();
