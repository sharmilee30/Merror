M.ready(()=>{
const D=MERROR,$=id=>document.getElementById(id);
M.chrome('style-me-up.html');

/* ---------- i. QUIZ ---------- */
const qb=$('qbox');let qi=0,ans=[],scores={};
const drawQ=()=>{
  if(qi>=D.quiz.length)return drawResult();
  const q=D.quiz[qi];
  qb.innerHTML=`<div class="fade"><div class="qprog">${D.quiz.map((_,i)=>`<i class="${i<qi?'done':i===qi?'cur':''}"></i>`).join('')}</div>
   <p class="eyebrow" style="color:var(--beige)">Question ${qi+1} of ${D.quiz.length}</p><h3 class="h1" style="margin-top:.6rem">${q.q}</h3><p class="lede" style="margin-top:.5rem">${q.hint}</p>
   <div class="qopts">${q.opts.map((o,i)=>`<button class="qopt" data-i="${i}">${M.ph(o,'r45')}<span>${o.l}</span></button>`).join('')}</div>
   <div class="qnav"><button id="qback" ${qi?'':'disabled style="visibility:hidden"'}>← Back</button><button id="qrestart">Restart</button></div></div>`;
};
qb.onclick=e=>{
  const o=e.target.closest('.qopt');
  if(o){ans[qi]=+o.dataset.i;qi++;drawQ();qb.scrollIntoView({block:'nearest'});return}
  if(e.target.id==='qback'){qi=Math.max(0,qi-1);ans.length=qi;drawQ()}
  if(e.target.id==='qrestart'){qi=0;ans=[];drawQ()}
};
function drawResult(){
  scores={};ans.forEach((a,i)=>{const s=D.quiz[i].opts[a].s;for(const k in s)scores[k]=(scores[k]||0)+s[k]});
  const r=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const S=D.S[r[0][0]],second=r[1]&&r[1][1]>=r[0][1]*.6?D.S[r[1][0]]:null;
  track('quiz_complete',{style:S.name});
  qb.innerHTML=`<div class="res fade"><div><p class="eyebrow" style="color:var(--beige)">Your style identity</p><h2 style="margin-top:.8rem">${S.name}</h2><p class="h3 it" style="margin-top:1rem">${S.tag}</p>
   ${second?`<div class="blend"><span>With a touch of ${second.name}</span></div>`:''}
   <p class="lede" style="margin-top:1.4rem">${S.desc}</p>
   <div class="mt3" style="display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem"><button class="btn light" id="qagain">Retake quiz</button><a class="btn light" href="#stylist">Style a piece →</a></div></div>
  <div><h5 style="margin-top:0">Recommended outfits</h5><div class="res-looks">${S.outfits.map((o,i)=>`<div>${M.ph({title:o[0],a:S.col[i][1],b:S.col[(i+2)%5][1]},'r34')}<h4>${o[0]}</h4><p>${o[1]}</p></div>`).join('')}</div>
   <h5>Suggested colours</h5><div class="dot-sw">${S.col.map(c=>`<div style="background:${c[1]}"><span>${c[0]}</span></div>`).join('')}</div>
   <h5>Wardrobe essentials</h5><ul class="ess">${S.ess.map(e=>`<li>${e}</li>`).join('')}</ul>
   ${M.shopList(S.shop,'Start your edit')}</div></div>`;
  qb.querySelector('.shop')?.classList.add('inv');
  $('qagain').onclick=()=>{qi=0;ans=[];drawQ()};
}
drawQ();

/* ---------- ii. STYLIST (demo) ---------- */
const msgs=$('msgs'),tc=$('typechips'),oc=$('occchips2'),up=$('uprev');
let img=null,type=null,occ='';
const occs=[['','Any'],['office','Office'],['college','College'],['party','Party'],['date','Date'],['travel','Travel'],['festive','Festive']];
tc.innerHTML=Object.entries(D.stylist).map(([k,v])=>`<button class="chip" data-k="${k}">${v.label}</button>`).join('');
oc.innerHTML=occs.map(o=>`<button class="chip ${o[0]===''?'on':''}" data-o="${o[0]}">${o[1]}</button>`).join('');
tc.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;type=type===b.dataset.k?null:b.dataset.k;tc.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.k===type))};
oc.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;occ=b.dataset.o;oc.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.o===occ))};
const botSay=h=>{const d=document.createElement('div');d.className='msg bot';d.innerHTML=h;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};
botSay(`<span class="who">Merror Stylist · Demo</span>Hi! Upload a piece from your wardrobe, tell me what it is, and I'll suggest ways to wear it. <span class="small">(I style from the item type you pick. I can't see your photo yet.)</span>`);
const setImg=f=>{if(!f||!f.type.startsWith('image/'))return;if(img)URL.revokeObjectURL(img.url);img={url:URL.createObjectURL(f),file:f};drawPrev()};
const drawPrev=()=>{up.innerHTML=img?`<div class="up-prev"><img src="${img.url}" alt="Uploaded item preview"><span>Photo ready. Choose what it is below.</span><button type="button" id="rmimg">Remove</button></div>`:''};
up.onclick=e=>{if(e.target.id==='rmimg'){URL.revokeObjectURL(img.url);img=null;drawPrev()}};
$('file').onchange=e=>setImg(e.target.files[0]);
const drop=$('drop');
['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
drop.addEventListener('drop',e=>setImg(e.dataTransfer.files[0]));
const guess=t=>{t=t.toLowerCase();const m={jeans:/jean|denim/,trousers:/trouser|pant|chino|cargo/,shirt:/shirt|button/,tee:/tee|t-shirt|top|tank|tshirt/,dress:/dress|gown/,blazer:/blazer/,jacket:/jacket|coat|hoodie|bomber/,skirt:/skirt/,sneakers:/sneaker|shoe|trainer/,kurta:/kurta|kurti/};for(const k in m)if(m[k].test(t))return k;return null};
function render(t,o,resp){
  const R=resp||D.stylist[t];
  return `<span class="who">Merror Stylist · ${resp?'Live':'Demo'}</span>Here are ideas for your <b style="font-weight:500">${(R.label||D.stylist[t].label).toLowerCase()}</b>${o?` — ${D.occNote[o]}`:'.'}
  <h4>How to style it</h4><ol>${R.looks.map(l=>`<li><b style="font-weight:500">${M.esc(l[0])}</b><br><span class="small">${M.esc(l[1])}</span></li>`).join('')}</ol>
  <h4>Complete the look</h4><dl class="acc">${Object.entries(R.acc).map(([k,v])=>`<dt>${k}</dt><dd>${M.esc(v)}</dd>`).join('')}</dl>
  ${R.productsRaw?'':M.shopList(R.shop,'Shop the suggestions')}`;
}
async function send(text){
  const t=type||guess(text||'');
  if(!t&&!window.MERROR_CONFIG?.aiEndpoint){botSay(`<span class="who">Merror Stylist · Demo</span>Tell me what the item is. Tap a type below (e.g. Jeans, Blazer, Dress) or type it, and I'll style it.`);return}
  track('stylist_message',{item:t||'unknown',occasion:occ||'any',photo:!!img});
  const me=document.createElement('div');me.className='msg me';
  me.innerHTML=(img?`<img src="${img.url}" alt="Your upload">`:'')+`<div>${M.esc(text||('Style my '+D.stylist[t].label.toLowerCase()))}${occ?`<br><small style="opacity:.7">Occasion: ${occs.find(o=>o[0]===occ)[1]}</small>`:''}</div>`;
  msgs.appendChild(me);
  const th=botSay('<span class="dots-t"><span></span><span></span><span></span></span>');msgs.scrollTop=msgs.scrollHeight;
  const cfg=window.MERROR_CONFIG||{};
  if(cfg.aiEndpoint){
    try{
      const fd=new FormData();if(img)fd.append('image',img.file);fd.append('occasion',occ);fd.append('item',t||'');fd.append('message',text||'');
      const r=await fetch(cfg.aiEndpoint,{method:'POST',body:fd});if(!r.ok)throw 0;const j=await r.json();
      th.innerHTML=`<span class="who">Merror Stylist · Live</span>${M.esc(j.summary||'')}<h4>How to style it</h4><ol>${(j.looks||[]).map(l=>`<li><b style="font-weight:500">${M.esc(l.title)}</b><br><span class="small">${M.esc(l.desc)}</span></li>`).join('')}</ol>
       <h4>Complete the look</h4><dl class="acc">${Object.entries(j.accessories||{}).map(([k,v])=>`<dt>${M.esc(k)}</dt><dd>${M.esc(v)}</dd>`).join('')}</dl>
       <div class="shop">${(j.products||[]).filter(p=>/^https?:/.test(p.url)).map(p=>`<a href="${M.esc(p.url)}" target="_blank" rel="noopener noreferrer"><span><b>${M.esc(p.name)}</b><small>${M.esc(p.retailer||'')}</small></span><span class="pr">${p.price?M.esc(p.price):''}</span><span class="go">↗</span></a>`).join('')}</div>`;
    }catch(e){th.innerHTML='<span class="who">Merror Stylist</span>Sorry, the styling service is unavailable right now. Please try again.'}
  }else{
    setTimeout(()=>{th.innerHTML=render(t,occ);msgs.scrollTop=msgs.scrollHeight},900);
  }
  $('ctext').value='';
}
$('cform').onsubmit=e=>{e.preventDefault();send($('ctext').value.trim())};

/* ---------- iii. PALETTE ---------- */
let und=null,selSw=0,depth='';
const pr=$('pres'),pdrop=$('pdrop'),pf=$('pfile');
function analyse(url){
  const im=new Image();
  im.onload=()=>{
    try{
      const c=document.createElement('canvas'),w=64,h=Math.round(64*im.height/im.width)||64;c.width=w;c.height=h;
      const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,w,h);
      const d=x.getImageData(Math.round(w*.3),Math.round(h*.25),Math.round(w*.4),Math.round(h*.4)).data;
      let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}
      r/=n;g/=n;b/=n;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/510;
      let hue=0;if(mx!==mn){const dl=mx-mn;hue=mx===r?((g-b)/dl)%6:mx===g?(b-r)/dl+2:(r-g)/dl+4;hue=(hue*60+360)%360}
      und=hue>=27?'warm':hue<=16?'cool':'neutral';depth=l<.33?'deeper':l<.6?'medium':'lighter';
    }catch(e){und='neutral';depth=''}
    selSw=0;drawP(url);track('palette_upload',{undertone:und});
  };
  im.src=url;
}
pf.onchange=e=>{const f=e.target.files[0];if(f&&f.type.startsWith('image/'))analyse(URL.createObjectURL(f))};
['dragover','dragenter'].forEach(ev=>pdrop.addEventListener(ev,e=>{e.preventDefault();pdrop.classList.add('over')}));
['dragleave','drop'].forEach(ev=>pdrop.addEventListener(ev,e=>{e.preventDefault();pdrop.classList.remove('over')}));
pdrop.addEventListener('drop',e=>{const f=e.dataTransfer.files[0];if(f&&f.type.startsWith('image/'))analyse(URL.createObjectURL(f))});
let photoUrl=null;
function drawP(url){
  if(url){photoUrl=url;$('pphoto').innerHTML=`<div class="pal-photo"><img src="${url}" alt="Your uploaded photo"></div><label class="link mt2" style="margin-top:1rem;cursor:pointer">Use a different photo<input type="file" id="pfile2" accept="image/*" class="sr"></label>`;$('pfile2').onchange=e=>{const f=e.target.files[0];if(f&&f.type.startsWith('image/'))analyse(URL.createObjectURL(f))}}
  const P=D.palettes[und||'warm'],sw=P.best[selSw];
  const others=[P.best[(selSw+3)%8],P.best[(selSw+5)%8],P.best[(selSw+1)%8]];
  pr.innerHTML=`<div class="fade"><p class="eyebrow red">${photoUrl?'Illustrative result · not a professional analysis':'Explore a palette'}</p>
   <h3 class="h1" style="margin:.5rem 0">${P.name}</h3>${photoUrl&&depth?`<p class="small">Average tone in your photo reads as <b style="font-weight:500">${depth}</b>. Results vary with lighting.</p>`:''}
   <p class="lede" style="margin-top:.6rem">${P.desc}</p>
   <div class="under" role="group" aria-label="Undertone">${['warm','neutral','cool'].map(u=>`<button data-u="${u}" class="${(und||'warm')===u?'on':''}">${u}</button>`).join('')}</div>
   <p class="eyebrow mt2" style="margin-top:2rem">Your best colours: tap one</p>
   <div class="pal-sw mt1">${P.best.map((c,i)=>`<button data-i="${i}" class="${i===selSw?'on':''}" style="background:${c[1]}"><span>${c[0]}</span></button>`).join('')}</div>
   <div class="mt3" style="margin-top:2.4rem"><p class="eyebrow red">Wearing ${sw[0]}</p>
    <div class="pairs">${others.map(o=>`<div><div class="strip"><i style="background:${sw[1]}"></i><i style="background:${o[1]}"></i></div><h4>${sw[0]} + ${o[0]}</h4></div>`).join('')}</div></div>
   <div class="mt3" style="margin-top:2rem"><p class="eyebrow red">Complementary combinations</p><div class="pairs">${P.combos.map(c=>`<div><div class="strip">${c[1].map(h=>`<i style="background:${h}"></i>`).join('')}</div><h4>${c[0]}</h4></div>`).join('')}</div></div>
   <div class="g12 mt3" style="margin-top:2rem;align-items:start"><div class="c6"><p class="eyebrow red">Outfit inspiration</p><ul class="dots mt1">${P.outfits.map(o=>`<li>${o}</li>`).join('')}<li>${sw[0]} top with neutral trousers and white sneakers</li></ul></div>
    <div class="c6"><p class="eyebrow red">Go easy on</p><div class="strip" style="margin-top:.6rem">${P.avoid.map(c=>`<i style="background:${c[1]}" title="${c[0]}"></i>`).join('')}</div><p class="small">${P.avoid.map(c=>c[0]).join(', ')}</p></div></div></div>`;
}
pr.onclick=e=>{const u=e.target.closest('[data-u]'),s=e.target.closest('.pal-sw button');if(u){und=u.dataset.u;selSw=0;drawP()}if(s){selSw=+s.dataset.i;drawP()}};
drawP();

$('nlmount').outerHTML=M.newsletterBlock();M.newsletter();M.reveal();M.subnav();
if(location.hash)setTimeout(()=>document.querySelector(location.hash)?.scrollIntoView(),60);
});
