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
