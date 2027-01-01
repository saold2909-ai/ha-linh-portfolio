const stage=document.querySelector('#analysis'), pin=stage.querySelector('.pin'), head=document.querySelector('header');
const track=stage.querySelector('.track'), squares=[...stage.querySelectorAll('em')], buttons=[...stage.querySelectorAll('.controls button')];
const nav=[...document.querySelectorAll('nav a')], motion=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=t=>Math.max(0,Math.min(1,t));
let pending=false, offset=0;
function size(){
 offset=head.offsetHeight;
 stage.style.setProperty('--head',offset+'px');
 stage.classList.toggle('live',!motion.matches && innerHeight>=(innerWidth<=820?680:620));
 if(pin.scrollHeight>pin.clientHeight+1)stage.classList.remove('live');
 draw();
}
function draw(){
 pending=false;
 let current=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=offset+60).pop();
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2) current=nav.at(-1);
 nav.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 if(!stage.classList.contains('live')){track.style.transform='';return}
 const x=2*clamp((offset-stage.getBoundingClientRect().top)/(stage.offsetHeight-pin.offsetHeight));
 const t=clamp((x%1-.16)/.68), v=Math.floor(x)+t*t*(3-2*t);
 track.style.transform='translate3d('+(-100*v)+'%,0,0)';
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',Math.round(v)===i));
 stage.querySelector('.meter').style.width=(1+v)*100/3+'%';
 const volume=5+25*clamp(v)+70*clamp(v-1);
 squares.forEach((sq,i)=>sq.style.backgroundColor=i<5?'#d1ee9e':'rgba(140,201,181,'+clamp(volume-i)+')');
}
buttons.forEach((b,i)=>b.onclick=()=>scrollTo({top:scrollY+stage.getBoundingClientRect().top-offset+i*(stage.offsetHeight-pin.offsetHeight)/2,behavior:'smooth'}));
addEventListener('scroll',()=>{if(!pending) requestAnimationFrame(draw);pending=true},{passive:true});
addEventListener('resize',size);motion.addEventListener('change',size);addEventListener('pageshow',size);size();

// Keep reports in normal reading order without JavaScript.
const reports = document.querySelector('.reports');
const picker = document.querySelector('.picker');
const arrows = document.querySelector('.arrows');
const cards = Array.from(reports.children);
const tabs = Array.from(picker.children);
const [prev,next] = arrows.children;
function index() {
  return Math.round(reports.scrollLeft / reports.clientWidth);
}
function updateReports() {
  const selected = index();
  tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed', i === selected));
  prev.disabled = selected === 0;
  next.disabled = selected === cards.length - 1;
}
function showReport(i) {
  reports.scrollTo({left:i*reports.clientWidth,behavior:motion.matches?'instant':'smooth'});
}
tabs.forEach((tab,i)=>tab.onclick=()=>showReport(i));
prev.onclick=()=>showReport(index()-1);
next.onclick=()=>showReport(index()+1);
reports.addEventListener('scroll', updateReports, {passive:true});
reports.addEventListener('keydown',event=>{
  if (['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    showReport(index()+(event.key==='ArrowRight'?1:-1));
  }
});
reports.classList.add('carousel');
picker.hidden=arrows.hidden=false;
addEventListener('resize',updateReports);
updateReports();
