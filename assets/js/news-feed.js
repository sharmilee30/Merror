/* MERROR — Live Trend Radar & Fashion Buzz Engine (What's Poppin') */
(function () {
  const APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbzUlDCd7YouAUnm92plKE-NhTtp_iUCPD3S_MAwn5O-nfiZNtoyUPqkH0bChXZlALX5/exec';
  const PROXY_URL = '/.netlify/functions/news';
  const IMAGE_PROXY_URL = '/.netlify/functions/article-image';
  const CACHE_KEY = 'merror_wp_live_news_v1';
  const IMG_CACHE_KEY = 'merror_wp_actress_img_cache_v6';
  const SHORT_CACHE_MS = 2 * 60 * 1000;      // 2 minutes soft cache
  const IMG_CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours extracted image cache
  const AUTO_REFRESH_MS = 30 * 60 * 1000;    // 30 minutes periodic refresh
  const RETRY_DELAY_MS = 60 * 1000;          // 1 minute retry if endpoint unavailable
  const WINDOW_DAYS = 30;

  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 1. TEXT & DATE UTILITIES ---------- */
  function decodeEntities(str) {
    return str
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanHeadline(rawTitle, source) {
    let t = decodeEntities(String(rawTitle || ''));
    if (source) {
      const sEsc = source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      t = t.replace(new RegExp(`\\s[-|–—]\\s*${sEsc}\\s*$`, 'i'), '');
    }
    // Strip generic trailing " - Source" if still present and short
    t = t.replace(/\s+-\s+[A-Z][A-Za-z0-9.&' ]{1,34}$/, '');
    return t.trim();
  }

  function formatDate(ts) {
    const d = new Date(ts);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }

  /* ---------- 2. RELEVANCE, DEDUPLICATION & GEO CLASSIFICATION ---------- */
  const SPAM_SOURCE_RE = /^(facebook|instagram|youtube|twitter|x)$/i;
  const SPAM_TEXT_RE = /(proud to (have|welcome)|save the date|associate partner|official talent|zee media fashion week|#zeefashion|#zmfw)/i;
  const NON_FASHION_RE = /\b(h-1b|immigration|volkswagen|virtus|avengers|doomsday|box office|earthquake|afcat|indian air force|indian army|pib fact|gold crash|gold prices|gold rates|sensex|nifty|election|tariff|cricket|ipl|mallakhamb|autism|tibet|niagara falls|baleno|kfc india|tennis tonic|jessica pegula|kim clijsters|britannica|miss universe national costume|the office cast|offbeat tourism|winter travel|destinations|nobel peace|mit solve|perez hilton|gossip)\b/i;
  const MENS_ONLY_RE = /\b(men'?s fashion|men'?s looks|menswear|modern menswear|salman khan|dilip kumar|yash toxic|thalapathy vijay|vijay'?s cm|vijay'?s chief minister|ibrahim ali khan|aryan khan|ranveer singh|pankaj tripathi|ar rahman)\b/i;
  const WOMENS_OVERRIDE_RE = /\b(women'?s|woman|actress|actresses|saree|sari|lehenga|anarkali|gown|dress|corset|skirt|blouse|alia|janhvi|kriti|mrunal|radhikka|sobhita|aishwarya|sonam|deepika|shanaya|nayanthara|trisha|mouni|soha|kajol|rasha|katrina|bhagyashree|sharmila|yami|kate middleton|rihanna|naomi campbell)\b/i;
  const NON_APPAREL_RE = /\b(hair trends|hair styles|hairstyles|bob|brunette|watch trends|luxury watch|home, and fashion|design education|aaft)\b/i;
  const FASHION_SIGNAL_RE = /\b(fashion|style|saree|sari|lehenga|kurta|anarkali|gown|dress|jeans|denim|trouser|skirt|coat|jacket|blazer|knit|cardigan|tailoring|runway|couture|fashion week|designer|wardrobe|outfit|wear|trend|collection|luxury|handloom|khadi|textile|silhouette|editorial|bridal|ethnic|accessories|scarf|handbag|tote|loafers|heels|boots|sneakers|corset|palette|pastel|burgundy|cobalt|emerald|monochrome|restyle|sabyasachi|manish malhotra|masaba|anamika|amit aggarwal|mahima mahajan|falguni|abu jani|alia bhatt|janhvi|kriti|mrunal|radhikka|sobhita|aishwarya|sonam|deepika|shanaya|kate middleton|rihanna|naomi campbell|vogue|elle|grazia|femina|marie claire|who what wear|wwd)\b/i;

  const INDIA_SOURCE_RE = /(india|indian|hindu|hindustan|economic times|times of india|times now|livemint|news18|ndtv|femina|grazia india|elle india|idiva|outlook|siasat|mid-day|indulgexpress|t2online|adgully|et brandequity|etv bharat|iwmbuzz|firstpost|new indian express|flipitmoney|free press|lifestyle asia|esquire india|desiblitz|passionate in marketing|ifab media|prittle prattle|social samosa|storyboard18)/i;
  const INDIA_TEXT_RE = /\b(india|indian|mumbai|delhi|bengaluru|hyderabad|kolkata|chennai|odisha|kalahandi|manipur|bollywood|saree|sari|lehenga|kurta|anarkali|khadi|handloom|patola|marodi|sindoori|fdci|lakme|lakmé|swadesh|blissclub|mokobara|lavie|trends|sabyasachi|manish malhotra|masaba|anamika khanna|amit aggarwal|mahima mahajan|falguni|abu jani|alia bhatt|janhvi|kriti sanon|mrunal|radhikka|sobhita|aishwarya|sonam kapoor|deepika|shanaya|nayanthara|trisha|sharmila|yami gautam|kajol|bhagyashree|rani mukerji|bharat reshma|rahul singh|pratima pandey|aartivijay|saachi pasari|sarah & sandeep|yash pradhan)\b/i;

  const STOPWORDS = new Set([
    'the', 'a', 'an', 'in', 'on', 'at', 'for', 'of', 'to', 'with', 'and', 'is', 'are', 'as', 'by', 'from',
    'this', 'that', 'these', 'those', 'into', 'over', 'how', 'why', 'what', 'when', 'here', 'more', 'most',
    '2026', '2027', 'fashion', 'style', 'look', 'looks', 'indian', 'india', 'best', 'new', 'top', 'year', 'season'
  ]);

  function titleTokens(title) {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 2 && !STOPWORDS.has(w));
  }

  function isSimilarHeadline(tokA, tokB) {
    if (!tokA.length || !tokB.length) return false;
    const setA = new Set(tokA);
    const setB = new Set(tokB);
    let inter = 0;
    setA.forEach(w => { if (setB.has(w)) inter++; });
    const union = setA.size + setB.size - inter;
    const jaccard = union ? inter / union : 0;
    const overlapMin = inter / Math.min(setA.size, setB.size);
    return jaccard >= 0.42 || (inter >= 3 && overlapMin >= 0.45);
  }

  function hasHeavyNonAscii(str) {
    const nonAscii = (str.match(/[^\x00-\x7F]/g) || []).length;
    return nonAscii > 18 && nonAscii / str.length > 0.2;
  }

  function processRawArticles(rawList) {
    if (!Array.isArray(rawList)) return [];
    const now = Date.now();
    const minTs = now - WINDOW_DAYS * 86400000;
    const maxTs = now + 48 * 3600000;

    const normalized = [];
    for (const item of rawList) {
      if (!item || typeof item !== 'object') continue;
      const link = String(item['Link'] || item.link || '').trim();
      if (!/^https?:\/\//i.test(link)) continue;

      const source = decodeEntities(String(item['Source'] || item.source || 'Editorial Desk'));
      const rawTitle = String(item['Title'] || item.title || '').trim();
      const title = cleanHeadline(rawTitle, source);
      if (!title || title.length < 14) continue;
      if (hasHeavyNonAscii(title)) continue;

      const pubTs = Date.parse(item['Published Date'] || item.publishedDate || '');
      if (Number.isNaN(pubTs) || pubTs < minTs || pubTs > maxTs) continue;

      const colTs = Date.parse(item['Collected Date'] || item.collectedDate || '') || pubTs;
      const category = decodeEntities(String(item['Category'] || item.category || 'Fashion'));
      const section = decodeEntities(String(item['Section'] || item.section || 'Fashion Buzz'));
      const summaryRaw = decodeEntities(String(item['Summary'] || item['Description'] || item.summary || ''));
      const rawImg = String(item['Image URL'] || item['Image'] || item.imageUrl || item.image || '').trim();
      const imageUrl = /^https?:\/\//i.test(rawImg) ? rawImg : '';

      const hay = `${title} ${source} ${category}`;
      const contentText = `${title} ${summaryRaw}`;
      if (SPAM_SOURCE_RE.test(source) || SPAM_TEXT_RE.test(hay)) continue;
      if (NON_FASHION_RE.test(hay)) continue;
      if (NON_APPAREL_RE.test(hay)) continue;
      if (MENS_ONLY_RE.test(hay) && !WOMENS_OVERRIDE_RE.test(title)) continue;
      // Check fashion relevance strictly on the headline/summary so off-topic RSS items tagged "Celebrity Fashion" are excluded
      if (!FASHION_SIGNAL_RE.test(contentText)) continue;

      const isIndia = INDIA_SOURCE_RE.test(source) || INDIA_TEXT_RE.test(`${title} ${category}`);
      normalized.push({
        title,
        link,
        source,
        category,
        section,
        summaryRaw,
        imageUrl,
        pubTs,
        colTs,
        pubFormatted: formatDate(pubTs),
        isIndia,
        tokens: titleTokens(title)
      });
    }

    // Sort strictly newest first
    normalized.sort((a, b) => (b.pubTs - a.pubTs) || (b.colTs - a.colTs));

    // Deduplicate by exact URL and near-identical syndicated headlines
    const seenLinks = new Set();
    const deduped = [];
    for (const art of normalized) {
      if (seenLinks.has(art.link)) continue;
      const isDupTitle = deduped.some(kept => isSimilarHeadline(art.tokens, kept.tokens));
      if (isDupTitle) continue;
      seenLinks.add(art.link);
      deduped.push(art);
    }

    return deduped;
  }

  /* ---------- 3. DYNAMIC TREND RADAR THEME CLUSTERING & ACTRESS DETECTION ---------- */
  // Evaluates live 30-day articles dynamically across editorial fashion themes; requires >= 2 independent sources per trend.
  const INDIAN_ACTRESSES = [
    'Alia Bhatt', 'Deepika Padukone', 'Mrunal Thakur', 'Radhikka Madan', 'Kriti Sanon',
    'Janhvi Kapoor', 'Sonam Kapoor', 'Sobhita Dhulipala', 'Aishwarya Rai', 'Kareena Kapoor',
    'Priyanka Chopra', 'Ananya Panday', 'Kiara Advani', 'Taapsee Pannu', 'Shraddha Kapoor',
    'Bhumi Pednekar', 'Tara Sutaria', 'Katrina Kaif', 'Rashmika Mandanna', 'Shanaya Kapoor',
    'Khushi Kapoor', 'Mouni Roy', 'Soha Ali Khan', 'Kajol', 'Rasha Thadani',
    'Trisha Krishnan', 'Yami Gautam', 'Nayanthara', 'Bhavitha Mandava', 'Simone Ashley', 'Sharvari'
  ];
  const INTL_ICONS = [
    'Kate Moss', 'Kate Middleton', 'Naomi Campbell', 'Rihanna', 'Zendaya',
    'Olivia Rodrigo', 'Jennifer Lawrence', 'Hailey Bieber', 'Gigi Hadid', 'Anne Hathaway'
  ];

  const THEME_AXES = [
    {
      id: 'ethnic_craft',
      title: 'Everyday Sarees & Craft',
      re: /\b(saree|sari|lehenga|anarkali|kurta|handloom|khadi|patola|weave|habaspuri|bridal|ethnic wear|indian craft|sindoori)\b/i,
      queryTerms: '(saree OR lehenga OR anarkali OR kurta) fashion',
      trendPattern: 'saree|sari|lehenga|anarkali|kurta|handloom|ethnic',
      preferWestern: false,
      what: 'Handwoven sarees, kurta sets and Indian craft details are showing up everywhere from everyday outfits to global red carpets.',
      tip: 'Pair a breezy cotton saree or embroidered kurta with minimal jewellery and comfy flats for an easy daytime look.'
    },
    {
      id: 'sustainable_bio',
      title: 'Thrift Finds & Plant-Based Fabrics',
      re: /\b(sustainab|waste|upcycl|resale|secondhand|banana fibre|seaweed|cactus|lichen|coffee sacks|scrap metal|bio|circular)\b/i,
      queryTerms: '(sustainable OR vintage OR upcycled OR rewear) dress fashion',
      trendPattern: 'sustainab|rewear|upcycl|vintage|eco|dress|gown',
      preferWestern: true,
      what: 'More labels and shoppers are reaching for pre-loved pieces and clever plant-based fabrics instead of fast-fashion basics.',
      tip: 'Mix one thrifted jacket or upcycled top with your everyday jeans and tee to make a simple outfit feel one-of-a-kind.'
    },
    {
      id: 'silhouettes_denim',
      title: 'Wide-Leg & Relaxed Fits',
      re: /\b(wide-leg|jeans|denim|below the knee|midi|maxi|oversized|silhouette|trousers|velvet tailoring|relaxed|proportion)\b/i,
      queryTerms: '("wide-leg" OR jeans OR denim OR oversized) "street style"',
      trendPattern: 'wide-leg|wide leg|jeans|denim|oversized|trousers|midi|maxi|street style',
      preferWestern: true,
      what: 'Roomy jeans, below-the-knee hems and easy co-ord sets are taking over from tight fits for everyday dressing.',
      tip: 'Balance wide-leg jeans or flowy trousers with a tucked-in fitted top and clean sneakers or pointed flats.'
    },
    {
      id: 'occasion_redcarpet',
      title: 'Modern Party & Festive Dressing',
      re: /\b(corset|gown|red carpet|wedding|mehendi|sangeet|cocktail|cannes|awards|restyle|pastel|silver gown|couture)\b/i,
      queryTerms: '(gown OR corset OR bustier OR "cocktail dress") fashion',
      trendPattern: 'gown|corset|bustier|cocktail dress|sequin|metallic|midi dress|evening dress',
      preferWestern: true,
      what: 'Fitted corsets paired with flowy skirts, metallic gowns and rewearable festive pieces are leading party and wedding season.',
      tip: 'Style a structured corset or festive top with a simple satin skirt or wide-leg pants so one standout piece does the work.'
    },
    {
      id: 'genz_street',
      title: 'Comfy Layers & Retro Throws',
      re: /\b(gen z|millennial|street style|oversized|tie-dye|y2k|retro|comfort meets style|70s|vintage)\b/i,
      queryTerms: '(oversized OR "street style" OR blazer OR denim) fashion',
      trendPattern: 'oversized|street style|blazer|denim|y2k|retro|airport look|casual',
      preferWestern: true,
      what: 'Oversized layers and nostalgic early-2000s details are blending into effortless, laid-back weekend outfits.',
      tip: 'Throw an oversized blazer or shirt over relaxed denim and chunky sneakers for a quick, pulled-together street look.'
    },
    {
      id: 'winter_layering',
      title: 'Cosy Knits & Tailored Coats',
      re: /\b(winter|faux-fur|cashmere|knit|coat|jacket|checked coat|leather trousers|layering|fall layers)\b/i,
      queryTerms: '(coat OR trench OR sweater OR knitwear OR cardigan) fashion',
      trendPattern: 'coat|trench|knit|knitwear|sweater|cardigan|jacket|turtleneck|layering',
      preferWestern: true,
      what: 'Soft sweaters layered under belted coats and sharp tailored separates are anchoring cool-weather wardrobes.',
      tip: 'Layer a fine knit under a long neutral coat and add leather trousers or boots to stay warm without looking bulky.'
    },
    {
      id: 'accessories_bags',
      title: 'Statement Bags & Scarves',
      re: /\b(scarf|triangle scarf|handbag|monogram|tote|accessories|footwear|steve madden|lavie|mokobara|emerald jewels)\b/i,
      queryTerms: '(handbag OR tote OR "ballet flats" OR scarf) fashion',
      trendPattern: 'bag|handbag|tote|scarf|flats|boots|heels|shoes|accessories',
      preferWestern: true,
      what: 'Standout handbags, knotted scarves and bold earrings are becoming the quickest way to refresh a simple outfit.',
      tip: 'Keep your outfit clean and neutral, then add one colourful bag or patterned scarf to pull the whole look together.'
    },
    {
      id: 'colour_shifts',
      title: 'Unexpected Pops of Colour',
      re: /\b(pop of colour|pops of red|unexpected colour|pale-yellow|cobalt blue|burgundy|pastel|colour-block|monochrome)\b/i,
      queryTerms: '(burgundy OR cobalt OR monochrome OR "butter yellow") fashion',
      trendPattern: 'burgundy|cobalt|red|pastel|yellow|monochrome|colour|blazer|dress',
      preferWestern: true,
      what: 'Rich shades like burgundy, cobalt blue and soft butter yellow are stepping in to brighten all-neutral closets.',
      tip: 'Start simple by adding a bright blazer, colourful bag or jewel-toned top over your go-to denim or beige basics.'
    },
    {
      id: 'office_tailoring',
      title: 'Easy Workwear Tailoring',
      re: /\b(officewear|workwear|blazer|tailoring|minimalist|capsule|without excess|suit)\b/i,
      queryTerms: '(blazer OR pantsuit OR "power suit" OR monochrome) fashion',
      trendPattern: 'blazer|suit|pantsuit|tailor|trousers|monochrome|workwear',
      preferWestern: true,
      what: 'Relaxed blazers and matching trouser sets are making work outfits feel sharper without ever feeling stiff.',
      tip: 'Wear a matching blazer and wide-leg trousers over a crisp white tee and loafers for easy desk-to-dinner dressing.'
    }
  ];

  function extractActressesForTrend(trendMatches, allArticles) {
    const counts = new Map();
    const scanList = (list, baseWeight) => {
      list.forEach(art => {
        const txt = `${art.title} ${art.summaryRaw}`.toLowerCase();
        INDIAN_ACTRESSES.forEach(name => {
          if (txt.includes(name.toLowerCase())) {
            const cur = counts.get(name) || { name, isIndian: true, score: 0 };
            cur.score += baseWeight;
            counts.set(name, cur);
          }
        });
        INTL_ICONS.forEach(name => {
          if (txt.includes(name.toLowerCase())) {
            const cur = counts.get(name) || { name, isIndian: false, score: 0 };
            cur.score += baseWeight;
            counts.set(name, cur);
          }
        });
      });
    };

    // Strongly prioritize actresses appearing directly in articles about this trend
    scanList(trendMatches, 6);
    // Supplement with Indian actresses appearing elsewhere in the live 30-day fashion feed
    scanList(allArticles, 1);

    const ranked = [...counts.values()].sort((a, b) => {
      if (a.isIndian !== b.isIndian) return a.isIndian ? -1 : 1;
      return b.score - a.score;
    });

    // Guarantee Indian style icons if earlier cards claimed the top names or the 30-day dataset has few named actresses
    ['Alia Bhatt', 'Deepika Padukone', 'Kareena Kapoor', 'Ananya Panday', 'Janhvi Kapoor', 'Sobhita Dhulipala'].forEach(fallback => {
      if (!ranked.some(r => r.name === fallback)) {
        ranked.push({ name: fallback, isIndian: true, score: 0.1 });
      }
    });

    return ranked.slice(0, 8);
  }

  function buildTrendRadar(articles) {
    if (!articles.length) return [];

    // Score every theme axis against actual article headlines (not just broad RSS category tags)
    const scoredAxes = THEME_AXES.map(axis => {
      const matches = articles.filter(a => axis.re.test(`${a.title} ${a.summaryRaw}`));
      const sources = new Set(matches.map(m => m.source.toLowerCase()));
      if (matches.length < 2 || sources.size < 2) return null;

      const indiaCount = matches.filter(m => m.isIndia).length;
      const radarCount = matches.filter(m => m.section === 'Trend Radar').length;
      const avgAgeDays = matches.reduce((s, m) => s + (Date.now() - m.pubTs) / 86400000, 0) / matches.length;

      const score =
        sources.size * 3.0 +
        matches.length * 1.2 +
        indiaCount * 1.8 +
        radarCount * 1.4 -
        avgAgeDays * 0.08;

      return { axis, matches, sourcesCount: sources.size, indiaCount, score };
    })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

    // Greedily pick up to 3 distinct themes with non-overlapping supporting articles
    const usedLinks = new Set();
    const chosen = [];

    for (const candidate of scoredAxes) {
      if (chosen.length >= 3) break;
      const available = candidate.matches.filter(m => !usedLinks.has(m.link));
      const uniqueSources = new Set(available.map(m => m.source.toLowerCase()));
      if (available.length < 2 || uniqueSources.size < 2) continue;

      const picked = [];
      const seenSrc = new Set();
      for (const m of available) {
        if (picked.length >= 4) break;
        const sk = m.source.toLowerCase();
        if (seenSrc.has(sk)) continue;
        seenSrc.add(sk);
        picked.push(m);
      }
      if (picked.length < 2) continue;

      picked.forEach(p => usedLinks.add(p.link));
      const actresses = extractActressesForTrend(candidate.matches, articles);
      const directArticles = candidate.matches
        .filter(m => actresses.some(a => m.title.toLowerCase().includes(a.name.toLowerCase())))
        .slice(0, 4)
        .map(m => ({ title: m.title, link: m.link, source: m.source, pubTs: m.pubTs }));

      chosen.push({
        id: candidate.axis.id,
        title: candidate.axis.title,
        what: candidate.axis.what,
        tip: candidate.axis.tip,
        queryTerms: candidate.axis.queryTerms,
        trendPattern: candidate.axis.trendPattern,
        preferWestern: candidate.axis.preferWestern,
        actresses,
        directArticles,
        evidence: picked,
        imageCandidates: [],
        activeImageIdx: 0,
        imagesResolved: false
      });
    }

    return chosen;
  }

  /* ---------- 4. FASHION BUZZ BALANCING (60-70% INDIA / 30-40% GLOBAL) ---------- */
  function buildSummary(art) {
    if (art.summaryRaw && art.summaryRaw.length > 25) return art.summaryRaw;
    const cat = art.category || 'Fashion';
    const region = art.isIndia ? 'Indian fashion' : 'international fashion';
    if (/week|runway/i.test(cat)) {
      return `Runway and fashion week coverage from ${art.source} tracking ${region} developments.`;
    }
    if (/campaign/i.test(cat)) {
      return `Campaign and collection spotlight from ${art.source} in ${region}.`;
    }
    if (/collab/i.test(cat)) {
      return `Brand partnership and collaboration update from ${art.source} shaping ${region}.`;
    }
    if (/launch/i.test(cat)) {
      return `New label and category launch report from ${art.source} in ${region}.`;
    }
    if (/celeb/i.test(cat)) {
      return `Celebrity and red-carpet style report from ${art.source} spotlighting ${region}.`;
    }
    return `Recent ${cat.toLowerCase()} report from ${art.source} covering ${region}.`;
  }

  function buildFashionBuzz(articles) {
    // Prefer Fashion Buzz section entries, then allow remaining industry stories if needed to reach 10-15 items
    const buzzPool = articles.filter(a => a.section === 'Fashion Buzz');
    const pool = buzzPool.length >= 10 ? buzzPool : articles;

    const indiaPool = pool.filter(a => a.isIndia);
    const intlPool = pool.filter(a => !a.isIndia);

    const TARGET = Math.min(14, pool.length);
    let wantIndia = Math.round(TARGET * 0.65); // ~64-67% India
    let wantIntl = TARGET - wantIndia;         // ~33-36% International

    if (indiaPool.length < wantIndia) {
      wantIndia = indiaPool.length;
      wantIntl = Math.min(intlPool.length, TARGET - wantIndia);
    }
    if (intlPool.length < wantIntl) {
      wantIntl = intlPool.length;
      wantIndia = Math.min(indiaPool.length, TARGET - wantIntl);
    }

    const selected = [
      ...indiaPool.slice(0, wantIndia),
      ...intlPool.slice(0, wantIntl)
    ].sort((a, b) => (b.pubTs - a.pubTs) || (b.colTs - a.colTs));

    return selected.map(a => ({
      ...a,
      summary: buildSummary(a)
    }));
  }

  /* ---------- 5. LIVE FETCH + SHORT CACHE + 30-MIN AUTO REFRESH ---------- */
  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.raw)) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function writeCache(rawArticles) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        fetchedAt: Date.now(),
        raw: rawArticles
      }));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  async function fetchFromSource(url, force = false) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      const res = await fetch(url, {
        cache: force ? 'no-store' : 'default',
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Unexpected response format');
      return data;
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchLiveDataset(force = false) {
    // Prefer same-origin Netlify proxy first on HTTP(S) to avoid Google Apps Script CORS/redirect delay
    if (/^https?:$/i.test(window.location.protocol)) {
      try {
        const proxyTarget = force ? `${PROXY_URL}?fresh=1` : PROXY_URL;
        return await fetchFromSource(proxyTarget, force);
      } catch (proxyErr) {
        return await fetchFromSource(APPS_SCRIPT_URL, true);
      }
    }
    return await fetchFromSource(APPS_SCRIPT_URL, true);
  }

  /* ---------- 6. UI STATE & RENDERERS ---------- */
  const trMount = document.getElementById('tr-live');
  const bzMount = document.getElementById('bz-live');
  if (!trMount || !bzMount) {
    // Silent headless warm-up when pre-loaded from other Merror pages
    (async () => {
      try {
        const cached = readCache();
        let raw = cached?.raw;
        if (!cached || !Array.isArray(raw) || (Date.now() - cached.fetchedAt) >= SHORT_CACHE_MS) {
          raw = await fetchLiveDataset(false);
          writeCache(raw);
        }
        const trends = buildTrendRadar(processRawArticles(raw));
        await resolveTrendArticleImages(trends, true);
      } catch (e) {
        // Silent no-op on offline/static preview
      }
    })();
    return;
  }

  const ui = {
    status: 'loading', // 'loading' | 'live' | 'cached' | 'error'
    lastSyncTs: null,
    isRefreshing: false,
    articles: [],
    trends: [],
    buzz: [],
    buzzFilter: 'all', // 'all' | 'india' | 'intl'
    openDrawerIdx: null
  };

  function renderMediaSlot(t, i) {
    const cand = t.imageCandidates[t.activeImageIdx];
    if (cand && cand.url) {
      const cap = cand.actress ? `${cand.actress} · Via ${cand.source}` : `Via ${cand.source}`;
      return `
        <div class="wp-tmedia">
          <img src="${esc(cand.url)}" alt="${esc(cand.articleTitle || cand.actress || t.title)}" loading="lazy" referrerpolicy="no-referrer" data-timg="${i}">
          <span class="wp-tbadge">0${i + 1}</span>
          <span class="wp-tsrc-cap">${esc(cap)}</span>
        </div>`;
    }
    if (!t.imagesResolved) {
      return `
        <div class="wp-tmedia loading" aria-label="Finding actress fashion photograph">
          <span class="wp-tbadge">0${i + 1}</span>
        </div>`;
    }
    // Clean editorial fallback (never an unrelated stock photo)
    return `
      <div class="wp-tmedia">
        <div class="wp-tmedia-fallback">
          <strong>0${i + 1}</strong>
          <span>${esc(t.title)}</span>
        </div>
      </div>`;
  }

  function renderTrendRadar() {
    if (ui.status === 'loading' && !ui.articles.length) {
      trMount.innerHTML = `
        <div class="wp-skel-grid" aria-label="Loading trends">
          <div class="wp-skel"></div><div class="wp-skel"></div><div class="wp-skel"></div>
        </div>`;
      return;
    }

    if (ui.status === 'error' && !ui.articles.length) {
      trMount.innerHTML = `
        <div class="wp-state">
          <h3 class="h3">Unable to load Trend Radar right now</h3>
          <p>We could not reach the live news feed. Click Retry below—automatic retry is also scheduled.</p>
          <button type="button" class="btn solid mt2" id="wp-retry-btn">Retry Live Feed</button>
        </div>`;
      return;
    }

    if (!ui.trends.length) {
      trMount.innerHTML = `
        <div class="wp-state">
          <h3 class="h3">Watching for emerging multi-source trends</h3>
          <p>Trend Radar only features themes backed by multiple independent fashion reports in the past 30 days. Explore the latest individual stories in Fashion Buzz below.</p>
        </div>`;
      return;
    }

    const colClass = ui.trends.length === 1 ? 'one' : ui.trends.length === 2 ? 'two' : '';
    trMount.innerHTML = `
      <div class="wp-trends ${colClass}">
        ${ui.trends.map((t, i) => `
          <article class="wp-tcard fade">
            ${renderMediaSlot(t, i)}
            <div class="wp-tbody">
              <h3 class="wp-ttitle">${esc(t.title)}</h3>
              <p class="wp-tsum">${esc(t.what)}</p>
              <p class="wp-ttip"><b>Style it:</b> ${esc(t.tip)}</p>
              <div class="wp-tfoot">
                <button type="button" class="wp-texplore-btn" data-open-drawer="${i}">Explore stories (${t.evidence.length}) →</button>
              </div>
            </div>
            <div class="wp-tdrawer ${ui.openDrawerIdx === i ? 'open' : ''}" role="region" aria-label="Supporting articles for ${esc(t.title)}">
              <div class="wp-tdrawer-head">
                <span class="eyebrow red">Supporting Stories (${t.evidence.length})</span>
                <button type="button" class="wp-tdrawer-close" data-close-drawer>Close ×</button>
              </div>
              <div class="wp-texplore-list">
                ${t.evidence.map(ev => `
                  <a class="wp-tevid-link" href="${esc(ev.link)}" target="_blank" rel="noopener noreferrer">
                    <b>${esc(ev.title)}</b>
                    <small>${esc(ev.source)} · ${esc(ev.pubFormatted)} ↗</small>
                  </a>`).join('')}
              </div>
            </div>
          </article>`).join('')}
      </div>`;

    // Attach load-error fallback cascade across supporting articles (never unrelated stock photos)
    trMount.querySelectorAll('img[data-timg]').forEach(imgEl => {
      imgEl.addEventListener('error', () => {
        const idx = Number(imgEl.dataset.timg);
        const trend = ui.trends[idx];
        if (!trend) return;
        trend.activeImageIdx++;
        renderTrendRadar();
      }, { once: true });
    });
  }

  function renderFashionBuzz() {
    if (ui.status === 'loading' && !ui.articles.length) {
      bzMount.innerHTML = `
        <div class="wp-skel-grid" aria-label="Loading fashion buzz">
          <div class="wp-skel"></div><div class="wp-skel"></div><div class="wp-skel"></div>
        </div>`;
      return;
    }

    if (ui.status === 'error' && !ui.articles.length) {
      bzMount.innerHTML = `
        <div class="wp-state">
          <h3 class="h3">Fashion Buzz is temporarily unavailable</h3>
          <p>Please check your connection or retry in a moment.</p>
        </div>`;
      return;
    }

    const filtered = ui.buzzFilter === 'india'
      ? ui.buzz.filter(a => a.isIndia)
      : ui.buzzFilter === 'intl'
      ? ui.buzz.filter(a => !a.isIndia)
      : ui.buzz;

    const indiaCount = ui.buzz.filter(a => a.isIndia).length;
    const intlCount = ui.buzz.length - indiaCount;

    if (!ui.buzz.length) {
      bzMount.innerHTML = `
        <div class="wp-state">
          <h3 class="h3">No recent fashion updates in the last 30 days</h3>
          <p>New stories collected in the live database will appear here automatically.</p>
        </div>`;
      return;
    }

    bzMount.innerHTML = `
      <div class="wp-buzz-head">
        <div class="chips" role="group" aria-label="Filter stories by region">
          <button type="button" class="chip ${ui.buzzFilter === 'all' ? 'on' : ''}" data-bfilter="all">All (${ui.buzz.length})</button>
          <button type="button" class="chip ${ui.buzzFilter === 'india' ? 'on' : ''}" data-bfilter="india">India (${indiaCount})</button>
          <button type="button" class="chip ${ui.buzzFilter === 'intl' ? 'on' : ''}" data-bfilter="intl">Global (${intlCount})</button>
        </div>
        <span class="small">Curated fashion coverage · Newest first</span>
      </div>
      ${filtered.length ? `
        <div class="wp-buzz-grid">
          ${filtered.map(a => `
            <article class="wp-bcard fade">
              <div class="wp-bmeta">
                <div class="wp-btags">
                  <span class="wp-breg ${a.isIndia ? '' : 'intl'}">${a.isIndia ? 'India' : 'Global'}</span>
                  <span class="tag">${esc(a.category)}</span>
                </div>
                <span class="small">${esc(a.pubFormatted)}</span>
              </div>
              <a href="${esc(a.link)}" target="_blank" rel="noopener noreferrer">
                <h3 class="wp-btitle">${esc(a.title)}</h3>
              </a>
              <p class="wp-bsum">${esc(a.summary)}</p>
              <div class="wp-bfoot">
                <span>Via <b>${esc(a.source)}</b></span>
                <a class="wp-bgo" href="${esc(a.link)}" target="_blank" rel="noopener noreferrer">Read article ↗</a>
              </div>
            </article>`).join('')}
        </div>` : `
        <div class="wp-state">
          <p>No stories in this filter right now. Switch to All to see the full digest.</p>
        </div>`}`;
  }

  function renderAll() {
    renderTrendRadar();
    renderFashionBuzz();
  }

  /* ---------- 7. SYNC & LIFECYCLE ---------- */
  let retryTimer = null;

  function readImageCache() {
    try {
      const raw = localStorage.getItem(IMG_CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeImageCache(map) {
    try {
      localStorage.setItem(IMG_CACHE_KEY, JSON.stringify(map));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function trendCacheKey(t) {
    const actSig = (t.actresses || []).slice(0, 3).map(a => a.name).join('|');
    return `${t.id}::${actSig}`;
  }

  function populateTrendImageCandidates(trends, imgMap) {
    const usedUrls = new Set();
    trends.forEach(t => {
      const entry = imgMap[trendCacheKey(t)];
      const list = Array.isArray(entry?.candidates) ? entry.candidates : [];
      const unique = [];
      list.forEach(c => {
        if (c && c.imageUrl && !usedUrls.has(c.imageUrl)) {
          usedUrls.add(c.imageUrl);
          unique.push({
            url: c.imageUrl,
            actress: c.actress || '',
            source: c.source || 'Editorial',
            articleTitle: c.articleTitle || t.title
          });
        }
      });
      t.imageCandidates = unique;
      t.activeImageIdx = 0;
    });
  }

  async function resolveTrendArticleImages(trends, silent = false) {
    if (!trends.length) return;
    const now = Date.now();
    const imgCache = readImageCache();
    populateTrendImageCandidates(trends, imgCache);

    const neededTrends = trends.filter(t => {
      const entry = imgCache[trendCacheKey(t)];
      const ttl = entry?.candidates?.length ? IMG_CACHE_TTL_MS : 20 * 60 * 1000;
      return !entry || (now - (entry.ts || 0)) >= ttl;
    });

    if (!neededTrends.length) {
      trends.forEach(t => { t.imagesResolved = true; });
      if (!silent) renderTrendRadar();
      return;
    }

    try {
      const compactTrends = neededTrends.map(t => ({
        id: t.id,
        title: t.title,
        actresses: (t.actresses || []).slice(0, 6).map(a => ({ name: a.name, isIndian: !!a.isIndian })),
        queryTerms: t.queryTerms,
        trendPattern: t.trendPattern,
        preferWestern: t.preferWestern,
        directArticles: (t.directArticles || []).slice(0, 4).map(d => ({
          title: d.title,
          link: d.link,
          source: d.source,
          pubTs: d.pubTs
        }))
      }));

      // Use GET when payload fits cleanly in query string so browser & Netlify edge cache the response
      const encoded = encodeURIComponent(JSON.stringify(compactTrends));
      const getUrl = `${IMAGE_PROXY_URL}?trends=${encoded}`;
      const res = getUrl.length <= 3800
        ? await fetch(getUrl, { headers: { Accept: 'application/json' } })
        : await fetch(IMAGE_PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ trends: compactTrends })
          });

      if (res.ok) {
        const payload = await res.json();
        const resolved = payload?.trends || {};
        neededTrends.forEach(t => {
          const candidates = resolved[t.id]?.candidates || [];
          imgCache[trendCacheKey(t)] = { candidates, ts: Date.now() };
        });
        writeImageCache(imgCache);
      }
    } catch (e) {
      // Proxy unavailable (e.g., pure static preview without serverless function); clean fallback renders automatically
    } finally {
      populateTrendImageCandidates(trends, imgCache);
      trends.forEach(t => { t.imagesResolved = true; });
      if (!silent) renderTrendRadar();
    }
  }

  function applyDataset(raw, mode, syncTs) {
    const clean = processRawArticles(raw);
    ui.articles = clean;
    ui.trends = buildTrendRadar(clean);
    ui.buzz = buildFashionBuzz(clean);
    ui.status = mode;
    ui.lastSyncTs = syncTs || Date.now();
    ui.openDrawerIdx = null;
    populateTrendImageCandidates(ui.trends, readImageCache());
    renderAll();
    resolveTrendArticleImages(ui.trends);
  }

  async function syncLiveNews(force = false) {
    if (ui.isRefreshing) return;

    const cached = readCache();
    // Use short cache if explicitly within 2 minutes and not forced on manual click
    if (!force && cached && (Date.now() - cached.fetchedAt) < SHORT_CACHE_MS && ui.articles.length) {
      return;
    }

    ui.isRefreshing = true;

    try {
      const raw = await fetchLiveDataset(force);
      writeCache(raw);
      if (retryTimer) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
      applyDataset(raw, 'live', Date.now());
    } catch (err) {
      if (cached && cached.raw.length) {
        applyDataset(cached.raw, 'cached', cached.fetchedAt);
      } else {
        ui.status = 'error';
        renderAll();
      }
      if (!retryTimer) {
        retryTimer = setTimeout(() => {
          retryTimer = null;
          syncLiveNews(true);
        }, RETRY_DELAY_MS);
      }
    } finally {
      ui.isRefreshing = false;
    }
  }

  // Event delegation
  trMount.addEventListener('click', e => {
    if (e.target.id === 'wp-refresh-btn' || e.target.id === 'wp-retry-btn') {
      syncLiveNews(true);
      return;
    }
    const openBtn = e.target.closest('[data-open-drawer]');
    if (openBtn) {
      ui.openDrawerIdx = Number(openBtn.dataset.openDrawer);
      renderTrendRadar();
      return;
    }
    if (e.target.closest('[data-close-drawer]')) {
      ui.openDrawerIdx = null;
      renderTrendRadar();
    }
  });

  bzMount.addEventListener('click', e => {
    const btn = e.target.closest('[data-bfilter]');
    if (!btn) return;
    ui.buzzFilter = btn.dataset.bfilter;
    renderFashionBuzz();
  });

  // Boot: paint recent snapshot immediately; skip redundant network hit if already warmed within 2 minutes
  const initialCache = readCache();
  if (initialCache && initialCache.raw.length) {
    applyDataset(initialCache.raw, 'cached', initialCache.fetchedAt);
  } else {
    renderAll();
  }
  syncLiveNews(false);

  // Periodic automatic refresh every 30 minutes while page remains open
  setInterval(() => {
    syncLiveNews(true);
  }, AUTO_REFRESH_MS);

  // Refresh if visitor returns to an open tab after 30+ minutes
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && ui.lastSyncTs && (Date.now() - ui.lastSyncTs) >= AUTO_REFRESH_MS) {
      syncLiveNews(true);
    }
  });
})();
