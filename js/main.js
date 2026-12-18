(() => {
  'use strict';

  /* 1. Navbar changes on scroll */
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* 2. Close mobile menu after clicking a link */
  const collapseEl = document.getElementById('menuNav');
  document.querySelectorAll('#menuNav .nav-link, #menuNav .btn').forEach(a =>
    a.addEventListener('click', () => {
      if (collapseEl.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
    })
  );

  /* 3. Build menu from data.js */
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = menuItems.map(i => `
    <div class="col-md-6 col-xl-4 dish-col" data-cat="${i.cat}">
      <article class="dish">
        <img src="${i.img}" alt="${i.name}" loading="lazy">
        <div><h3>${i.name}</h3><p>${i.desc}</p></div>
        <span class="price">${i.price}</span>
      </article>
    </div>`).join('');

  /* 4. Menu filter */
  const chips = document.querySelectorAll('.chip');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const f = chip.dataset.filter;
    document.querySelectorAll('.dish-col').forEach(col => {
      const show = f === 'all' || col.dataset.cat === f;
      col.classList.toggle('hide', !show);
      if (show) { col.classList.remove('pop'); void col.offsetWidth; col.classList.add('pop'); }
    });
  }));

  /* 5. Hero cup parallax (desktop pointer only) */
  const cup = document.querySelector('[data-parallax]');
  if (cup && matchMedia('(hover:hover)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', e => {
      const x = (e.clientX / innerWidth - .5) * 18, y = (e.clientY / innerHeight - .5) * 18;
      cup.style.transform = `translate(${x}px,${y}px)`;
    });
  }

  /* 6. Count-up stats */
  const counters = document.querySelectorAll('.count');
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.to; let n = 0;
    const tick = () => { n += Math.max(1, Math.ceil(to / 40)); el.textContent = Math.min(n, to); if (n < to) requestAnimationFrame(tick); };
    tick(); io.unobserve(el);
  }), { threshold: .6 });
  counters.forEach(c => io.observe(c));

  /* 7. Gallery lightbox */
  const modal = new bootstrap.Modal(document.getElementById('lightbox'));
  const big = document.getElementById('lightboxImg');
  document.querySelectorAll('.g-item').forEach(btn => btn.addEventListener('click', () => {
    big.src = btn.dataset.full;
    big.alt = btn.querySelector('img').alt;
    modal.show();
  }));

  /* 8. Image fallback if a remote photo fails to load */
  document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
    if (img.dataset.failed) return;
    img.dataset.failed = '1'; img.src = galleryFallback;
  }));

  /* 9. Reservation form (front-end only demo) */
  const form = document.getElementById('reserveForm'), msg = document.getElementById('reserveMsg');
  const dateInput = document.getElementById('rDate');
  dateInput.min = new Date().toISOString().split('T')[0];
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fields = form.querySelectorAll('[required]');
    let ok = true;
    fields.forEach(f => { const bad = !f.value.trim(); f.classList.toggle('is-invalid', bad); if (bad) ok = false; });
    if (!ok) { msg.innerHTML = '<div class="alert alert-warning mb-0">Please fill in your name, phone, date and time.</div>'; return; }
    const name = document.getElementById('rName').value.trim();
    msg.innerHTML = `<div class="alert alert-success mb-0">Thank you, ${name.replace(/</g,'&lt;')}. We’ll call you shortly to confirm your table.</div>`;
    form.reset();
  });

  /* 10. Footer year */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
