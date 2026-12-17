// Dark Arts Cafe & Bar: scroll effects only. The page works fully without JS.
(() => {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');

  // Reveal on scroll
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Page colour follows the section crossing the middle of the screen.
  // Each section sets its colour with data-bg; CSS eases between them.
  const body = document.body;
  const bgObserver = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) body.style.setProperty('--page-bg', e.target.dataset.bg);
  }), { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('main > section[data-bg]').forEach(s => bgObserver.observe(s));
})();
