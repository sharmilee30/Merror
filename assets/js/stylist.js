/* Photo stylist chat on style-me-up.html. Talks to netlify/functions/stylist.js. */
M.ready(()=>{
  const $=id=>document.getElementById(id);
  const msgs=$('st-msgs'); if(!msgs) return;
  const OCC=[['','Any'],['office','Office'],['college','College'],['party','Party'],['date','Date'],['travel','Travel'],['festive','Festive']];
  let img=null, occ='', busy=false;

  const say=(cls,html)=>{const d=document.createElement('div');d.className='msg '+cls;d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d};
  const who='<span class="who">Merror Stylist</span>';
  say('bot',who+'Hi! Upload a photo of a piece or an outfit, pick an occasion if you like, and press send.');

  $('st-occ').innerHTML=OCC.map(o=>`<button type="button" class="chip ${o[0]===''?'on':''}" data-o="${o[0]}">${o[1]}</button>`).join('');
  $('st-occ').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;occ=b.dataset.o;$('st-occ').querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b))};

  /* Shrink the photo in the browser so it uploads quickly. Also strips location data stored in the file. */
  const shrink=file=>new Promise((ok,fail)=>{
    const url=URL.createObjectURL(file), el=new Image();
    el.onload=()=>{
      const k=Math.min(1,1024/Math.max(el.width,el.height)), c=document.createElement('canvas');
      c.width=Math.round(el.width*k); c.height=Math.round(el.height*k);
      c.getContext('2d').drawImage(el,0,0,c.width,c.height);
      URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg',.82));
    };
    el.onerror=()=>{URL.revokeObjectURL(url);fail()};
    el.src=url;
  });
  const preview=()=>{$('st-prev').innerHTML=img?`<div class="up-prev"><img src="${img}" alt="Your photo"><span>Photo ready. Press send.</span><button type="button" id="st-rm">Remove</button></div>`:''};
  const setImg=async f=>{
    if(!f||!f.type.startsWith('image/'))return;
    try{img=await shrink(f);preview()}catch(e){say('bot',who+'I couldn\'t read that photo. Try a JPG or PNG.')}
  };
  $('st-prev').onclick=e=>{if(e.target.id==='st-rm'){img=null;$('st-file').value='';preview()}};
  $('st-file').onchange=e=>setImg(e.target.files[0]);
  const drop=$('st-drop');
  ['dragover','dragenter'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('over')}));
  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('over')}));
  drop.addEventListener('drop',e=>setImg(e.dataTransfer.files[0]));

  /* Camera: the live picture stays on the device; only a captured photo is sent, and only on "send". */
  let stream=null, facing='environment', opening=0;
  const video=$('st-video'), camMsg=$('st-cam-msg');
  const stopCam=()=>{opening++;if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null};
  const closeCam=()=>{stopCam();$('st-cam').hidden=true;$('st-cam-open').hidden=false};
  const openCam=async()=>{
    stopCam(); const mine=opening; camMsg.textContent='';
    try{
      const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing},audio:false});
      if(mine!==opening){s.getTracks().forEach(t=>t.stop());return} // cancelled while waiting for permission
      stream=s; video.srcObject=s; $('st-cam').hidden=false; $('st-cam-open').hidden=true;
    }catch(e){
      closeCam();
      camMsg.textContent=e&&e.name==='NotAllowedError'?'Camera access was blocked. Allow it in your browser, or upload a photo instead.':'No camera is available. Please upload a photo instead.';
    }
  };
  $('st-cam-open').onclick=openCam;
  $('st-cam-close').onclick=closeCam;
  $('st-cam-flip').onclick=()=>{facing=facing==='user'?'environment':'user';openCam()};
  $('st-cam-snap').onclick=()=>{
    if(!video.videoWidth)return;
    const k=Math.min(1,1024/Math.max(video.videoWidth,video.videoHeight)), c=document.createElement('canvas');
    c.width=Math.round(video.videoWidth*k); c.height=Math.round(video.videoHeight*k);
    c.getContext('2d').drawImage(video,0,0,c.width,c.height);
    img=c.toDataURL('image/jpeg',.82); closeCam(); preview();
  };
  addEventListener('pagehide',closeCam);

  const answer=j=>{
    const looks=(j.looks||[]).map(l=>`<li><b style="font-weight:500">${M.esc(l.title||'')}</b><br><span class="small">${M.esc(l.desc||'')}</span></li>`).join('');
    const acc=Object.entries(j.accessories||{}).map(([k,v])=>`<dt>${M.esc(k)}</dt><dd>${M.esc(String(v))}</dd>`).join('');
    const prods=(j.products||[]).filter(p=>p&&p.search).map(p=>`<a href="https://www.myntra.com/${encodeURIComponent(String(p.search).trim().replace(/\s+/g,'-'))}" target="_blank" rel="noopener noreferrer"><span><b>${M.esc(p.name||p.search)}</b><small>Search on Myntra</small></span><span class="go">↗</span></a>`).join('');
    return who+M.esc(j.summary||'')+(looks?`<h4>How to style it</h4><ol>${looks}</ol>`:'')+(acc?`<h4>Complete the look</h4><dl class="acc">${acc}</dl>`:'')+(prods?`<div class="shop">${prods}</div>`:'');
  };

  $('st-form').onsubmit=async e=>{
    e.preventDefault();
    const text=$('st-text').value.trim();
    if(busy) return;
    if(!img&&!text){say('bot',who+'Add a photo or type a question first.');return}
    busy=true;
    say('me',(img?`<img src="${img}" alt="Your upload">`:'')+`<div>${M.esc(text||'Style this for me')}</div>`);
    const wait=say('bot','<span class="dots-t"><span></span><span></span><span></span></span>');
    window.track&&track('stylist_message',{occasion:occ||'any',photo:!!img});
    try{
      const r=await fetch('/.netlify/functions/stylist',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({image:img?img.split(',')[1]:'',message:text,occasion:occ})});
      const j=await r.json();
      if(!r.ok) throw new Error(j.error);
      wait.innerHTML=answer(j);
      window.track&&track('ai_stylist_used',{occasion:occ||'any',photo:!!img}); // GA4: counted only when an answer arrives
      $('st-text').value=''; img=null; $('st-file').value=''; preview();
    }catch(err){
      wait.innerHTML=who+M.esc(err.message&&!/JSON|fetch/i.test(err.message)?err.message:'The stylist is unavailable right now. Please try again.');
    }
    busy=false; msgs.scrollTop=wait.offsetTop-msgs.offsetTop;
  };
});
