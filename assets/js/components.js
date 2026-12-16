/* MERROR — shared components */
(function(){
const D=window.MERROR;
const M=window.M={};
const missing=new Set();
const star='<svg class="ph-s" viewBox="0 0 24 24"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>';
M.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* Image slot: shows assets/img/<key>.jpg if it exists, otherwise a tonal placeholder. */
M.ph=(o,ratio='r34',cls='')=>{
  const cap=o.cap||o.title||o.l||'';
  const a=o.a||'#d6c3a8',b=o.b||'#7a6350';
  return `<div class="ph ${ratio} ${cls}" style="--a:${a};--b:${b}">${star}<div class="cap"><span>${M.esc(cap)}</span></div>`+
   (o.img?`<img src="assets/img/${o.img}.jpg" alt="${M.esc(cap)}" loading="lazy" onload="this.parentNode.classList.add('has-img')" onerror="M.miss('${o.img}',this)">`:'')+`</div>`;
};
M.miss=(k,el)=>{missing.add(k);el.remove();};
window.addEventListener('load',()=>setTimeout(()=>{if(missing.size)console.info('[MERROR] '+missing.size+' image slots are showing placeholders. Add these files to assets/img/:\n'+[...missing].map(k=>k+'.jpg').join('\n'))},1200));
M.price=n=>'₹'+n.toLocaleString('en-IN');
M.shopList=(ids,title='Shop the look')=>{
  const items=D.shop(ids);if(!items.length)return'';
  return `<div class="shop-h"><span class="eyebrow">${title}</span><span class="small">Opens retailer</span></div>
  <div class="shop">${items.map(p=>`<a href="${p.url}" target="_blank" rel="noopener noreferrer"><span><b>${M.esc(p.name)}</b><small>${p.retailer}</small></span><span class="pr">~${M.price(p.price)}</span><span class="go">↗</span></a>`).join('')}</div>`;
};
M.swatches=list=>`<div class="swatches">${list.map(c=>`<div class="sw" style="background:${c.h}"><span>${c.n}</span></div>`).join('')}</div>`;

const ico={
 search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
 menu:'<svg viewBox="0 0 24 24"><path d="M3 8h18M3 16h18"/></svg>',
 close:'<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>'
};
/* Social links: replace each url with your real profile (leave '' to keep the icon inactive). */
M.social=[
 {n:'Instagram',url:'https://www.instagram.com/merror.me',d:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>'},
 {n:'YouTube',url:'https://www.youtube.com/@MERRORme',d:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.500v5l4.500-2.500z" fill="currentColor"/>'}
];
M.socialHTML=()=>`<ul class="social" aria-label="Social media">${M.social.map(s=>`<li><a href="${s.url||'#'}" ${s.url?'target="_blank" rel="noopener noreferrer"':'onclick="return false" title="Link coming soon"'} aria-label="MERROR on ${s.n}"><svg viewBox="0 0 24 24">${s.d}</svg></a></li>`).join('')}</ul>`;
const nav=[['whats-poppin.html',"What's Poppin'"],['outfit-oclock.html',"Outfit O'Clock"],['style-me-up.html','Style Me Up']];
M.chrome=function(active,home){
  const h=document.getElementById('site-header');
  h.outerHTML=`<header class="hdr ${home?'home-top':''}" id="hdr"><div class="wrap hdr-in">
   <a class="brand" href="index.html" aria-label="MERROR home">MERROR<img class="lg-dark" src="assets/img/brand/merror-logo-dark.png" alt=""><img class="lg-light" src="assets/img/brand/merror-logo-light.png" alt=""></a>
   <nav class="nav" aria-label="Primary">${nav.map(n=>`<a href="${n[0]}" class="${active===n[0]?'on':''}">${n[1]}</a>`).join('')}</nav>
   <div class="hdr-tools"><button class="ico" id="sbtn" aria-label="Search">${ico.search}</button><button class="ico burger" id="mbtn" aria-label="Menu">${ico.menu}</button></div></div></header>
  <div class="mmenu" id="mmenu"><div class="mmenu-top"><a class="brand" href="index.html" aria-label="MERROR home">MERROR<img class="lg-dark" src="assets/img/brand/merror-logo-dark.png" alt=""><img class="lg-light" src="assets/img/brand/merror-logo-light.png" alt=""></a><button class="ico" id="mclose" aria-label="Close menu">${ico.close}</button></div>
   <nav>${nav.map((n,i)=>`<a href="${n[0]}"><span>0${i+1}</span>${n[1]}</a>`).join('')}</nav><p>Recognise · Reflect · Own · Reveal</p></div>
  <div class="search" id="search" role="dialog" aria-label="Search"><button class="ico sclose" id="sclose" aria-label="Close search">${ico.close}</button>
   <div class="search-in"><p class="eyebrow red">Search MERROR</p><input id="sq" type="search" placeholder="Try: blazer, denim, quiz…" autocomplete="off"><div class="sres" id="sres"></div></div></div>`;
  document.getElementById('site-footer').outerHTML=`<footer class="ftr"><div class="wrap">
   <div class="ftr-top"><div><img class="logo" src="assets/img/brand/merror-logo-light.png" alt="MERROR — your personal styling platform"><p style="max-width:34ch;color:rgba(248,243,234,.7);margin-top:1rem">ME is the focus. RROR is the journey: Recognise. Reflect. Own. Reveal.</p><h5 style="margin-top:1.8rem">Follow MERROR</h5>${M.socialHTML()}</div>
    <div><h5>Explore</h5><ul>${nav.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
    <div><h5>Inside</h5><ul><li><a href="whats-poppin.html#trend-radar">Trend Radar</a></li><li><a href="whats-poppin.html#buzz">Fashion Buzz</a></li><li><a href="outfit-oclock.html#capsule">Capsule Wardrobe</a></li><li><a href="outfit-oclock.html#palette-match">Colour Match</a></li><li><a href="outfit-oclock.html#aesthetic">Aesthetic Quiz</a></li><li><a href="outfit-oclock.html#finder">What's the Occasion?</a></li></ul></div>
    <div><h5>Studio</h5><ul><li><a href="style-me-up.html#palette">UnderTone Decode</a></li><li><a href="style-me-up.html#stylist">AI Stylist</a></li><li><a href="index.html#newsletter">Newsletter</a></li></ul></div></div>
   <div class="ftr-bot"><span>© <span id="yr"></span> MERROR · Your personal styling platform</span><span>Shopping links open external retailers</span></div></div></footer>`;
  document.getElementById('yr').textContent=new Date().getFullYear();
  const hdr=document.getElementById('hdr');
  if(home){const f=()=>hdr.classList.toggle('scrolled',scrollY>60);f();addEventListener('scroll',f,{passive:true});}
  const mm=document.getElementById('mmenu'),sr=document.getElementById('search'),sq=document.getElementById('sq');
  const tg=(el,on)=>{el.classList.toggle('open',on);document.body.style.overflow=on?'hidden':''};
  document.getElementById('mbtn').onclick=()=>tg(mm,true);
  document.getElementById('mclose').onclick=()=>tg(mm,false);
  mm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>tg(mm,false)));
  document.getElementById('sbtn').onclick=()=>{tg(sr,true);setTimeout(()=>sq.focus(),50)};
  document.getElementById('sclose').onclick=()=>tg(sr,false);
  addEventListener('keydown',e=>{if(e.key==='Escape'){tg(sr,false);tg(mm,false)}});
  sq.oninput=()=>{
    const q=sq.value.trim().toLowerCase(),out=document.getElementById('sres');
    if(q.length<2){out.innerHTML='<p class="small">Start typing to search trends, looks, quiz and more.</p>';return}
    const r=D.index.filter(i=>(i.t+' '+i.x+' '+i.k).toLowerCase().includes(q)).slice(0,10);
    out.innerHTML=r.length?r.map(i=>`<a href="${i.u}"><b>${M.esc(i.t)}</b><span class="eyebrow">${M.esc(i.k)}</span></a>`).join(''):'<p class="small">No matches yet. Try "denim", "office" or "winter".</p>';
    out.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>tg(sr,false)));
  };
  sq.oninput();
  // Silently pre-warm What's Poppin' news & Trend Radar actress images during idle time on other pages
  if(!document.getElementById('tr-live')&&/^https?:$/i.test(location.protocol)){
    const runWarm=()=>{
      try{
        const c=JSON.parse(localStorage.getItem('merror_wp_live_news_v1')||'null');
        const ic=JSON.parse(localStorage.getItem('merror_wp_actress_img_cache_v6')||'null');
        if(c&&Array.isArray(c.raw)&&(Date.now()-(c.fetchedAt||0))<120000&&ic&&Object.keys(ic).length>=3)return;
      }catch(e){}
      const s=document.createElement('script');s.src='assets/js/news-feed.js';s.defer=true;document.body.appendChild(s);
    };
    const scheduleWarm=()=>('requestIdleCallback' in window?requestIdleCallback(runWarm,{timeout:2500}):setTimeout(runWarm,1500));
    document.readyState==='complete'?scheduleWarm():window.addEventListener('load',scheduleWarm,{once:true});
  }
};
M.reveal=function(root=document){
  const els=root.querySelectorAll('.rv:not(.in)');
  document.documentElement.classList.add('js-rv');setTimeout(()=>root.querySelectorAll('.rv:not(.in)').forEach(e=>{if(e.getBoundingClientRect().top<innerHeight*1.2)e.classList.add('in')}),1500);
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  els.forEach(e=>io.observe(e));
};
M.subnav=function(){
  const links=[...document.querySelectorAll('.subnav a')];if(!links.length)return;
  const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const f=()=>{let cur=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<180)cur=i});links.forEach((a,i)=>a.classList.toggle('on',i===cur))};
  f();addEventListener('scroll',f,{passive:true});
};
/* Sign-ups are collected by Netlify Forms (the matching hidden form is in index.html). */
M.newsletter=function(){
  const f=document.getElementById('nl');if(!f)return;
  const msg=f.parentNode.appendChild(Object.assign(document.createElement('p'),{className:'lede'}));
  msg.setAttribute('role','status');msg.style.marginTop='1rem';
  f.onsubmit=async e=>{
    e.preventDefault();
    const btn=f.querySelector('button');btn.disabled=true;msg.textContent='';
    try{
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f))});
      if(!r.ok)throw new Error(r.status);
      window.track&&track('newsletter_signup');
      msg.remove();f.outerHTML='<p class="h3 it" role="status">Thank you. You\'re on the list.</p>';
    }catch(err){btn.disabled=false;msg.textContent='Sorry, that didn\'t go through. Please try again.'}
  };
};
M.ready=function(fn){document.readyState!=='loading'?fn():document.addEventListener('DOMContentLoaded',fn)};
M.newsletterBlock=()=>`<section class="sec burg" id="newsletter"><div class="wrap news"><div><p class="eyebrow kicker">The Weekly Reveal</p><h2 class="h2 mt1">One email. <em class="it">Five looks.</em> Zero noise.</h2></div>
 <div><p class="lede" style="margin-bottom:1.6rem">Trends, launches and styling ideas, delivered every Friday.</p><form id="nl"><input type="hidden" name="form-name" value="newsletter"><input type="email" name="email" required placeholder="Your email address" aria-label="Email address"><button>Subscribe →</button></form></div></div></section>`;
})();
