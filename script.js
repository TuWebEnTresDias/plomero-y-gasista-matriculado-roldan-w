document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mainNav');

  if (header && toggle && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('menu-open', open);
      if (open) nav.querySelector('a')?.focus();
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  document.querySelectorAll('a[data-whatsapp]').forEach((link) => {
    const message = link.getAttribute('data-message') || 'Hola, quisiera hacer una consulta.';
    const destination = new URL('https://wa.me/5491127091148');
    destination.searchParams.set('text', message);
    link.href = destination.toString();
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });

  document.querySelectorAll('.faq-list details').forEach((item) => {
    const summary = item.querySelector('summary');
    if (!summary) return;
    const syncExpanded = () => summary.setAttribute('aria-expanded', String(item.open));
    syncExpanded();
    item.addEventListener('toggle', syncExpanded);
  });
});
