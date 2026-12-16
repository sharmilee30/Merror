/* Outfit O'Clock: outfit finder, capsule wardrobe, colour palette and aesthetic quiz. */
M.ready(() => {
  const O = window.OOC, D = window.MERROR, $ = id => document.getElementById(id), esc = M.esc;
  M.chrome('outfit-oclock.html');
  const track = (name, params) => window.track && window.track(name, params);
  const RETAILER = { myntra: 'Myntra', ajio: 'AJIO', hm: 'H&M India', zara: 'Zara India', nykaa: 'Nykaa Fashion' };
  // links come from the site's existing retailer search helpers
  const searchUrl = (r, q) => D.RET[r](q);
  const ext = (href, text, cls = 'link ext') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  const chips = (list, sel, attr) => list.map(x => `<button type="button" class="chip ${x === sel ? 'on' : ''}" data-${attr}="${esc(x)}" aria-pressed="${x === sel}">${esc(x)}</button>`).join('');
  const scrollTo = el => el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  async function share(title, text, note) {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share) await navigator.share({ title, text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); note.textContent = 'Copied. Paste it anywhere to share.'; }
      return true;
    } catch (e) { if (e.name !== 'AbortError') note.textContent = 'Sharing did not work on this browser.'; return false; }
  }

  /* ================= A. WHAT'S THE OCCASION? ================= */
  const F = { occ: null, budget: null, style: null, weather: null, colour: null, offset: 0, compare: false };
  const KEY = 'merror_saved_outfits';
  const saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const setSaved = list => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} };

  const drawForm = () => {
    $('f-occ').innerHTML = O.occasions.map(o => `<button type="button" class="ooc-occ ${F.occ === o.id ? 'on' : ''}" data-occ="${o.id}" aria-pressed="${F.occ === o.id}">${M.ph({ img: o.img, cap: o.name }, 'r45')}<span><b>${o.name}</b><small>${o.sub}</small></span></button>`).join('');
    $('f-budget').innerHTML = O.budgets.map(b => `<button type="button" class="ooc-budget ${F.budget === b.id ? 'on' : ''}" data-budget="${b.id}" aria-pressed="${F.budget === b.id}">${b.label}</button>`).join('');
    $('f-style').innerHTML = chips(O.styles, F.style, 'style');
    $('f-weather').innerHTML = chips(O.weathers, F.weather, 'weather');
    $('f-colour').innerHTML = chips(O.colours, F.colour, 'colour');
    $('f-go').disabled = !(F.occ && F.budget);
    $('f-hint').textContent = F.occ && F.budget ? 'Ready when you are.' : 'Choose an occasion and a budget to continue.';
  };

  /* ---------- personalisation ---------- */
  const words = l => [l.title, l.desc, ...l.pieces].join(' ').toLowerCase();
  const suits = (l, w) => w === 'Pleasant' || l.tags.includes(w.toLowerCase());
  // what matches this visitor's choices
  const matches = l => [
    F.style && l.tags.includes(F.style.toLowerCase()) ? F.style + ' style' : null,
    F.colour && l.tags.includes(F.colour.toLowerCase()) ? F.colour + ' colours' : null,
    F.weather && F.weather !== 'Pleasant' && suits(l, F.weather) ? F.weather + ' weather' : null
  ].filter(Boolean);
  const score = l => (F.style && l.tags.includes(F.style.toLowerCase()) ? 3 : 0)
    + (F.colour && l.tags.includes(F.colour.toLowerCase()) ? 3 : 0)
    + (F.weather ? (suits(l, F.weather) ? 2 : -8) : 0); // wrong-weather outfits drop to the back

  // one extra piece for the weather (not on the tightest budget, where it would not be realistic)
  function weatherPiece(look, budget) {
    if (!F.weather || budget.id === 'b1') return null;
    const shade = F.colour && F.colour !== 'No preference' ? F.colour + ' ' : '';
    const has = re => re.test(words(look));
    if (F.weather === 'Cold' && !has(/coat|jacket|sweater|hoodie/)) return `${shade}${shade ? 'w' : 'W'}arm cardigan`;
    if (F.weather === 'Rainy') return 'Compact umbrella';
    if (F.weather === 'Hot' && !['party', 'festive'].includes(F.occ) && !has(/sunglasses|hat/)) return 'Sunglasses';
    return null;
  }

  // Split the budget across the pieces; rounded down so the total never goes over.
  function price(look, budget) {
    const dress = !look.pieces[1], extra = weatherPiece(look, budget);
    const share = dress ? [.6, 0, .28, .12] : [.34, .34, .22, .10];
    const items = look.pieces.map((name, i) => ({ name, share: share[i], i }));
    if (extra) { items.forEach(p => { p.share *= .86; }); items.push({ name: extra, share: .14, i: 4 }); }
    return items.filter(p => p.name).map(p => ({ name: p.name, i: p.i, cost: Math.floor(budget.total * p.share / 10) * 10 }));
  }
  const ranked = () => O.occasions.find(o => o.id === F.occ).looks
    .map((l, i) => ({ l, i, s: score(l) }))
    .sort((x, y) => y.s - x.s || x.i - y.i).map(x => x.l);
  const current = () => { const r = ranked(); return [0, 1, 2].map(i => r[(F.offset + i) % r.length]); };

  function card(l, i, budget) {
    const items = price(l, budget), total = items.reduce((s, p) => s + p.cost, 0);
    const isSaved = saved().some(s => s.title === l.title && s.budget === budget.label);
    const rows = items.map(p => {
      const r = budget.retailers[p.i % budget.retailers.length];
      return `<li><span class="ooc-ico" aria-hidden="true">${[l.pieces[1] ? 'Top' : 'Dress', 'Base', 'Shoe', 'Extra', 'Plus'][p.i]}</span><span><b>${esc(p.name)}</b>${p.i === 4 || l.hidden.includes(p.i) ? '<em class="ooc-styled">Styled with</em>' : ''}<small>${RETAILER[r]} · about ${M.price(p.cost)}</small></span>${ext(searchUrl(r, p.name + ' women'), 'Shop', 'link ext ooc-shop')}</li>`;
    }).join('');
    return `<article class="ooc-card">
      ${i === 0 && F.offset === 0 ? '<span class="ooc-match">Your style match</span>' : ''}
      ${M.ph({ img: l.img, cap: l.title }, 'r45')}
      <div class="ooc-body"><h3 class="h3">${esc(l.title)}</h3><p>${esc(l.desc)}</p>
        ${matches(l).length ? `<p class="small ooc-why">✓ Picked for: ${matches(l).join(' · ')}</p>` : ''}
        <p class="small"><b>Styling tip:</b> ${esc(l.tip)}</p>
        ${F.weather ? `<p class="small">${O.weatherNote[F.weather]}</p>` : ''}
        <ul class="ooc-items">${rows}</ul>
        <p class="ooc-total"><span>Estimated total</span><b>${M.price(total)}</b></p>
        <p class="small ooc-status">${budget.max ? `✓ Within ${budget.label}` : '✓ Premium budget'}</p>
        <div class="ooc-actions"><button type="button" class="chip ${isSaved ? 'on' : ''}" data-save="${i}">${isSaved ? '♥ Saved' : '♡ Save'}</button><button type="button" class="chip" data-share="${i}">Share</button></div>
      </div></article>`;
  }

  function drawResults() {
    const occ = O.occasions.find(o => o.id === F.occ), budget = O.budgets.find(b => b.id === F.budget);
    const looks = current();
    const compare = F.compare ? `<div class="ooc-table"><table><tr><th></th>${looks.map(l => `<th>${esc(l.title)}</th>`).join('')}</tr>
      ${['Top or dress', 'Bottom', 'Footwear', 'Accessory'].map((h, n) => `<tr><th>${h}</th>${looks.map(l => `<td>${esc(l.pieces[n] || 'Included in dress')}</td>`).join('')}</tr>`).join('')}
      ${looks.some(l => weatherPiece(l, budget)) ? `<tr><th>For the weather</th>${looks.map(l => `<td>${esc(weatherPiece(l, budget) || 'Nothing extra')}</td>`).join('')}</tr>` : ''}
      <tr><th>Estimate</th>${looks.map(l => `<td>${M.price(price(l, budget).reduce((s, p) => s + p.cost, 0))}</td>`).join('')}</tr></table></div>` : '';
    $('f-results').innerHTML = `<div class="fade">
      <p class="eyebrow red">Your edit</p><h3 class="h2" style="margin:.4rem 0">${occ.name}, ${budget.label}</h3>
      ${[F.style, F.weather, F.colour].some(Boolean) ? `<p>Sorted for you: ${[F.style, F.weather, F.colour].filter(Boolean).join(' · ')}.${looks.some(l => matches(l).length) ? '' : ' No exact match here, so these are the closest.'}</p>` : '<p>Tip: open “Change choices” and add your style, weather or colours to personalise these.</p>'}
      <p class="small">Prices are planning estimates, not live prices. “Shop” opens a search on the retailer, so check the price there. Pieces marked “Styled with” are our suggestions and are not in the photo.${budget.id === 'b1' ? ' This is a tight budget: look for sales, or reuse shoes you already own.' : ''}</p>
      <div class="ooc-actions mt2"><button type="button" class="btn" data-act="more">Show other outfits</button><button type="button" class="btn" data-act="compare">${F.compare ? 'Hide comparison' : 'Compare'}</button><button type="button" class="btn" data-act="back">Change choices</button></div>
      <p class="small" id="f-note" role="status"></p>${compare}
      <div class="ooc-cards">${looks.map((l, i) => card(l, i, budget)).join('')}</div></div>`;
  }
  function drawSaved() {
    const list = saved();
    $('f-saved').innerHTML = list.length ? `<p class="eyebrow">Saved outfits (${list.length})</p><ul>${list.map((s, i) => `<li><span>${esc(s.title)} · ${esc(s.occ)} · ${esc(s.budget)}</span><button type="button" class="link" data-remove="${i}">Remove</button></li>`).join('')}</ul>` : '';
  }

  $('finder').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.occ) { F.occ = d.occ; drawForm(); }
    else if (d.budget) { F.budget = d.budget; drawForm(); }
    else if (d.style) { F.style = F.style === d.style ? null : d.style; drawForm(); }
    else if (d.weather) { F.weather = F.weather === d.weather ? null : d.weather; drawForm(); }
    else if (d.colour) { F.colour = F.colour === d.colour ? null : d.colour; drawForm(); }
    else if (b.id === 'f-go') {
      F.offset = 0; F.compare = false;
      $('f-results').innerHTML = '<p class="h3 it">Styling your looks…</p>';
      $('f-form').hidden = true; scrollTo($('finder'));
      setTimeout(() => {
        drawResults();
        track('outfit_finder_complete', { occasion: F.occ, budget: F.budget, style: F.style || 'none', weather: F.weather || 'none' });
      }, 600);
    }
    else if (d.act === 'more') { F.offset = (F.offset + 3) % ranked().length; drawResults(); }
    else if (d.act === 'compare') { F.compare = !F.compare; drawResults(); }
    else if (d.act === 'back') { $('f-form').hidden = false; $('f-results').innerHTML = ''; scrollTo($('finder')); }
    else if (d.save !== undefined) {
      const l = current()[+d.save], budget = O.budgets.find(x => x.id === F.budget).label;
      const list = saved(), at = list.findIndex(s => s.title === l.title && s.budget === budget);
      if (at > -1) list.splice(at, 1);
      else { list.push({ title: l.title, budget, occ: O.occasions.find(o => o.id === F.occ).name }); track('outfit_saved', { occasion: F.occ }); }
      setSaved(list); drawResults(); drawSaved();
    }
    else if (d.remove !== undefined) { const list = saved(); list.splice(+d.remove, 1); setSaved(list); drawSaved(); if (!$('f-form').hidden) return; drawResults(); }
    else if (d.share !== undefined) {
      const l = current()[+d.share];
      if (await share(l.title, `MERROR outfit idea: ${l.title} (${l.pieces.filter(Boolean).join(', ')}).`, $('f-note'))) track('outfit_shared', { occasion: F.occ });
    }
  });

  /* ================= B. CAPSULE WARDROBE ================= */
  const C = { life: 'college', off: {}, n: 0, counted: false };
  function drawCapsule() {
    const cap = O.capsules[C.life], have = {};
    Object.entries(cap.groups).forEach(([g, list]) => { have[g] = list.filter(x => !C.off[C.life + x.id]); });
    $('c-life').innerHTML = Object.entries(O.capsules).map(([k, v]) => `<button type="button" class="chip ${k === C.life ? 'on' : ''}" data-life="${k}">${v.name}</button>`).join('');
    $('c-items').innerHTML = Object.entries(cap.groups).map(([g, list]) => `<div><p class="eyebrow">${g}</p>${list.map(x => {
      const on = !C.off[C.life + x.id];
      return `<div class="ooc-piece"><button type="button" class="${on ? 'on' : ''}" data-piece="${x.id}" aria-pressed="${on}"><i style="background:${x.hex}"></i>${x.name}<em>${on ? '✓ I have it' : 'Missing'}</em></button>${on ? '' : ext(D.RET.myntra(x.q), 'Shop', 'link ext')}</div>`;
    }).join('')}</div>`).join('');
    const combos = [];
    have.Tops.forEach(t => have.Bottoms.forEach(b => have.Shoes.forEach(s => combos.push([t, b, s]))));
    const pieces = have.Tops.length + have.Bottoms.length + have.Shoes.length;
    if (!combos.length) { $('c-out').innerHTML = '<p class="h3 it">Keep at least one top, one bottom and one pair of shoes to see outfits.</p>'; return; }
    // jump through the list so that neighbouring ideas differ in top, bottom and shoes
    const stride = have.Bottoms.length * have.Shoes.length + have.Shoes.length + 1;
    const pick = combos[(C.n * stride) % combos.length];
    $('c-out').innerHTML = `<p class="ooc-big">${combos.length}</p><p class="eyebrow">outfit${combos.length > 1 ? 's' : ''} from just ${pieces} pieces</p>
      <div class="ooc-combo fade">${pick.map(x => `<div><i style="background:${x.hex}"></i><span>${x.name}</span></div>`).join('')}</div>
      <button type="button" class="btn solid" data-next>Show me another outfit</button>`;
  }
  $('capsule').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.life) { C.life = b.dataset.life; C.n = 0; }
    else if (b.dataset.piece) { const k = C.life + b.dataset.piece; C.off[k] = !C.off[k]; C.n = 0; }
    else if (b.hasAttribute('data-next')) C.n++;
    else return;
    if (!C.counted) { C.counted = true; track('capsule_wardrobe_used', { lifestyle: C.life }); }
    drawCapsule();
  });

  /* ================= C. COLOUR PALETTE ================= */
  const P = { picked: [], counted: false };
  const sw = n => `<span class="ooc-sw"><i style="background:${O.hex[n]}"></i>${n}</span>`;
  function drawPalette() {
    $('p-pick').innerHTML = Object.keys(O.pairs).map(n => `<button type="button" class="ooc-colour ${P.picked.includes(n) ? 'on' : ''}" data-c="${n}" aria-pressed="${P.picked.includes(n)}"><i style="background:${O.hex[n]}"></i>${n}</button>`).join('');
    if (!P.picked.length) { $('p-out').innerHTML = '<p class="h3 it">Tap a colour to see what goes with it. You can pick up to two.</p>'; return; }
    const titles = [['Safe and easy', 'Neutrals that never fail.'], ['Soft and pretty', 'A gentle mix for daytime.'], ['Bold and fun', 'For when you want to stand out.']];
    const main = P.picked[0], second = P.picked[1];
    $('p-out').innerHTML = `<div class="fade"><p class="eyebrow red">Goes well with ${P.picked.join(' + ')}</p><div class="ooc-pals">${titles.map(([t, s], i) => {
      let match = [...O.pairs[main][i]];
      if (second) match = [...new Set([match[0], O.pairs[second][i][0], O.pairs[second][i][1]])].filter(c => !P.picked.includes(c)).slice(0, 2);
      const set = [...P.picked, ...match];
      return `<div class="ooc-pal"><div class="ooc-strip">${set.map(c => `<i style="background:${O.hex[c]}"></i>`).join('')}</div><h3 class="h3">${t}</h3><p class="small">${s}</p><div>${set.map(sw).join('')}</div>
        <p><b>Try:</b> ${/^[AEIOU]/.test(main) ? 'an' : 'a'} ${main.toLowerCase()} top with ${(second || match[0]).toLowerCase()} bottoms${match.length ? `, plus ${(second ? match[0] : match[1] || match[0]).toLowerCase()} shoes or a bag` : ''}.</p>
        ${ext(D.RET.myntra((second || match[0] || main) + ' women clothing'), `Shop ${(second || match[0] || main).toLowerCase()}`)}</div>`;
    }).join('')}</div></div>`;
  }
  $('p-pick').addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    const c = b.dataset.c, at = P.picked.indexOf(c);
    if (at > -1) P.picked.splice(at, 1); else { P.picked.push(c); if (P.picked.length > 2) P.picked.shift(); }
    if (!P.counted && P.picked.length) { P.counted = true; track('colour_palette_used', { colour: c }); }
    drawPalette();
  });

  /* ================= D. AESTHETIC QUIZ ================= */
  const Q = { i: -1, answers: [], sent: false };
  function drawQuiz() {
    const box = $('q-box');
    if (Q.i < 0) { box.innerHTML = `<div class="fade" style="text-align:center"><h3 class="h2">What's your aesthetic?</h3><p class="lede" style="margin:1rem auto">Five quick taps. Clean girl, old money, coquette and more.</p><button type="button" class="btn solid" data-start>Start the quiz</button></div>`; return; }
    if (Q.i < O.quiz.length) {
      const q = O.quiz[Q.i];
      box.innerHTML = `<div class="fade"><p class="eyebrow red">Question ${Q.i + 1} of ${O.quiz.length}</p><div class="ooc-bar"><i style="width:${Q.i / O.quiz.length * 100}%"></i></div>
        <h3 class="h2" style="margin:1rem 0">${q.q}</h3><div class="ooc-opts">${q.opts.map(o => `<button type="button" data-a="${o.s}">${o.l}</button>`).join('')}</div>
        ${Q.i ? '<button type="button" class="link mt2" data-prev>Previous question</button>' : ''}</div>`;
      return;
    }
    const score = {}; Q.answers.forEach(a => { score[a] = (score[a] || 0) + 1; });
    const ids = Object.keys(score).sort((a, b) => score[b] - score[a] || Q.answers.lastIndexOf(b) - Q.answers.lastIndexOf(a));
    const A = O.aesthetics[ids[0]], alt = ids[1] && O.aesthetics[ids[1]];
    box.innerHTML = `<div class="fade" style="text-align:center"><p class="eyebrow red">Your aesthetic is</p><h3 class="h1">${A.name}</h3><p class="h3 it">${A.tag}</p><p class="lede" style="margin:1rem auto">${A.desc}</p>
      ${alt ? `<p class="small">With a touch of ${alt.name}.</p>` : ''}
      <div class="mt2">${A.colours.map(sw).join('')}</div>
      <p class="eyebrow mt2">Your key pieces</p><div class="ooc-keys">${A.pieces.map(p => ext(D.RET.myntra(p + ' women'), p, 'chip')).join('')}</div>
      <p class="small mt2">${A.tip}</p>
      <div class="ooc-actions mt2" style="justify-content:center"><button type="button" class="btn" data-qshare>Share my result</button><button type="button" class="btn" data-start>Retake</button><a class="btn solid" href="#finder">Find me an outfit</a></div><p class="small" id="q-note" role="status"></p></div>`;
    if (!Q.sent) { Q.sent = true; track('aesthetic_quiz_complete', { aesthetic: ids[0] }); }
  }
  $('q-box').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-start')) { Q.i = 0; Q.answers = []; Q.sent = false; }
    else if (b.dataset.a) { Q.answers[Q.i] = b.dataset.a; Q.i++; }
    else if (b.hasAttribute('data-prev')) Q.i--;
    else if (b.hasAttribute('data-qshare')) {
      const name = $('q-box').querySelector('h3').textContent;
      if (await share('My MERROR aesthetic', `My fashion aesthetic is ${name}. What's yours?`, $('q-note'))) track('aesthetic_shared', { aesthetic: name });
      return;
    } else return;
    drawQuiz();
  });

  drawForm(); drawSaved(); drawCapsule(); drawPalette(); drawQuiz();
  document.getElementById('nlmount').outerHTML = M.newsletterBlock(); M.newsletter(); M.reveal(); M.subnav();
  if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 60);
});
