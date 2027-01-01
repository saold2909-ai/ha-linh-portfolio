const exhibit = document.querySelector('.ex');
const chooser = exhibit.querySelector('.switch');
if (chooser) {
  const panels = Array.from(exhibit.querySelectorAll('.panel'));
  function select(i) {
    panels.forEach((panel, j) => {
      panel.hidden = i !== j;
      chooser.children[j].setAttribute('aria-pressed', String(i === j));
    });
  }
  chooser.setAttribute('role','group');
  chooser.setAttribute('aria-label','Choose analysis view');
  panels.forEach((panel, i) => {
    panel.id = 'view-' + i;
    const button = document.createElement('button');
    button.textContent = panel.dataset.label;
    button.setAttribute('aria-controls',panel.id);
    button.onclick = () => select(i);
    chooser.append(button);
  });
  select(0);
  chooser.hidden = false;
}
if ('IntersectionObserver' in window) {
  const animate = new IntersectionObserver(entries => {
    entries.forEach(({target,isIntersecting})=>{
      if (!isIntersecting) return;
      animate.unobserve(target);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      target.querySelectorAll('.stack,.priorities div,.funnel div,.bridge>div,.audit strong,.audit>div,.allocation').forEach((item,i)=>{
        item.animate([{opacity:.2,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:360,delay:i*90,easing:'ease-out',fill:'backwards'});
      });
    });
  });
  animate.observe(exhibit);
}
