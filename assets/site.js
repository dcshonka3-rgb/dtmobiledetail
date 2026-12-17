// Mobile menu
document.querySelector('.menu-btn')?.addEventListener('click', e => {
  const m = document.getElementById('menu');
  const open = m.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});

// Tabs
document.querySelectorAll('.tabs').forEach(t => {
  t.querySelectorAll('[role=tab]').forEach(b => b.addEventListener('click', () => {
    t.querySelectorAll('[role=tab]').forEach(x => x.setAttribute('aria-selected', x === b));
    t.querySelectorAll('[role=tabpanel]').forEach(p => p.hidden = p.dataset.panel !== b.dataset.tab);
  }));
});

// Conversion tracking: Book Online (Urable) and phone taps -> GA4 events + Google Ads conversions
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || typeof gtag !== 'function') return;
  const h = a.getAttribute('href');
  if (h.includes('app.urable.com')) {
    gtag('event', 'book_online_click', {link_url: h});
    gtag('event', 'conversion', {send_to: 'AW-11466071082/pR4RCLrhus4dEKq4udsq'});
  } else if (h.startsWith('tel:')) {
    gtag('event', 'phone_click', {link_url: h});
    gtag('event', 'conversion', {send_to: 'AW-11466071082/QUjZCL3hus4dEKq4udsq'});
  }
});
