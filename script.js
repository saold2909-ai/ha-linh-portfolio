const links = [...document.querySelectorAll('nav a')];
const sections = links.map(a => document.querySelector(a.hash));
const plot = document.querySelector('figure');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let pending = false;
function draw() {
  pending = false;
  const bounds = plot.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, (innerHeight - bounds.top) / Math.min(bounds.height, innerHeight * .55)));
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd ? sections.length - 1 : sections.reduce((last, el, i) =>
    el.getBoundingClientRect().top <= Math.max(132, innerHeight * .33) ? i : last, -1);
  plot.style.setProperty('--progress', reduce.matches ? 1 : 1 - (1 - t) ** 3);
  links.forEach((link,i) => {
    if (active === i) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function schedule() {
  if (!pending) requestAnimationFrame(draw);
  pending = true;
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
addEventListener('pageshow',schedule);
document.addEventListener('toggle',schedule,true);
reduce.addEventListener('change',schedule);
draw();
