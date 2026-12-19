// Mobile menu
document.querySelector('.menu-btn')?.addEventListener('click', e => {
  const m = document.getElementById('menu');
  const open = m.classList.toggle('open');
  e.currentTarget.setAttribute('aria-expanded', open);
});

// Tabs (click, or the arrow keys)
document.querySelectorAll('.tabs').forEach(t => {
  const tabs = [...t.querySelectorAll('[role=tab]')];
  const show = b => {
    tabs.forEach(x => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
    t.querySelectorAll('[role=tabpanel]').forEach(p => p.hidden = p.dataset.panel !== b.dataset.tab);
  };
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => show(b));
    b.addEventListener('keydown', e => {
      const d = {ArrowRight: 1, ArrowLeft: -1}[e.key];
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      show(n); n.focus();
    });
  });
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
    gtag('event', 'phone_click', {link_url: h, link_id: String(Date.now())});   // the exact time, so dt-numbers/dt_taps.py can match the tap to the call
    gtag('event', 'conversion', {send_to: 'AW-11466071082/QUjZCL3hus4dEKq4udsq'});
  }
});

// The hacked site (before 12/16/2026) told browsers to keep these two casino pages for 31 days.
// Once per browser, download the real ones over any saved copy. Safe to delete after 1/20/2027.
addEventListener('load', async () => {
  if (Date.now() > Date.UTC(2027, 0, 20)) return;
  try {
    if (localStorage.getItem('oldPagesCleared')) return;
    for (const p of ['/car-detailing/', '/paint-correction/']) {
      const r = await fetch(p, {cache: 'reload'});
      if (!r.ok) return;
      await r.text();
    }
    localStorage.setItem('oldPagesCleared', '1');
  } catch {}
});
