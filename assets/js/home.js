M.ready(()=>{
const D=MERROR;
M.chrome('',true);
document.getElementById('hero-ph').insertAdjacentHTML('beforeend','<img src="assets/img/hero.jpg" alt="MERROR editorial" onload="this.parentNode.classList.add(\'has-img\')" onerror="M.miss(\'hero\',this)">');
document.getElementById('tick').innerHTML=Array(8).fill('<span>Recognise</span><b>✦</b><span>Reflect</span><b>✦</b><span>Own</span><b>✦</b><span>Reveal</span><b>✦</b>').join('');

// Mood Mirror: pulls looks straight from the occasion data so text always matches the photo
const occ=id=>D.occasions.find(o=>o.id===id);
const moods=[['Boss Mode','office',0],['Soft Launch','brunch',1],['Main Character','party',1],['Off-Duty Rebel','street',1],['Festive Feels','festive',0],['Wanderlust','travel',1]].map(([n,o,i])=>({n,occ:occ(o),l:occ(o).looks[i]}));
let mi=0;
const mc=document.getElementById('moodchips'),mt=document.getElementById('moodtext'),mm=document.getElementById('moodimg');
const drawM=()=>{
  const m=moods[mi];
  mc.innerHTML=moods.map((x,i)=>`<button class="chip ${i===mi?'on':''}" data-i="${i}">${x.n}</button>`).join('');
  mt.innerHTML=`<div class="fade"><p class="tag">${m.occ.name}</p><h3 class="h2" style="margin:.4rem 0 .6rem">${m.l.title}</h3><p style="color:rgba(248,243,234,.78);max-width:46ch">${m.l.desc}</p>
   <ul class="mood-pcs">${m.l.pieces.slice(0,4).map(p=>`<li>${p}</li>`).join('')}</ul>
   <div style="display:flex;gap:1.4rem;flex-wrap:wrap;align-items:center;margin-top:1.6rem"><a class="btn light" href="outfit-oclock.html?occ=${m.occ.id}#occasions">See this look →</a><a class="link" href="style-me-up.html#palette" style="color:var(--ivory)">Decode your undertone</a><a class="link" href="style-me-up.html#stylist" style="color:var(--ivory)">Try AI stylist</a></div></div>`;
  mm.innerHTML=`<div class="fade mood-photo">${M.ph(m.l,'r45')}<span class="mood-tag">${m.n}</span></div>`;
};
mc.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;mi=+b.dataset.i;drawM();track('mood_select',{mood:moods[mi].n})};
drawM();

document.getElementById('dayrow').innerHTML=D.week.map((w,i)=>`<a href="outfit-oclock.html?day=${i}#week"><div class="d">${w.d.slice(0,3)}</div><div class="t">${w.t}</div></a>`).join('');
document.getElementById('occchips').innerHTML=D.occasions.map(o=>`<a class="chip" href="outfit-oclock.html?occ=${o.id}#occasions">${o.name}</a>`).join('');
document.getElementById('nlmount').outerHTML=M.newsletterBlock();
M.newsletter();M.reveal();
});
