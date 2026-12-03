(function(){
 const root=document.documentElement,key='novacore-theme';
 function applyTheme(theme){root.classList.toggle('dark',theme==='dark');document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.content=theme==='dark'?'#07111f':'#ffffff')}
 try{const saved=localStorage.getItem(key);applyTheme(saved||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))}catch(e){}
 document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{const t=root.classList.contains('dark')?'light':'dark';applyTheme(t);try{localStorage.setItem(key,t)}catch(e){}}));
  const header=document.querySelector('.site-header');let lastY=scrollY;
  addEventListener('scroll',()=>{if(header){header.classList.toggle('scrolled',scrollY>10);if(matchMedia('(max-width:900px)').matches)header.style.transform=scrollY>lastY&&scrollY>160?'translateY(-100%)':'translateY(0)'}lastY=scrollY},{passive:true});
  const menu=document.querySelector('.mobile-menu'),open=document.querySelector('[data-menu-open]'),close=document.querySelector('[data-menu-close]');
  let previous;
  function setMenu(on){if(!menu)return;menu.classList.toggle('open',on);menu.setAttribute('aria-hidden',String(!on));document.body.classList.toggle('drawer-open',on);if(on){previous=document.activeElement;close&&close.focus()}else if(previous)previous.focus()}
  open&&open.addEventListener('click',()=>setMenu(true));close&&close.addEventListener('click',()=>setMenu(false));
  menu&&menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
  const observer='IntersectionObserver'in window?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.12}):null;
  document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
  const rotating=document.querySelector('[data-rotating]');
  if(rotating&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const p=['AI for health, farms, banks, schools','AI for hotels, logistics, law and public services','AI for text, speech, images and data'];let i=0;setInterval(()=>{rotating.style.opacity='0';setTimeout(()=>{i=(i+1)%p.length;rotating.textContent=p[i];rotating.style.opacity='1'},250)},4000)}
 });
})();
