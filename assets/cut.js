(()=>{
const finder=document.querySelector('.finder'),portrait=document.querySelector('#picture');
const fitDock=new ResizeObserver(()=>{
 const gap=Math.max(18,Math.round(portrait.offsetWidth*.084));
 finder.style.setProperty('--dock-top',(portrait.offsetTop+portrait.offsetHeight+gap)+'px');
});
fitDock.observe(finder);
fitDock.observe(portrait);
const cards=[...document.querySelectorAll('#deck .project')];
const names=['pop','motion','shorts','film','science'];
cards.forEach((c,i)=>{
 c.classList.add(names[i]);
 const title=c.querySelector('h3'), original=title.textContent;
 title.setAttribute('aria-label',original);
 title.innerHTML=[Array.from(original,(l,k)=>'<span style="--order:'+k+'">'+l+'</span>').join(''),'Motion <i>Design</i>','Reels <i>/</i> TikToks','<span>AI</span> <i>Work</i>','SITAR'][i];
 if(i===0||i===4){
 const wrap=document.createElement('div');wrap.className='featureFilm';
 const art=c.querySelector('.art');wrap.append(art.querySelector('.cover'),c.querySelector('.featured'));art.append(wrap);
 }
 if(i===3)c.style.setProperty('--photo','url("cover-18.webp")');
 if(i===4)c.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 600 600" class="orbit" aria-hidden="true"><g stroke="currentColor" fill="none">'+Array.from({length:14},(_,j)=>'<ellipse cx="300" cy="300" rx="283" ry="108" transform="rotate('+j*13+' 300 300)"/>').join('')+'</g></svg>');
});
const pairObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting){
   e.target.classList.add('showPair');
   pairObserver.unobserve(e.target);
  }
 }
},{rootMargin:'0px 0px -18% 0px'});
for(const card of cards.slice(1,3)){
 const pair=card.querySelector('.art');
 pair.classList.add('pair');
 pairObserver.observe(pair);
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.target.classList.contains('film')){
  if(e.intersectionRatio>=.25){
   e.target.classList.add('cue');
   io.unobserve(e.target);
  }
  return;
 }
 if(e.intersectionRatio>=.55||e.target.id==='about'&&e.isIntersecting)e.target.classList.add('cue');
 else if(e.boundingClientRect.top>=innerHeight)e.target.classList.remove('cue')
}),{threshold:[0,.25,.55]});
document.querySelectorAll('.project, #about, .inter, .processGrid, #contact').forEach(el=>io.observe(el));
const mark=document.querySelector('.mark');
let last=0;
mark.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||document.documentElement.classList.contains('still')||performance.now()-last<43)return;
 last=performance.now();
 const r=mark.getBoundingClientRect();
 for(let i=0;i<3;i++){
 const s=document.createElement('span'); s.className='dab';s.setAttribute('aria-hidden','true');
 s.style.cssText='left:'+Math.round((e.clientX-r.x)/7)*7+'px;top:'+Math.round((e.clientY-r.y)/7)*7+'px;background:'+['#ffe49a','#f64c30','#88feff'][i];mark.append(s);
 s.animate([{transform:'translate(0)'},{transform:'translate('+Math.round(Math.random()*10-5)*7+'px,'+(-Math.round(Math.random()*9)*7)+'px) scale(0)'}],{duration:500,easing:'steps(7)'}).onfinish=()=>s.remove();
 }
});
})();

;(()=>{
 const fitTitle=()=>{
  const title=document.querySelector('#deck .motion h3');
  const style=getComputedStyle(title);
  const available=title.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
  const range=document.createRange();range.selectNodeContents(title);
  title.style.scale='none';
  const width=range.getBoundingClientRect().width;
  if(width>available&&available>0)title.style.scale=(available/width)+' 1'
 };
 for(const name of ['Cool','Bit'])document.fonts.load('16px '+name).then(fonts=>{if(!fonts.length)document.body.classList.add('no'+name)},()=>document.body.classList.add('no'+name));
 document.fonts.ready.then(fitTitle);
 new ResizeObserver(fitTitle).observe(document.querySelector('#deck .motion h3'))
})();
