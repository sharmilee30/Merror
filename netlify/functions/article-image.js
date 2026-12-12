/* Netlify Function: Source trend-relevant actress fashion photographs via Google News RSS & publisher metadata */
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const BAD_IMG_RE =
  /(lh3\.googleusercontent\.com\/J6_coFbogxhRI|gstatic\.com\/news|(^|[\/_-])(logo|favicon|sprite|avatar|icon|badge|placeholder|blank|default|1x1|pixel|spacer|promo|banner|untitled-design|collage|split|grid|faceoff|vs|ad-|ads|doubleclick|googlesyndication|taboola|outbrain)([\/_.-]|$)|lead---|mix[-_]|collage|overlay-toi|toi_sw|\.(svg|gif)(\?|$))/i;

const BAD_PATH_RE = /\/(tag|tags|topic|author|category|video|videos)\//i;
const BAD_TITLE_RE =
  /\b(year in search|fashion recap|year ender|roundup|lookbook|\d+\s*(times|looks|celebs|actresses|outfits)|top \d+|faceoff|face-off|who wore|vs\.?|googled|search bar|birthday|box office|net worth|husband|wife|wedding video|movies|filmography|diet|workout|skincare|hairstyle|haircut|controversy|backlash|memes|netizens|trolled|paparazzi|paps|maternity|pregnant|baby bump)\b/i;

