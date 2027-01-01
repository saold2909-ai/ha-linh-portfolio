(() => {
const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const box = one('.ex');
const key = one('.post')?.dataset.case;
const money = n => n.toLocaleString('en-GB',{maximumFractionDigits:2});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const make = (tag, cls, content) => {
  const e=document.createElement(tag); e.className=cls; e.innerHTML=content; return e;
};
function model(parent, title, fields, compute){
 const form=make('form','model','<h3>'+title+'</h3>');
 const inputs=fields.map(([label,values,initial])=>{
  const l=make('label','',label+'<select>'+values.map(v=>'<option'+(v===initial?' selected':'')+'>'+v+'</option>').join('')+'</select>');
  form.append(l);return l.lastElementChild;
 });
 const result=make('output','result','');
 const reset=make('button','','Reset');reset.type='reset';
 form.append(result,reset);
 const refresh=()=>{result.innerHTML=compute(...inputs.map(i=>Number(i.value)))};
 form.onchange=refresh;form.onreset=()=>requestAnimationFrame(refresh);
 form.onsubmit=e=>e.preventDefault();
 parent.append(form);refresh();
}
const line=(a,b)=>'<div><span>'+a+'</span><b>'+b+'</b></div>';
const range=(from,n,step=1)=>Array.from({length:n},(_,i)=>from+i*step);
if(key==='film-finance'){
 model(one('#film'),'Test the funding gap',[['Receipt month',range(1,9),8],['Cost overrun (%)',[0,5,10,15,20],0]],(month,over)=>{
 let cash=800;
 const points=[100,240,260,200,140,60,0,0].map((v,i)=>cash+=(i+1===month?200:0)-v*(1+over/100));
 const gap=Math.max(0,-Math.min(...points));
 return line('Peak funding gap','£'+money(gap)+'k')+line('Unfunded after month 8','£'+money(Math.max(0,-cash))+'k')+
 '<div class="balance">'+points.map((v,i)=>'<div><span>M'+(i+1)+'</span><div><i style="left:'+Math.min(50,50+v/20)+'%;width:'+Math.abs(v/20)+'%;background:'+(v<-.001?'#a44d2c':'#34735e')+'"></i></div><b>'+money(Math.round(v))+'</b></div>').join('')+'</div><small>Left of zero = shortfall. Values rounded to £1k.</small>';
 });
}
if(key==='home-first'){
 model(one('#home'),'Test the long-run assumptions',[['Cost of equity (%)',range(11,5),13],['Growth (%)',[5,6,7],6],['Sustainable ROE (%)',range(12,13),16]],(k,g,r)=>{
 const pb=(r-g)/(k-g);
 return line('Implied sustainable ROE',(g+905.45/446.2*(k-g)).toFixed(1)+'%')+line('Justified P/B',pb.toFixed(2)+'×')+line('Illustrative value per share','₹'+(Math.round(44620*(r-g)/(k-g))/100).toFixed(2))+'<small>Implied ROE uses the observed price. Changing assumed ROE only affects justified P/B and value.</small>';
 });
 model(one('#funding'),'Annual cost sensitivity',[['Funding shock (bp)',[10,20,30,40,50],20],['Recovered (%)',[0,25,50,75,100],50]],(bp,p)=>line('Unrecovered annual cost','₹'+(12246*bp/10000*(1-p/100)).toFixed(2)+' crore'));
}
if(key==='bofa-ib'){
 const rows=all('tbody tr'),values=rows.map(r=>Array.from(r.querySelectorAll('td'),c=>Number(c.textContent.replaceAll(',',''))));
 const mount=make('div','','');box.querySelector('table').parentNode.before(mount);
 model(mount,'Inspect the 25 reported cases',[['WACC (%)',range(7.5,5,.5),8.5],['Exit multiple (×)',range(10,5),12]],(k,m)=>{
 const r=(k-7.5)*2,c=m-10,v=values[r][c];
 all('tbody td').forEach(x=>x.classList.remove('selected'));
 rows[r].cells[c+1].classList.add('selected');
 return line('Enterprise value','$'+money(v)+'m')+line('Change from base',((v/values[2][2]-1)*100).toFixed(1)+'%')+'<small>Gold = selected case. Dark border = base case.</small>';
 });
}
if(key==='capital-structure'){
 const mount=make('div','','');one('.capital').after(mount);
 model(mount,'Isolate the effect of debt weight',[['Debt / capital (%)',range(0,17,5),30],['Equity cost (%)',[9.42,13.08],9.42],['After-tax debt cost (%)',[4.08,5.18],4.08]],(d,e,k)=>line('Illustrative WACC',((100-d)*e/100+d*k/100).toFixed(3)+'%')+'<small>Rates are held fixed as weights change. This simplified calculation uses rounded inputs. It does not reprice leverage risk or reproduce the exact source WACC.</small>');
}
if(key==='bank-risk'){
 const mount=make('div','','');one('.bank-risk .switch').before(mount);
 model(mount,'Translate tail risk into cash terms',[['Confidence (%)',[95,99],99],['Portfolio (VND million)',[100,500,1000,5000],1000]],(c,n)=>{
 const [a,b]=c===95?[2.19,3.87]:[5.03,6.26];
 return line('Base VaR / CVaR',money(n*a/100)+' / '+money(n*b/100))+line('Stress VaR / CVaR',money(n*(a+2)/100)+' / '+money(n*(b+2)/100))+'<small>Illustrative one-day losses in VND million, scaled from the reported percentages.</small>';
 });
}
if(key==='pwc'){
 const notes=['Below the $5,000 threshold for this employee. No approval was required.','The supervisor listed in the portal differed from the requester’s direct supervisor. Approval was timely.','The correct supervisor approved the request on 5 January 2025, before the 10 January purchase.','Approval on 21 March 2025 preceded purchase by one day. The supervisor matched.','Purchase on 10 November 2024 preceded approval by eight days. The request was recorded only on 17 November.'];
 const evidence=make('p','inspect','Select a sample number to inspect its evidence.');evidence.setAttribute('aria-live','polite');one('table').after(evidence);
 all('tbody th').forEach((h,i)=>{const btn=make('button','sample',String(i+1));btn.setAttribute('aria-label','Inspect sample '+(i+1));h.replaceChildren(btn);btn.onclick=()=>{all('.sample').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));evidence.textContent='Sample '+(i+1)+' · '+notes[i]}});
}
if(key==='standard-chartered'){
 const notes=['Compare sector-level financed emissions with the trajectory implied by each target. Individual loan examples alone cannot show the portfolio trend.','Check the borrower’s phase-down timetable and the lender’s response to missed milestones. Pair the headline green finance claim with fossil exposure by sector and geography.','Start with energy bills and workforce data. Document the proxy and its limits before comparing SMEs.'];
 all('.priorities div:not([aria-label])').forEach((cell,i)=>{
 const more=make('details','','<summary>Evidence</summary><p>'+notes[i]+'</p>');cell.append(more);
 });
}
if(key==='bofa-markets'){
 const mount=make('div','','');one('[data-label="Allocation"]').append(mount);
 model(mount,'Rebalance between equities and bonds',[['Equities (%)',[20,30,40,50,60],40]],v=>{
 one('.allocation').style.background='linear-gradient(to right,#26483d '+v+'%,#79a799 '+v+'% 70%,#e5b974 70% 90%,#a8b2bb 90%)';
 return line('Illustrative equity / bonds',v+'% / '+(70-v)+'%')+'<small>Property remains 20%, cash 10%. The table shows the original proposal.</small>';
 });
}
if(key==='fpt'){
 const mount=make('div','','');box.after(mount);
 model(mount,'Illustrative Monte Carlo · separate from the report',[['Trading days',[20,40,60],60],['Annual volatility (%)',[15,25,35,45],25]],(days,vol)=>{
   // Reuse the same draws across scenarios so changes isolate the input.
   let seed=734;
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)+.5)/4294967296;
   const sigma=vol/100/Math.sqrt(252), prices=Array(2000).fill(102100),band=[];
   for(let day=0;day<=days;day++){
     if(day)for(let j=0;j<prices.length;j++){
       const z=Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand());
       prices[j]*=Math.exp(-sigma*sigma/2+sigma*z);
     }
     const sorted=prices.slice().sort((a,b)=>a-b);
     band.push([sorted[100],sorted[1000],sorted[1899]]);
   }
   const low=Math.floor(Math.min(...band.map(a=>a[0]))/5000)*5000;
   const high=Math.ceil(Math.max(...band.map(a=>a[2]))/5000)*5000;
   const path=n=>band.map((row,j)=>[j*500/days,180-(row[n]-low)*180/(high-low)].join(','));
   const chart='<svg viewBox="-4 -26 508 240" role="img" aria-label="Simulated 5th to 95th percentile range and median price from day zero to the selected horizon"><g fill="#254638" font-size="20"><text x="0" y="-6">'+money(high)+' VND</text><text x="0" y="204">'+money(low)+' VND</text><text text-anchor="end" x="500" y="204">Day '+days+'</text></g><path d="M0 0H500 M0 180H500" stroke="#799282"/><polygon fill="#b0d2bf" points="'+path(0).concat(path(2).reverse()).join(' ')+'"/><polyline stroke="#21493a" fill="none" stroke-width="3" points="'+path(1).join(' ')+'"/></svg>';
   const vals=band.at(-1).map(v=>money(Math.round(v)));
   return chart+line('Day '+days+' · P5 to P95',vals[0]+'–'+vals[2]+' VND')+line('Median',vals[1]+' VND')+'<small>Start: 102,100 VND. The vertical axis rescales with each scenario. Shading shows the middle 90% of 2,000 simulated paths. The line is the median. Fixed seed, zero drift, constant volatility and 252 trading days per year. These assumptions are illustrative.</small>';
 });
}
if(key==='jpmorgan'){
 const compare=make('details','compare','<summary>Compare the three targets</summary><table><thead><tr><th>Target</th><th>Strategic appeal</th><th>Key diligence</th></tr></thead><tbody><tr><th>Spirit Bay</th><td>Indonesia lead</td><td>Recurring earnings</td></tr><tr><th>HappyHour</th><td>Singapore and Malaysia</td><td>Management alignment</td></tr><tr><th>Hipsters’ Ale</th><td>Regional network</td><td>Ownership complexity</td></tr></tbody></table>');
 box.querySelector('figcaption').before(compare);
}
if(key==='bofa-ib'){
 const bridge=make('details','compare','<summary>Convert selected EV to an illustrative share price</summary><p>Enter your own assumptions in USD millions and millions of shares. Leave fields blank to keep the original EV only.</p><label>Net debt ($m, negative for net cash)<input type="number" step="any"></label><label>Diluted shares (millions)<input type="number" min="0" step="any"></label><output class="result" aria-live="polite"></output><small>Equity = EV less net debt. Other claims and adjustments assumed zero. User scenarios only.</small>');
 box.querySelector('figcaption').before(bridge);
 function recalc(){
   const [debt,shares]=Array.from(bridge.querySelectorAll('input'),e=>e.valueAsNumber);
   const equity=Number(one('td.selected').textContent.replaceAll(',',''))-debt;
   bridge.querySelector('output').innerHTML=shares>0&&Number.isFinite(equity/shares)?line('Equity ($m)',money(equity))+line('Per share','$'+money(equity/shares)):'Enter net debt and a positive share count.';
 }
 bridge.oninput=recalc;
 new MutationObserver(recalc).observe(one('tbody'),{attributes:true,subtree:true,attributeFilter:['class']});
}

