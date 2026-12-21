(()=>{
const root=document.documentElement,$=(s,c=document)=>[...c.querySelectorAll(s)];
// theme: saved choice > OS preference
const saved=localStorage.getItem('tiq-theme');
root.classList.toggle('dark',saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
document.addEventListener('click',e=>{if(e.target.closest('.theme')){const d=root.classList.toggle('dark');localStorage.setItem('tiq-theme',d?'dark':'light');document.dispatchEvent(new Event('themechange'))}});
// word split for scrubbed text
$('[data-scrub]').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="w${/^\*/.test(w)?' hl':''}">${w.replace(/^\*/,'').replace(/\*$/,'')}</span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$('.reveal').forEach(el=>io.observe(el));
// counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const t=+e.target.dataset.count,s=performance.now();(function f(n){const k=Math.min(1,(n-s)/1400);e.target.textContent=Math.round(t*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(s)}));
$('[data-count]').forEach(el=>cio.observe(el));
// scroll engine
const nav=$('.nav')[0],bar=$('.bar')[0],scenes=$('[data-scene]'),scrubs=$('[data-scrub]');
function tick(){
 const vh=innerHeight,y=scrollY;
 nav&&nav.classList.toggle('stuck',y>40);
 bar&&bar.style.setProperty('--sp',y/Math.max(1,document.body.scrollHeight-vh));
 scenes.forEach(s=>{const r=s.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-vh)));s.style.setProperty('--p',p.toFixed(4));
  const ch=$('[data-chap]',s);if(ch.length){ch.forEach(c=>{if(c._ix===undefined)c._ix=[...c.parentElement.children].filter(x=>x.hasAttribute('data-chap')).indexOf(c)});const n=Math.max(...ch.map(c=>c._ix))+1,i=Math.min(n-1,Math.floor(p*n));ch.forEach(c=>c.classList.toggle('active',c._ix===i));s.style.setProperty('--i',i)}});
 scrubs.forEach(el=>{const r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.45))),w=$('.w',el),n=Math.floor(p*w.length*1.05);w.forEach((x,i)=>x.classList.toggle('on',i<n))});
 document.dispatchEvent(new CustomEvent('tiqscroll',{detail:{y}}));
}
let q=0;addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(()=>{q=0;tick()})},{passive:true});addEventListener('resize',tick);tick();
})();