const EDITORIAL_PUB_RE =
  /(vogue|elle|harper'?s bazaar|grazia|femina|marie claire|red carpet fashion awards|wwd|cosmopolitan|instyle|who what wear|lifestyle asia)/i;
const SECONDARY_PUB_RE = /(hindustan times|outlook luxe|mid-day|indian express|pinkvilla|idiva)/i;
const LOW_FASHION_PUB_RE = /(moneycontrol|livemint|economic times|financial express|ndtv|news18|times now|republic|times of india|indiatimes|bollywoodshaadis|herzindagi)/i;

const KNOWN_CELEB_NAMES = [
  'alia bhatt', 'deepika padukone', 'mrunal thakur', 'radhikka madan', 'kriti sanon',
  'janhvi kapoor', 'sonam kapoor', 'sobhita dhulipala', 'aishwarya rai', 'kareena kapoor',
  'priyanka chopra', 'ananya panday', 'kiara advani', 'taapsee pannu', 'shraddha kapoor',
  'bhumi pednekar', 'tara sutaria', 'katrina kaif', 'rashmika mandanna', 'shanaya kapoor',
  'khushi kapoor', 'mouni roy', 'soha ali khan', 'kajol', 'rasha thadani', 'jacqueline fernandez',
  'jacky', 'malaika arora', 'nora fatehi', 'disha patani', 'sara ali khan', 'karisma kapoor',
  'madhuri dixit', 'vidya balan', 'aditi rao hydari', 'trisha krishnan', 'yami gautam',
  'nayanthara', 'simone ashley', 'sharvari', 'kate moss', 'kate middleton', 'naomi campbell',
  'rihanna', 'zendaya', 'olivia rodrigo', 'jennifer lawrence', 'hailey bieber', 'gigi hadid', 'anne hathaway'
];

const WESTERN_RE =
  /\b(blazer|jeans|denim|trousers|pants|suit|tailor|gown|corset|bustier|dress|mini|midi|maxi|coat|trench|knit|knitwear|sweater|cardigan|jacket|skirt|co-ord|street style|boots|heels|loafers|ballet flats|sneakers|monochrome)\b/i;

function decodeHtmlUrl(raw, baseUrl) {
  if (!raw) return null;
  const cleaned = raw.replace(/&amp;/g, '&').replace(/&#x2F;/gi, '/').trim();
  if (!cleaned || cleaned.startsWith('data:')) return null;
  try {
    const u = new URL(cleaned, baseUrl).href;
    if (!/^https?:\/\//i.test(u) || BAD_IMG_RE.test(u)) return null;
    return u;
  } catch (e) {
    return null;
  }
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

async function fetchWithTimeout(url, opts = {}, ms = 6500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function verifyImageAccessible(imgUrl) {
  try {
    let res = await fetchWithTimeout(imgUrl, {
      method: 'HEAD',
      redirect: 'follow',
      headers: { 'User-Agent': UA }
    }, 4000);
    if (res.status === 405 || res.status === 403) {
      res = await fetchWithTimeout(imgUrl, {
        method: 'GET',
        redirect: 'follow',
        headers: { 'User-Agent': UA, Range: 'bytes=0-1024' }
      }, 4500);
    }
    if (!res.ok && res.status !== 206) return false;
    const ct = (res.headers.get('content-type') || '').toLowerCase();
    if (ct && !ct.startsWith('image/')) return false;
    const cl = Number(res.headers.get('content-length') || 0);
    if (cl > 0 && cl < 8000) return false; // Ignore tiny tracking pixels or empty placeholders
    return true;
  } catch (e) {
    return false;
  }
}

function extractScoredImages(html, finalUrl, actress, trendRe, preferWestern) {
  if (!html || BAD_PATH_RE.test(finalUrl)) return [];

  const ogW = Number(html.match(/<meta[^>]+property=["']og:image:width["'][^>]+content=["'](\d+)["']/i)?.[1] || 0);
  const ogH = Number(html.match(/<meta[^>]+property=["']og:image:height["'][^>]+content=["'](\d+)["']/i)?.[1] || 0);
  if ((ogW && ogW < 420) || (ogH && ogH < 240)) {
    // Allow fallback candidates below if og:image itself is tiny
  }

  const cands = [];
  const seen = new Set();
  const actressParts = String(actress || '')
    .toLowerCase()
    .split(/\s+/)
    .filter(p => p.length > 2);

  const pushCandidate = (raw, alt, baseScore, w = 0, h = 0) => {
    if ((w && w < 420) || (h && h < 240)) return;
    const url = decodeHtmlUrl(raw, finalUrl);
    if (!url || seen.has(url)) return;
    seen.add(url);

    let score = baseScore;
    const hay = `${url} ${alt || ''}`.toLowerCase();
    // Reject split collages where image filename/alt mentions another celebrity besides target actress
    const targetLower = String(actress || '').toLowerCase();
    if (targetLower && KNOWN_CELEB_NAMES.some(c => c !== targetLower && !targetLower.includes(c) && (hay.includes(c) || hay.includes(c.replace(/\s+/g, '-'))))) {
      return;
    }
    if (actressParts.some(p => hay.includes(p))) score += 5;
    if (trendRe && trendRe.test(hay)) score += 3;
    if (preferWestern && WESTERN_RE.test(hay)) score += 2;
    if (/\/(?:16:9|4:3|3:2)\//.test(url)) score += 3;
    else if (/\/(?:3:4|2:3|9:16)\//.test(url)) score -= 3;
    if (w >= 800) score += 1;

    cands.push({ url, alt: alt || '', score });
  };

  // 1. Open Graph image
  const ogAlt =
    html.match(/<meta[^>]+property=["']og:image:alt["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image:alt["']/i)?.[1] ||
    '';
  const og =
    html.match(/<meta[^>]+property=["']og:image:secure_url["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image:secure_url["']/i)?.[1] ||
    html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1];
  pushCandidate(og, ogAlt, 14, ogW, ogH);

  // 2. Twitter card image
  const twAlt =
    html.match(/<meta[^>]+name=["']twitter:image:alt["'][^>]+content=["']([^"']+)["']/i)?.[1] || '';
  const tw =
    html.match(/<meta[^>]+name=["']twitter:image(?::src)?["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image(?::src)?["']/i)?.[1];
  pushCandidate(tw, twAlt, 12);

  // 3. JSON-LD NewsArticle / Article image
  const ldMatches = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
  for (const block of ldMatches) {
    const inner = block.replace(/^<script[^>]*>|<\/script>$/gi, '').trim();
    try {
      const parsed = JSON.parse(inner);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        const cand = item?.image || item?.primaryImageOfPage?.url || item?.thumbnailUrl;
        const arr = Array.isArray(cand) ? cand : [cand];
        for (const entry of arr) {
          const raw = typeof entry === 'string' ? entry : entry?.url;
          const w = Number(entry?.width || 0);
          const h = Number(entry?.height || 0);
          pushCandidate(raw, entry?.caption || '', 8, w, h);
        }
      }
    } catch (e) {
      // Ignore malformed JSON-LD
    }
  }

  // 4. Main <article> images with descriptive alt text
  const artMatch = html.match(/<article[^>]*>([\s\S]{0,40000})<\/article>/i);
  if (artMatch) {
    const imgTags = artMatch[1].match(/<img[^>]+>/gi) || [];
    for (const tag of imgTags.slice(0, 12)) {
      const src = tag.match(/(?:src|data-src)=["']([^"']+)["']/i)?.[1];
      const alt = tag.match(/alt=["']([^"']+)["']/i)?.[1] || '';
      const w = Number(tag.match(/width=["']?(\d+)/i)?.[1] || 0);
      const h = Number(tag.match(/height=["']?(\d+)/i)?.[1] || 0);
      pushCandidate(src, alt, 5, w, h);
    }
  }

  return cands.sort((a, b) => b.score - a.score);
}

async function resolveGoogleNewsUrl(link) {
  const res = await fetchWithTimeout(link, {
    redirect: 'follow',
    headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9' }
  });
  let finalUrl = res.url;
  let html = await res.text();

  if (finalUrl.includes('news.google.com')) {
    const dataP = html.match(/data-p="([^"]+)"/)?.[1]?.replace(/&quot;/g, '"');
    if (dataP) {
      const obj = JSON.parse(dataP.replace('%.@.', '['));
      const req = [[['Fbv4je', JSON.stringify(['garturlreq', obj[0], obj[1], obj[6], obj[7]]), null, 'generic']]];
      const bRes = await fetchWithTimeout('https://news.google.com/_/DotsSplashUi/data/batchexecute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'User-Agent': UA
        },
        body: 'f.req=' + encodeURIComponent(JSON.stringify(req))
      });
      const bTxt = await bRes.text();
      const firstLine = bTxt.replace(/^\)\]\}'\s*/, '').split('\n')[0];
      const outer = JSON.parse(firstLine);
      const innerStr = outer?.[0]?.[2];
      if (innerStr) {
        const inner = JSON.parse(innerStr);
        const target = inner?.[1];
        if (target && /^https?:\/\//i.test(target)) {
          const pRes = await fetchWithTimeout(target, {
            redirect: 'follow',
            headers: {
              'User-Agent': UA,
              Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
              'Accept-Language': 'en-US,en;q=0.9'
            }
          });
          finalUrl = pRes.url;
          html = pRes.ok ? await pRes.text() : '';
        }
      }
    }
  }

  return { finalUrl, html };
}

async function searchActressTrendRss(actressName, queryTerms) {
  const query = `"${actressName}" ${queryTerms}`;
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-IN&gl=IN&ceid=IN:en`;
  const res = await fetchWithTimeout(url, { headers: { 'User-Agent': UA } }, 6000);
  if (!res.ok) return [];
  const xml = await res.text();
  const items = [];
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  for (const b of blocks.slice(0, 10)) {
    const rawTitle = (b.match(/<title><!\[CDATA\[([\s\S]*?)\]\]><\/title>|<title>([\s\S]*?)<\/title>/) || []).slice(1).find(Boolean) || '';
    const link = (b.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || '';
    const source = (b.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || '';
    const pubDate = (b.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || '';
    const title = decodeXmlEntities(rawTitle);
    if (title && /^https?:\/\//i.test(link.trim())) {
      items.push({
        title,
        link: link.trim(),
        source: decodeXmlEntities(source),
        pubTs: Date.parse(pubDate) || 0
      });
    }
  }
  return items;
}

function scoreArticleMatch(item, actressName, trendRe, preferWestern) {
  const t = item.title;
  if (!t || BAD_TITLE_RE.test(t)) return -1;

  // Headline MUST explicitly reference the actress (first & last name, or full name)
  const lower = t.toLowerCase();
  const targetLower = actressName.toLowerCase();
  const parts = targetLower.split(/\s+/);
  const hasFull = lower.includes(targetLower);
  const hasBoth = parts.length >= 2 && parts.every(p => lower.includes(p));
  if (!hasFull && !hasBoth) return -1;

  // Avoid multi-celebrity roundup articles that produce side-by-side split collages
  const otherCelebs = KNOWN_CELEB_NAMES.filter(c => c !== targetLower && !targetLower.includes(c) && lower.includes(c));
  if (otherCelebs.length > 0) return -1;

  // Headline MUST also connect to the trend or garment style
  if (trendRe && !trendRe.test(t)) return -1;

  let score = hasFull ? 4 : 2;
  if (EDITORIAL_PUB_RE.test(item.source)) score += 11;
  else if (SECONDARY_PUB_RE.test(item.source)) score += 2;
  else if (LOW_FASHION_PUB_RE.test(item.source)) score -= 4;
  if (/\b(in a|wears|wore|stuns in|steps out in|serves|rocks|flaunts)\b/i.test(t)) score += 3;
  if (preferWestern && WESTERN_RE.test(t)) score += 3;
  // Prefer recent articles (within last 180 days)
  const ageDays = item.pubTs ? (Date.now() - item.pubTs) / 86400000 : 120;
  if (ageDays <= 45) score += 3;
  else if (ageDays <= 180) score += 1;
  else if (ageDays > 365) score -= 3;

  return score;
}

const TREND_MEM_TTL_MS = 30 * 60 * 1000;
const trendMemCache = new Map();

function trendSig(trend) {
  const names = (Array.isArray(trend.actresses) ? trend.actresses : []).slice(0, 4).map(a => a.name).join('|');
  return `${trend.id}::${names}`;
}

async function resolveCandidateArticle(cand, trendRe, preferWestern) {
  try {
    const { finalUrl, html } = await resolveGoogleNewsUrl(cand.link);
    if (!html) return null;

    const pageTitle = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '';
    const firstPart = cand.actress.toLowerCase().split(/\s+/)[0];
    if (pageTitle && !pageTitle.toLowerCase().includes(firstPart) && !cand.title.toLowerCase().includes(firstPart)) {
      return null;
    }

    const imgs = extractScoredImages(html, finalUrl, cand.actress, trendRe, preferWestern);
    for (const img of imgs.slice(0, 3)) {
      if (await verifyImageAccessible(img.url)) {
        return {
          imageUrl: img.url,
          actress: cand.actress,
          articleTitle: cand.title,
          articleUrl: finalUrl,
          source: cand.source || new URL(finalUrl).hostname.replace(/^www\./, ''),
          score: cand.score || 0
        };
      }
    }
  } catch (e) {
    // Ignore failed candidate
  }
  return null;
}

async function resolvePoolForTrend(trend) {
  const sig = trendSig(trend);
  const cached = trendMemCache.get(sig);
  if (cached && (Date.now() - cached.ts) < TREND_MEM_TTL_MS) {
    return cached.pool;
  }

  const trendRe = trend.trendPattern ? new RegExp(`\\b(?:${trend.trendPattern})\\b`, 'i') : null;
  const preferWestern = trend.preferWestern !== false;
  const sortedActresses = (Array.isArray(trend.actresses) ? trend.actresses : []).slice(0, 6);

  const candidates = [];

  // 1. Check direct Google Sheet supporting articles that already feature a named actress + trend
  for (const dArt of (trend.directArticles || [])) {
    for (const act of sortedActresses) {
      const sc = scoreArticleMatch(dArt, act.name, trendRe, preferWestern);
      if (sc > 0) {
        candidates.push({ ...dArt, actress: act.name, isIndian: !!act.isIndian, score: sc + (act.isIndian ? 3 : 0) + 2 });
      }
    }
  }

  // 2. Search Google News RSS in parallel across top candidate actresses
  const rssResults = await Promise.allSettled(
    sortedActresses.map(async act => {
      const items = await searchActressTrendRss(act.name, trend.queryTerms || 'fashion look');
      return { act, items };
    })
  );

  for (const r of rssResults) {
    if (r.status !== 'fulfilled') continue;
    const { act, items } = r.value;
    for (const it of items) {
      const sc = scoreArticleMatch(it, act.name, trendRe, preferWestern);
      if (sc > 0) {
        candidates.push({ ...it, actress: act.name, isIndian: !!act.isIndian, score: sc + (act.isIndian ? 3 : 0) });
      }
    }
  }

  candidates.sort((a, b) => (b.score - a.score) || ((b.pubTs || 0) - (a.pubTs || 0)));

  // Order distinct actresses first so a single parallel wave yields variety across cards
  const seenLinks = new Set();
  const primaryByActress = [];
  const backups = [];
  const seenActressPick = new Set();

  for (const c of candidates) {
    if (seenLinks.has(c.link)) continue;
    seenLinks.add(c.link);
    if (!seenActressPick.has(c.actress)) {
      seenActressPick.add(c.actress);
      primaryByActress.push(c);
    } else {
      backups.push(c);
    }
  }

  const ordered = [...primaryByActress, ...backups].slice(0, 9);
  const pool = [];

  // Wave 1: Top 4 distinct-actress articles concurrently
  const wave1 = await Promise.allSettled(
    ordered.slice(0, 4).map(c => resolveCandidateArticle(c, trendRe, preferWestern))
  );
  for (const r of wave1) {
    if (r.status === 'fulfilled' && r.value) pool.push(r.value);
  }

  // Wave 2 only if needed (< 2 distinct actresses resolved)
  const distinctResolved = new Set(pool.map(p => p.actress)).size;
  if (distinctResolved < 2 && ordered.length > 4) {
    const wave2 = await Promise.allSettled(
      ordered.slice(4, 9).map(c => resolveCandidateArticle(c, trendRe, preferWestern))
    );
    for (const r of wave2) {
      if (r.status === 'fulfilled' && r.value) pool.push(r.value);
    }
  }

  trendMemCache.set(sig, { pool, ts: Date.now() });
  return pool;
}

function assignUniqueTrendResults(trends, pools) {
  const usedUrls = new Set();
  const usedActresses = new Set();
  const trendResults = {};

  trends.forEach((trend, i) => {
    const pool = pools[i] || [];
    const selected = [];

    // Pass 1: pick best unused actress + unused image
    const fresh = pool.find(c => !usedUrls.has(c.imageUrl) && !usedActresses.has(c.actress));
    if (fresh) {
      selected.push(fresh);
      usedUrls.add(fresh.imageUrl);
      usedActresses.add(fresh.actress);
    }

    // Pass 2: add up to 2 fallback candidates (unused URLs)
    for (const c of pool) {
      if (selected.length >= 2) break;
      if (usedUrls.has(c.imageUrl)) continue;
      if (selected.some(s => s.imageUrl === c.imageUrl)) continue;
      selected.push(c);
      usedUrls.add(c.imageUrl);
      if (selected.length === 1) usedActresses.add(c.actress);
    }

    trendResults[trend.id] = { candidates: selected };
  });

  return trendResults;
}

exports.handler = async function (event) {
  const cors = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: cors, body: '' };
  }

  let body = {};
  try {
    if (event.httpMethod === 'POST' && event.body) {
      body = JSON.parse(event.body);
    } else if (event.queryStringParameters?.trends) {
      body = { trends: JSON.parse(event.queryStringParameters.trends) };
    } else if (event.queryStringParameters?.links) {
      body = { links: JSON.parse(event.queryStringParameters.links) };
    }
  } catch (e) {
    return { statusCode: 400, headers: cors, body: JSON.stringify({ error: 'Invalid request payload' }) };
  }

  // Mode A: Parallel Actress + Trend sourcing for Trend Radar cards
  if (Array.isArray(body.trends)) {
    const targetTrends = body.trends.filter(t => t && t.id).slice(0, 3);
    const pools = await Promise.all(targetTrends.map(t => resolvePoolForTrend(t)));
    const trendResults = assignUniqueTrendResults(targetTrends, pools);

    return {
      statusCode: 200,
      headers: { ...cors, 'Cache-Control': 'public, max-age=1800, s-maxage=1800, stale-while-revalidate=3600' },
      body: JSON.stringify({ trends: trendResults })
    };
  }

  // Mode B: Direct article link extraction fallback
  const links = [...new Set((body.links || []).filter(l => typeof l === 'string' && /^https?:\/\//i.test(l)))].slice(0, 12);
  const images = {};
  await Promise.allSettled(
    links.map(async link => {
      const { finalUrl, html } = await resolveGoogleNewsUrl(link);
      const imgs = extractScoredImages(html, finalUrl, '', null, true);
      if (imgs[0]) {
        images[link] = { imageUrl: imgs[0].url, articleUrl: finalUrl };
      }
    })
  );

  return {
    statusCode: 200,
    headers: { ...cors, 'Cache-Control': 'public, max-age=1800' },
    body: JSON.stringify({ images })
  };
};
