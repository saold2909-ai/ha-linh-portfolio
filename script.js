const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const main = document.querySelector('main');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sections = [...main.querySelectorAll(':scope > section, .workstream, article > section, .next')];
// Start each slide at the viewport edge and always finish it, even if scrolling stops.
if ('IntersectionObserver' in window) {
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const el = entry.target;
    if (!entry.isIntersecting || reduced.matches || !el.animate) continue;
    if (Math.abs(entry.boundingClientRect.top) < 100) continue;
    const direction = entry.boundingClientRect.top < 0 ? -1 : 1;
    el.animate([{translate:direction * 58 + 'vw 0'}, {translate:'0 0'}],
      {duration:560, easing:'cubic-bezier(.16,.82,.3,1)'});
  }
}, {rootMargin:'-72px 0px 0px 0px'});
sections.forEach(el=>observer.observe(el));
}
addEventListener('pageshow', () => main.classList.remove('exit'));
if (!reduced.matches && document.referrer.startsWith(location.origin + '/') &&
    new URL(document.referrer).pathname !== location.pathname) main.classList.add('enter');
main.addEventListener('animationend', () => main.classList.remove('enter'));
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || a.target || e.defaultPrevented || e.button || e.ctrlKey || e.shiftKey ||
      e.altKey || e.metaKey || reduced.matches || a.origin !== location.origin ||
      !a.pathname.endsWith('.html') || a.pathname === location.pathname) return;
  e.preventDefault();
  main.classList.remove('enter');
  main.classList.add('exit');
  setTimeout(() => location.assign(a.href), 275);
});