if(box){
 const tabs=all('.switch button');
 if(tabs.length){
 let x,y;
 box.addEventListener('touchstart',e=>{x=undefined;if(e.touches.length===1){x=e.touches[0].clientX;y=e.touches[0].clientY}},{passive:true});
 box.addEventListener('touchend',e=>{
 if(x===undefined||e.target.closest('select,button,table')||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-x;
 if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(e.changedTouches[0].clientY-y)){
 const i=tabs.findIndex(b=>b.getAttribute('aria-pressed')==='true');tabs[i+(dx<0?1:-1)]?.click();
 }
 },{passive:true});
 }
 const bar=make('div','reading','');bar.setAttribute('aria-hidden','true');one('header').append(bar);
 const update=()=>bar.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')';
 new ResizeObserver(update).observe(document.body);addEventListener('scroll',update,{passive:true});update();
}else{
 const portrait=one('.portrait');
 if(portrait && CSS.supports('animation-timeline: scroll()'))portrait.classList.add('depth');
 const previews=[
 [70,46,20,0,-14,-20,-20,0],[13,16,20.2],[5.03,7.03,6.26,8.26],null,[75,30],[2,1,1],null,[57.9,69.6,82.3],[40,30,20,10],[0,-1,1,1,-1]];
 const labels=['Cash balance · £10k units','Cost of equity, assumed ROE, implied ROE','VaR and CVaR, base and stress','','Debt weight before and after flotation','Recommendations by priority and feasibility group','Illustration of screening stages','Low, base and high enterprise value','Equities, bonds, property, cash','Samples 2 and 5 had exceptions'];
 all('.preview').forEach((el,i)=>{
 const data=previews[i];if(!data)return;
 const chart=make('div','mini','');chart.setAttribute('aria-hidden','true');chart.title=labels[i];
 const max=Math.max(...data),min=Math.min(0,...data);
 data.forEach(n=>{let col=make('i','','');col.style.height=Math.abs(n)/(max-min)*100+'%';col.style.bottom=(Math.min(0,n)-min)/(max-min)*100+'%';if(n<0)col.className='neg';chart.append(col)});
 el.append(chart);
 });
}
})();
