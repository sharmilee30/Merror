/* MERROR — Personal Colour Analysis & Virtual Colour Try-On */
(function () {
  const mount = document.getElementById('pca-app');
  if (!mount) return;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 1. EXACT FIVE QUIZ QUESTIONS & WEIGHTS ---------- */
  // Weights: Veins 25%, Skin appearance 25%, Jewellery 20%, Pure white 20%, Sun reaction 10%
  const QUESTIONS = [
    {
      key: 'veins',
      weight: 0.25,
      q: 'What colour are the veins on your wrist?',
      opts: [
        { label: 'Mostly green', tag: 'green', w: { warm: 1.0, cool: 0, neutral: 0.1, olive: 0.35 } },
        { label: 'Mostly blue or purple', tag: 'blue', w: { cool: 1.0, warm: 0, neutral: 0.15, olive: 0.15 } },
        { label: 'A mix of both', tag: 'mix', w: { neutral: 1.0, warm: 0.2, cool: 0.2, olive: 0.45 } },
        { label: "Can't tell", tag: 'unsure', w: null }
      ]
    },
    {
      key: 'skin',
      weight: 0.25,
      q: 'How would you describe the natural appearance of your skin?',
      opts: [
        { label: 'Golden or yellowish', tag: 'golden', w: { warm: 1.0, cool: 0, neutral: 0.15, olive: 0.1 } },
        { label: 'Pinkish or rosy', tag: 'rosy', w: { cool: 1.0, warm: 0, neutral: 0.15, olive: 0 } },
        { label: 'A mix of both', tag: 'mix', w: { neutral: 1.0, warm: 0.2, cool: 0.2, olive: 0.15 } },
        // Keep Olive distinct rather than absorbing it into Warm
        { label: 'Slightly olive or greenish', tag: 'olive', w: { olive: 1.0, warm: 0, cool: 0, neutral: 0 } }
      ]
    },
    {
      key: 'jewellery',
      weight: 0.20,
      q: 'Which jewellery makes your skin look better?',
      opts: [
        { label: 'Gold', tag: 'gold', w: { warm: 1.0, cool: 0, neutral: 0.1, olive: 0.35 } },
        { label: 'Silver', tag: 'silver', w: { cool: 1.0, warm: 0, neutral: 0.1, olive: 0.25 } },
        { label: 'Both look equally good', tag: 'both', w: { neutral: 1.0, warm: 0.2, cool: 0.2, olive: 0.45 } },
        { label: 'Not sure', tag: 'unsure', w: null }
      ]
    },
    {
      key: 'white',
      weight: 0.20,
      q: 'How does your complexion look when you wear a pure white outfit?',
      opts: [
        { label: 'Brighter and more radiant', tag: 'brighter', w: { cool: 0.95, warm: 0.05, neutral: 0.4, olive: 0.2 } },
        { label: 'Dull or washed out', tag: 'washed', w: { warm: 0.95, cool: 0.05, neutral: 0.15, olive: 0.45 } },
        { label: 'No noticeable difference', tag: 'none', w: { neutral: 0.9, warm: 0.25, cool: 0.25, olive: 0.4 } },
        { label: 'Not sure', tag: 'unsure', w: null }
      ]
    },
    {
      key: 'sun',
      weight: 0.10,
      q: 'How does your skin usually react to sunlight?',
      opts: [
        { label: 'Tans easily', tag: 'tans', w: { warm: 0.85, cool: 0.05, neutral: 0.3, olive: 0.65 } },
        { label: 'Gets red or irritated initially', tag: 'red', w: { cool: 0.9, warm: 0.1, neutral: 0.25, olive: 0.1 } },
        { label: 'Gradually tans without much visible change', tag: 'gradual', w: { neutral: 0.85, warm: 0.35, cool: 0.25, olive: 0.4 } },
        { label: 'Not sure', tag: 'unsure', w: null }
      ]
    }
  ];

  const UNDERTONES = ['warm', 'cool', 'neutral', 'olive'];
  const UNDERTONE_TITLES = {
    warm: 'Warm',
    cool: 'Cool',
    neutral: 'Neutral',
    olive: 'Olive'
  };

  /* ---------- 2. EXPANDED FAMILIAR COLOUR LIBRARY (HEX USED INTERNALLY ONLY) ---------- */
  const COLOURS = [
    // REDS
    { id: 'red', name: 'Red', hex: '#B81D2A', fam: 'red', temp: 'neutral', chroma: 'clear', aff: { neutral: 8.9, cool: 8.3, olive: 7.1, warm: 6.7 }, traits: { bothMetal: 1, brightWhite: 0.9 }, note: 'a true balanced red that energizes your face without pulling too orange or too blue' },
    { id: 'cherry', name: 'Cherry Red', hex: '#A3152B', fam: 'red', temp: 'cool', chroma: 'clear', aff: { cool: 8.8, neutral: 8.7, olive: 7.4, warm: 5.5 }, traits: { bothMetal: 0.8, silver: 0.6, brightWhite: 0.9 }, note: 'a crisp berry-toned red that lifts facial contrast cleanly' },
    { id: 'wine', name: 'Wine', hex: '#68192A', fam: 'red', temp: 'cool', chroma: 'deep', aff: { cool: 9.1, olive: 8.6, neutral: 7.4, warm: 3.4 }, traits: { silver: 0.9, oliveSafe: 1.2, brightWhite: 0.7 }, note: 'deep grape-red richness flatters olive and cool tones without looking harsh' },
    { id: 'burgundy', name: 'Burgundy', hex: '#5E1220', fam: 'red', temp: 'cool', chroma: 'deep', aff: { cool: 9.3, olive: 8.3, neutral: 6.9, warm: 2.9 }, traits: { silver: 1, brightWhite: 0.8, oliveSafe: 1 }, note: 'rich wine depth sharpens facial features while keeping rosy and neutral tones balanced' },
    { id: 'maroon', name: 'Maroon', hex: '#6A1F2B', fam: 'red', temp: 'olive', chroma: 'deep', aff: { olive: 9.2, warm: 7.9, neutral: 7.3, cool: 6.0 }, traits: { oliveSafe: 1.3, gold: 0.7, washedWhite: 0.6 }, note: 'warm-deep maroon brings richness to olive and warm skin without looking harsh' },
    { id: 'brick', name: 'Brick Red', hex: '#9E3729', fam: 'red', temp: 'warm', chroma: 'muted', aff: { warm: 9.2, olive: 7.6, neutral: 5.7, cool: 1.6 }, traits: { gold: 1, washedWhite: 0.9, tans: 0.8 }, note: 'earthy warm red adds definition while harmonizing with golden undertones' },
    { id: 'rust', name: 'Rust', hex: '#8E3E22', fam: 'red', temp: 'warm', chroma: 'deep', aff: { warm: 9.4, olive: 6.9, neutral: 4.5, cool: 1.2 }, traits: { gold: 1, tans: 1, washedWhite: 1 }, note: 'rich toasted warmth adds natural definition around the face' },

    // PINKS
    { id: 'rose', name: 'Rose', hex: '#C96A86', fam: 'pink', temp: 'cool', chroma: 'soft', aff: { cool: 9.2, neutral: 7.4, olive: 4.6, warm: 2.0 }, traits: { silver: 1, redSun: 0.9 }, note: 'classic rosy pink echoes cool tones for a fresh, rested finish' },
    { id: 'blush', name: 'Blush Pink', hex: '#E6B7BE', fam: 'pink', temp: 'neutral', chroma: 'soft', aff: { neutral: 8.6, cool: 7.6, warm: 4.8, olive: 3.1 }, traits: { bothMetal: 0.8, redSun: 0.8 }, note: 'soft airy pink lends gentle warmth without overpowering delicate features' },
    { id: 'dustypink', name: 'Dusty Pink', hex: '#C38A94', fam: 'pink', temp: 'neutral', chroma: 'soft', aff: { neutral: 9.5, cool: 7.4, olive: 6.8, warm: 5.2 }, traits: { bothMetal: 1.1, noneWhite: 0.9 }, note: 'neither overly icy nor peachy, this muted pink sits comfortably in the middle' },
    { id: 'softpink', name: 'Soft Pink', hex: '#DE8EA6', fam: 'pink', temp: 'cool', chroma: 'soft', aff: { cool: 9.0, neutral: 6.5, olive: 3.5, warm: 1.5 }, traits: { silver: 1, redSun: 1 }, note: 'cool petal pink brightens rosy complexions effortlessly' },
    { id: 'magenta', name: 'Magenta', hex: '#B81D6B', fam: 'pink', temp: 'cool', chroma: 'clear', aff: { cool: 8.9, olive: 5.1, neutral: 5.3, warm: 1.3 }, traits: { silver: 1, brightWhite: 1.1, extreme: 0.6 }, note: 'vivid cool berry-pink creates bold, radiant contrast against cool complexions' },
    { id: 'hotpink', name: 'Hot Pink', hex: '#D6287C', fam: 'pink', temp: 'cool', chroma: 'clear', aff: { cool: 7.1, neutral: 4.2, olive: 3.6, warm: 1.1 }, traits: { brightWhite: 0.8, extreme: 1 }, note: 'intense bright pink demands high contrast and can overpower warm or muted undertones' },
    { id: 'berry', name: 'Berry', hex: '#8C244E', fam: 'pink', temp: 'cool', chroma: 'deep', aff: { cool: 9.3, olive: 6.8, neutral: 6.3, warm: 1.8 }, traits: { silver: 1, brightWhite: 0.9, oliveSafe: 0.7 }, note: 'deep berry richness adds crisp contrast and wakes up cool complexions' },

    // ORANGES
    { id: 'coral', name: 'Coral', hex: '#DE6B58', fam: 'orange', temp: 'warm', chroma: 'clear', aff: { warm: 9.2, neutral: 6.0, olive: 5.4, cool: 2.0 }, traits: { gold: 1, brightWhite: 0.6 }, note: 'peach-toned vibrancy wakes up the complexion and gives cheeks a healthy flush' },
    { id: 'peach', name: 'Peach', hex: '#E49B7A', fam: 'orange', temp: 'warm', chroma: 'soft', aff: { warm: 8.8, neutral: 6.4, olive: 4.9, cool: 1.8 }, traits: { gold: 0.9, washedWhite: 0.8 }, note: 'gentle peachy warmth softens shadows under the eyes without feeling heavy' },
    { id: 'apricot', name: 'Apricot', hex: '#E8A57B', fam: 'orange', temp: 'warm', chroma: 'soft', aff: { warm: 8.7, neutral: 5.9, olive: 4.5, cool: 1.4 }, traits: { gold: 1, washedWhite: 0.8 }, note: 'soft sunlit orange-peach brightens golden undertones gently' },
    { id: 'terracotta', name: 'Terracotta', hex: '#B86A4A', fam: 'orange', temp: 'warm', chroma: 'muted', aff: { warm: 9.6, olive: 7.5, neutral: 5.5, cool: 1.5 }, traits: { gold: 1, washedWhite: 1, tans: 1 }, note: 'baked clay warmth brings golden radiance to the skin without overpowering it' },
    { id: 'burntorange', name: 'Burnt Orange', hex: '#C25627', fam: 'orange', temp: 'warm', chroma: 'deep', aff: { warm: 9.1, olive: 6.6, neutral: 4.1, cool: 0.9 }, traits: { gold: 1.1, tans: 1, washedWhite: 0.9 }, note: 'rich spiced orange delivers high-impact warmth for golden complexions' },
    { id: 'brightorange', name: 'Bright Orange', hex: '#F26419', fam: 'orange', temp: 'warm', chroma: 'clear', aff: { warm: 5.2, olive: 2.8, neutral: 2.4, cool: 0.5 }, traits: { extreme: 1 }, note: 'very bright orange can overpower softer complexions and cast strong reflections' },

    // YELLOWS
    { id: 'mustard', name: 'Mustard', hex: '#C7962E', fam: 'yellow', temp: 'warm', chroma: 'muted', aff: { warm: 9.1, olive: 6.6, neutral: 3.6, cool: 0.6 }, traits: { gold: 1.3, tans: 1, washedWhite: 1, oliveSafe: 0.7 }, note: 'golden-amber pigment echoes warm skin cues and lifts natural glow' },
    { id: 'butter', name: 'Butter Yellow', hex: '#EFE0A8', fam: 'yellow', temp: 'warm', chroma: 'soft', aff: { warm: 8.4, neutral: 6.4, olive: 4.6, cool: 2.1 }, traits: { gold: 0.8, washedWhite: 1 }, note: 'creamy pale yellow gives soft daylight glow without harshness' },
    { id: 'amber', name: 'Amber', hex: '#D48C28', fam: 'yellow', temp: 'warm', chroma: 'clear', aff: { warm: 9.0, olive: 6.2, neutral: 3.9, cool: 0.8 }, traits: { gold: 1.2, tans: 0.9 }, note: 'honeyed golden warmth complements sun-warmed skin naturally' },
    { id: 'gold', name: 'Gold', hex: '#C2A04E', fam: 'yellow', temp: 'warm', chroma: 'muted', aff: { warm: 8.9, olive: 7.2, neutral: 5.5, cool: 1.3 }, traits: { gold: 1.4, oliveSafe: 0.9 }, note: 'soft metallic yellow-gold highlights warm and olive skin effortlessly' },
    { id: 'brightyellow', name: 'Bright Yellow', hex: '#E0DE36', fam: 'yellow', temp: 'warm', chroma: 'clear', aff: { warm: 4.6, olive: 3.0, neutral: 2.1, cool: 0.6 }, traits: { extreme: 1 }, note: 'sharp acidic yellow sits close to skin tones and can bring out tiredness' },

    // GREENS
    { id: 'olive', name: 'Olive Green', hex: '#6B6F3E', fam: 'green', temp: 'olive', chroma: 'muted', aff: { olive: 9.4, warm: 8.7, neutral: 5.9, cool: 1.4 }, traits: { gold: 1, oliveSafe: 1.5, tans: 0.8 }, note: 'earthy green harmony complements both olive and warm complexions effortlessly' },
    { id: 'emerald', name: 'Emerald Green', hex: '#0F5A3F', fam: 'green', temp: 'cool', chroma: 'deep', aff: { cool: 9.5, olive: 8.6, neutral: 6.5, warm: 2.2 }, traits: { silver: 1.2, brightWhite: 1, oliveSafe: 1.1 }, note: 'cool jewel green creates crisp contrast and makes skin look clear and rested' },
    { id: 'forestgreen', name: 'Forest Green', hex: '#264738', fam: 'green', temp: 'olive', chroma: 'deep', aff: { olive: 9.7, cool: 7.2, neutral: 7.1, warm: 6.2 }, traits: { oliveSafe: 1.5, tans: 0.8 }, note: 'deep evergreen richness balances subtle greenish skin casts and looks polished' },
    { id: 'sage', name: 'Sage Green', hex: '#8FA189', fam: 'green', temp: 'neutral', chroma: 'soft', aff: { neutral: 9.4, olive: 8.3, warm: 6.6, cool: 5.6 }, traits: { bothMetal: 1, noneWhite: 1, oliveSafe: 1.1 }, note: 'a soft muted green that balances mixed warm and cool undertones effortlessly' },
    { id: 'mint', name: 'Mint Green', hex: '#A5D6C0', fam: 'green', temp: 'cool', chroma: 'soft', aff: { cool: 8.4, neutral: 6.5, olive: 3.6, warm: 2.2 }, traits: { silver: 0.9, redSun: 0.8 }, note: 'fresh cool mint adds lightness without overwhelming rosy or balanced skin' },
    { id: 'jade', name: 'Jade Green', hex: '#4E7A6A', fam: 'green', temp: 'olive', chroma: 'muted', aff: { olive: 9.3, neutral: 8.2, cool: 6.6, warm: 5.2 }, traits: { oliveSafe: 1.4, bothMetal: 0.8 }, note: 'a soft mineral green that blends smoothly with olive and neutral undertones' },
    { id: 'teal', name: 'Teal', hex: '#2F7573', fam: 'green', temp: 'neutral', chroma: 'muted', aff: { neutral: 9.6, olive: 8.7, cool: 7.5, warm: 6.6 }, traits: { bothMetal: 1.2, oliveSafe: 1.2, noneWhite: 0.8 }, note: 'sitting right between blue and green, teal flatters balanced and blended complexions' },
    { id: 'turquoise', name: 'Turquoise', hex: '#2FA4A9', fam: 'green', temp: 'neutral', chroma: 'clear', aff: { neutral: 8.5, cool: 7.8, warm: 6.9, olive: 6.8 }, traits: { bothMetal: 1.1, brightWhite: 0.7 }, note: 'lively blue-green clarity bridges warm and cool tones with instant freshness' },

    // BLUES
    { id: 'navy', name: 'Navy Blue', hex: '#1F2C4D', fam: 'blue', temp: 'cool', chroma: 'deep', aff: { cool: 9.6, neutral: 7.6, olive: 6.6, warm: 2.6 }, traits: { silver: 1, brightWhite: 0.9, redSun: 0.8 }, note: 'deep blue structure frames the face cleanly without draining natural colour' },
    { id: 'cobalt', name: 'Cobalt Blue', hex: '#224B9A', fam: 'blue', temp: 'cool', chroma: 'clear', aff: { cool: 9.5, neutral: 5.9, olive: 5.2, warm: 1.4 }, traits: { silver: 1.2, brightWhite: 1.2 }, note: 'clear cool blue brightens the eyes and pairs cleanly with cool skin cues' },
    { id: 'powderblue', name: 'Powder Blue', hex: '#B4CCE0', fam: 'blue', temp: 'cool', chroma: 'soft', aff: { cool: 8.4, neutral: 5.6, olive: 2.4, warm: 1.2 }, traits: { silver: 0.9, redSun: 0.8, brightWhite: 0.6 }, note: 'pale airy blue feels crisp on cool skin but can look chalky on warm or olive skin' },
    { id: 'skyblue', name: 'Sky Blue', hex: '#7FA9D6', fam: 'blue', temp: 'cool', chroma: 'soft', aff: { cool: 8.9, neutral: 6.4, olive: 3.7, warm: 1.7 }, traits: { silver: 1, redSun: 0.8 }, note: 'breezy cool blue softens contrast while keeping cool skin looking bright' },
    { id: 'denim', name: 'Denim Blue', hex: '#3E5882', fam: 'blue', temp: 'neutral', chroma: 'muted', aff: { neutral: 9.3, cool: 7.9, olive: 7.0, warm: 5.5 }, traits: { bothMetal: 1, noneWhite: 0.9 }, note: 'mid-tone indigo blue acts as an easy everyday staple across balanced skin tones' },
    { id: 'royalblue', name: 'Royal Blue', hex: '#2B54A8', fam: 'blue', temp: 'cool', chroma: 'clear', aff: { cool: 9.2, neutral: 6.1, olive: 5.0, warm: 1.6 }, traits: { silver: 1.1, brightWhite: 1.1 }, note: 'vibrant cool blue brings instant energy and clear contrast near the jawline' },
    { id: 'pastelblue', name: 'Pastel Blue', hex: '#C7DCEB', fam: 'blue', temp: 'cool', chroma: 'soft', aff: { cool: 7.5, neutral: 4.4, olive: 1.8, warm: 0.8 }, traits: { silver: 0.8, brightWhite: 0.7 }, note: 'very pale cool blue can look icy or washed out on warmer or olive skin' },

    // PURPLES
    { id: 'plum', name: 'Plum', hex: '#63344F', fam: 'purple', temp: 'olive', chroma: 'muted', aff: { olive: 9.6, neutral: 7.9, cool: 7.6, warm: 4.8 }, traits: { oliveSafe: 1.5, silver: 0.6, bothMetal: 0.8 }, note: 'muted purple sits opposite green on the colour wheel, giving olive skin instant vitality' },
    { id: 'lilac', name: 'Lilac', hex: '#C6B0D8', fam: 'purple', temp: 'cool', chroma: 'soft', aff: { cool: 8.5, neutral: 5.5, olive: 2.5, warm: 1.2 }, traits: { silver: 1, redSun: 0.8 }, note: 'soft violet-pink keeps cool complexions looking fresh and lifted' },
    { id: 'lavender', name: 'Lavender', hex: '#B0A0CE', fam: 'purple', temp: 'cool', chroma: 'soft', aff: { cool: 8.9, neutral: 5.4, olive: 2.9, warm: 1.0 }, traits: { silver: 1.1, brightWhite: 0.8, redSun: 0.9 }, note: 'cool violet tones calm redness and look crisp against cool skin' },
    { id: 'purple', name: 'Purple', hex: '#542B47', fam: 'purple', temp: 'olive', chroma: 'deep', aff: { olive: 9.4, cool: 8.0, neutral: 6.9, warm: 3.4 }, traits: { oliveSafe: 1.4, silver: 0.7, tans: 0.7 }, note: 'deep purple contrast brightens olive and cool skin and sharpens the jawline' },
    { id: 'mauve', name: 'Mauve', hex: '#9E6874', fam: 'purple', temp: 'neutral', chroma: 'muted', aff: { neutral: 9.1, olive: 7.8, warm: 5.8, cool: 7.1 }, traits: { bothMetal: 1, noneWhite: 0.8, oliveSafe: 0.8 }, note: 'muted rose-purple adds gentle definition without pulling too warm or too icy' },
    { id: 'palepurple', name: 'Pale Purple', hex: '#DACCE8', fam: 'purple', temp: 'cool', chroma: 'soft', aff: { cool: 6.8, neutral: 4.4, olive: 1.6, warm: 1.1 }, traits: { silver: 0.6 }, note: 'very light pastel purple can cast a grey veil over golden or olive complexions' },

    // BROWNS
    { id: 'chocolate', name: 'Chocolate Brown', hex: '#4A3126', fam: 'brown', temp: 'warm', chroma: 'deep', aff: { warm: 9.1, olive: 7.7, neutral: 6.4, cool: 2.4 }, traits: { gold: 0.8, tans: 0.9, washedWhite: 1 }, note: 'a warm dark brown that anchors outfits with far more softness than stark black' },
    { id: 'brown', name: 'Brown', hex: '#6F4E37', fam: 'brown', temp: 'warm', chroma: 'muted', aff: { warm: 8.9, olive: 8.7, neutral: 6.9, cool: 2.2 }, traits: { oliveSafe: 1.1, gold: 1.0, tans: 0.8 }, note: 'classic earthy brown grounds warm and olive complexions naturally' },
    { id: 'camel', name: 'Camel', hex: '#B99364', fam: 'brown', temp: 'warm', chroma: 'soft', aff: { warm: 9.0, olive: 6.6, neutral: 7.2, cool: 1.9 }, traits: { gold: 1.1, noneWhite: 0.7 }, note: 'a classic honey-tan shade that keeps warm skin looking polished and sunlit' },
    { id: 'tan', name: 'Tan', hex: '#C69F73', fam: 'brown', temp: 'warm', chroma: 'soft', aff: { warm: 8.8, neutral: 7.1, olive: 6.3, cool: 1.8 }, traits: { gold: 1, noneWhite: 0.8 }, note: 'warm golden tan blends seamlessly with golden and balanced skin tones' },
    { id: 'coffee', name: 'Coffee', hex: '#5B4033', fam: 'brown', temp: 'neutral', chroma: 'deep', aff: { warm: 8.5, olive: 8.1, neutral: 7.6, cool: 3.2 }, traits: { bothMetal: 0.7, oliveSafe: 0.9 }, note: 'a grounded roasted brown that wears cleanly across warm, olive, and neutral tones' },
    { id: 'bronze', name: 'Bronze', hex: '#8A6B38', fam: 'brown', temp: 'olive', chroma: 'muted', aff: { olive: 9.2, warm: 8.7, neutral: 6.0, cool: 1.8 }, traits: { oliveSafe: 1.3, gold: 1.2, tans: 0.9 }, note: 'warm metallic brown brings out golden-olive warmth without looking brassy' },

    // NEUTRALS & LIGHTS
    { id: 'ivory', name: 'Ivory', hex: '#F4ECE0', fam: 'neutral', temp: 'warm', chroma: 'soft', aff: { warm: 9.2, olive: 7.5, neutral: 7.8, cool: 2.8 }, traits: { washedWhite: 1.5, gold: 0.8, bothMetal: 0.6 }, note: 'soft creamy ivory brightens your face gently where stark white can feel harsh' },
    { id: 'cream', name: 'Cream', hex: '#F1E5CE', fam: 'neutral', temp: 'warm', chroma: 'soft', aff: { warm: 9.1, olive: 7.2, neutral: 7.1, cool: 2.2 }, traits: { washedWhite: 1.4, gold: 0.8 }, note: 'warm cream reflects soft light onto the face without washing out golden tones' },
    { id: 'beige', name: 'Beige', hex: '#D1BC9E', fam: 'neutral', temp: 'neutral', chroma: 'soft', aff: { neutral: 8.9, warm: 8.4, olive: 6.9, cool: 2.9 }, traits: { gold: 0.8, bothMetal: 0.9, noneWhite: 0.9 }, note: 'an easy everyday neutral that flatters balanced and warm complexions alike' },
    { id: 'oatmeal', name: 'Oatmeal', hex: '#DDD1BC', fam: 'neutral', temp: 'neutral', chroma: 'soft', aff: { neutral: 9.0, warm: 7.8, olive: 7.4, cool: 4.2 }, traits: { washedWhite: 1, bothMetal: 0.9, noneWhite: 0.8 }, note: 'a softened neutral light shade that replaces pure white with natural ease' },
    { id: 'taupe', name: 'Taupe', hex: '#8E7D6E', fam: 'neutral', temp: 'neutral', chroma: 'soft', aff: { neutral: 9.3, olive: 7.8, warm: 6.8, cool: 5.4 }, traits: { bothMetal: 1.1, noneWhite: 1 }, note: 'a balanced grey-brown neutral that pairs equally well with gold and silver' },
    { id: 'white', name: 'White', hex: '#F9FAFC', fam: 'neutral', temp: 'cool', chroma: 'clear', aff: { cool: 9.0, neutral: 5.2, olive: 3.5, warm: 1.0 }, traits: { brightWhite: 1.8, silver: 1 }, note: 'clean pure white acts like a reflector when your skin thrives on crisp contrast' },

    // GREYS & BLACK
    { id: 'softgrey', name: 'Soft Grey', hex: '#B9B7B3', fam: 'grey', temp: 'neutral', chroma: 'soft', aff: { neutral: 8.7, cool: 7.9, olive: 5.4, warm: 2.9 }, traits: { silver: 0.8, bothMetal: 0.8, noneWhite: 0.7 }, note: 'cool-neutral light grey feels effortless when balanced or rosy tones lead' },
    { id: 'grey', name: 'Grey', hex: '#888682', fam: 'grey', temp: 'neutral', chroma: 'soft', aff: { neutral: 8.9, olive: 7.3, cool: 7.0, warm: 4.2 }, traits: { bothMetal: 1, noneWhite: 0.8 }, note: 'a clean mid-tone grey that bridges warm and cool layers smoothly' },
    { id: 'charcoal', name: 'Charcoal', hex: '#34373D', fam: 'grey', temp: 'cool', chroma: 'deep', aff: { cool: 9.3, neutral: 7.5, olive: 7.1, warm: 2.6 }, traits: { silver: 1, brightWhite: 0.7, oliveSafe: 0.7 }, note: 'deep charcoal frames your features neatly with softer edge than jet black' },
    { id: 'black', name: 'Black', hex: '#141416', fam: 'grey', temp: 'cool', chroma: 'deep', aff: { cool: 7.8, neutral: 6.2, olive: 4.9, warm: 2.9 }, traits: { brightWhite: 0.8 }, note: 'pure flat black creates sharp contrast that can accentuate shadows on warm or soft skin' }
  ];

  /* ---------- 3. MAKEUP RECOMMENDATIONS (FAMILIAR NAMES, NO BRANDS/SHADES) ---------- */
  const MAKEUP = {
    warm: {
      foundation: 'Look for warm, golden, or peach-leaning foundation undertones (often described as warm, golden, or yellow-beige). Because shade numbers vary widely across skin depths, we do not suggest exact brands or shade numbers—test two nearby shades along your jawline in natural daylight to match your depth.',
      lipstick: {
        summary: 'Warm terracotta, coral, warm brown-nude, and brick red families harmonize naturally with warm skin.',
        chips: [['Terracotta', '#B65E46'], ['Coral', '#D96452'], ['Warm Nude', '#B0745B'], ['Brick Red', '#9E3228']]
      },
      blush: {
        summary: 'Peach, apricot, and warm rose blush shades melt smoothly into warm skin.',
        chips: [['Peach', '#E6836C'], ['Apricot', '#E3916E'], ['Warm Rose', '#C16E63']]
      },
      eyeshadow: {
        summary: 'Bronze, copper, warm brown, gold, and olive green families add flattering depth to the eyes.',
        chips: [['Bronze', '#8F6342'], ['Copper', '#B5633F'], ['Warm Brown', '#6B4C3B']]
      }
    },
    cool: {
      foundation: 'Look for cool, rosy, or pink-beige foundation undertones (often labelled cool or rosy). We do not recommend specific brands or shade numbers without knowing your skin depth—swatch along your lower cheek in daylight so the colour blends seamlessly.',
      lipstick: {
        summary: 'Berry, rose pink, plum, and blue-based red families brighten cool complexions.',
        chips: [['Berry', '#8C244E'], ['Cherry Red', '#A11834'], ['Rose Pink', '#C97891'], ['Plum', '#723A58']]
      },
      blush: {
        summary: 'Soft pink, cool rose, and berry blush shades give a fresh, natural flush.',
        chips: [['Soft Pink', '#DE8EA6'], ['Rose', '#C96A86'], ['Berry', '#994868']]
      },
      eyeshadow: {
        summary: 'Grey, taupe, plum, silver, and charcoal families keep eye looks crisp and balanced.',
        chips: [['Taupe', '#847882'], ['Plum', '#5B455B'], ['Soft Grey', '#B5B2B8']]
      }
    },
    neutral: {
      foundation: 'Look for neutral or balanced beige foundation undertones that sit evenly between golden and pink. Because depth cannot be read from an undertone quiz alone, avoid guessing shade numbers—compare two neutral depths along your jawline in daylight.',
      lipstick: {
        summary: 'Mauve, dusty pink, soft red, and rosy brown families keep your look naturally balanced.',
        chips: [['Mauve', '#9B6B78'], ['Dusty Pink', '#C08088'], ['Soft Red', '#A32136'], ['Rosy Brown', '#A55B64']]
      },
      blush: {
        summary: 'Dusty pink, peach-pink, and soft mauve blushes mirror neutral balance.',
        chips: [['Dusty Pink', '#C8858F'], ['Peach-Pink', '#D98C82'], ['Soft Mauve', '#AE7A8C']]
      },
      eyeshadow: {
        summary: 'Taupe, soft brown, champagne cream, and muted plum families adapt easily from day to night.',
        chips: [['Taupe', '#7D6A60'], ['Soft Brown', '#9E736E'], ['Cream', '#D9CCB4']]
      }
    },
    olive: {
      foundation: 'Look specifically for olive or neutral-olive foundation undertones, which balance subtle green-beige tones without pulling too orange or too pink. Since shade numbers depend on skin depth, test neutral-olive or warm-olive shades on your neck and jawline in daylight.',
      lipstick: {
        summary: 'Berry, plum, maroon, and terracotta-rose families brighten olive skin without looking chalky.',
        chips: [['Berry', '#7D324A'], ['Maroon', '#7B2430'], ['Terracotta Rose', '#A85B52'], ['Plum Brown', '#684049']]
      },
      blush: {
        summary: 'Mauve, muted plum, and terracotta-peach shades blend cleanly on olive complexions.',
        chips: [['Mauve', '#A66E78'], ['Plum', '#8A4E63'], ['Warm Peach', '#C67A68']]
      },
      eyeshadow: {
        summary: 'Olive green, bronze, plum, and taupe-grey families complement olive undertones effortlessly.',
        chips: [['Bronze', '#8A6B38'], ['Plum', '#583249'], ['Olive Green', '#5C613B']]
      }
    }
  };

  /* ---------- 4. STATE ---------- */
  const state = {
    stage: 'quiz', // 'quiz' | 'tryon-intro' | 'tryon-live' | 'results'
    qi: 0,
    answers: [null, null, null, null, null],
    quizTransitioning: false,
    quizResult: null,
    tryOnPool: [],
    activeTryIdx: 0,
    triedIndices: new Set(),
    preferredTryIds: new Set(),
    unsureTryPref: false,
    drapeStyle: 'crew',
    fitOffset: 0,
    cameraActive: false,
    cameraError: null,
    skippedTryOn: false,
    stream: null,
    rafId: null,
    finalResult: null,
    completionSent: false // so quiz_complete is counted once per quiz attempt
  };

  /* GA4: the visitor answered all 5 questions and is now seeing the reveal screen. */
  function trackQuizComplete() {
    if (state.completionSent || state.answers.some(a => a === null)) return;
    state.completionSent = true;
    if (window.track) window.track('quiz_complete');
  }

  /* ---------- 5. STRENGTHENED UNDERTONE ALGORITHM (75:25) ---------- */
  function computeQuizAnalysis(answers) {
    const raw = { warm: 0, cool: 0, neutral: 0, olive: 0 };
    const tempRaw = { warm: 0, cool: 0, neutral: 0 }; // Secondary lean without skin=olive
    let answeredWeight = 0;
    let tempWeight = 0;
    const cues = {};

    QUESTIONS.forEach((q, idx) => {
      const optIdx = answers[idx];
      const opt = q.opts[optIdx];
      cues[q.key] = opt ? opt.tag : 'unsure';
      if (opt && opt.w) {
        answeredWeight += q.weight;
        UNDERTONES.forEach(u => {
          raw[u] += q.weight * (opt.w[u] || 0);
        });
        if (q.key !== 'skin' || opt.tag !== 'olive') {
          tempWeight += q.weight;
          ['warm', 'cool', 'neutral'].forEach(u => {
            tempRaw[u] += q.weight * (opt.w[u] || 0);
          });
        }
      }
    });

    // Normalize purely over available informative evidence ("Can't tell"/"Not sure" = missing evidence)
    const vec = { warm: 0, cool: 0, neutral: 0, olive: 0 };
    if (answeredWeight > 0) {
      const normRaw = {};
      UNDERTONES.forEach(u => { normRaw[u] = raw[u] / answeredWeight; });
      const sumNorm = UNDERTONES.reduce((acc, u) => acc + normRaw[u], 0);
      if (sumNorm > 0) {
        UNDERTONES.forEach(u => { vec[u] = normRaw[u] / sumNorm; });
      }
    }

    // Separate lean calculation for Olive (determines whether Olive has warm, cool, or neutral characteristics)
    let oliveLean = 'neutral';
    if (tempWeight > 0) {
      const tSorted = ['warm', 'cool', 'neutral']
        .map(u => ({ u, s: tempRaw[u] / tempWeight }))
        .sort((a, b) => b.s - a.s);
      if (tSorted[0].s - tSorted[1].s >= 0.08) {
        oliveLean = tSorted[0].u;
      }
    }

    // Evaluate primary trio concordance (veins 25%, skin 25%, jewellery 20%)
    const warmCues = (cues.veins === 'green' ? 1 : 0) + (cues.skin === 'golden' ? 1 : 0) + (cues.jewellery === 'gold' ? 1 : 0) + (cues.white === 'washed' ? 0.8 : 0);
    const coolCues = (cues.veins === 'blue' ? 1 : 0) + (cues.skin === 'rosy' ? 1 : 0) + (cues.jewellery === 'silver' ? 1 : 0) + (cues.white === 'brighter' ? 0.8 : 0);
    const hasWarmCoolConflict = warmCues >= 1 && coolCues >= 1;
    const conflictStrength = Math.min(warmCues, coolCues);

    // Keep Olive distinct when natural skin appearance is olive/greenish
    let primary;
    let secondary;
    if (cues.skin === 'olive') {
      primary = 'olive';
      secondary = oliveLean;
      // Ensure olive remains distinctly represented in the normalized vector
      if (vec.olive < 0.34) {
        const boost = 0.38 - vec.olive;
        vec.olive = 0.38;
        const otherSum = vec.warm + vec.cool + vec.neutral || 1;
        ['warm', 'cool', 'neutral'].forEach(u => {
          vec[u] = Math.max(0, vec[u] - boost * (vec[u] / otherSum));
        });
      }
    } else {
      const sorted = UNDERTONES.map(u => ({ u, score: vec[u] })).sort((a, b) => b.score - a.score);
      primary = sorted[0].u;
      secondary = sorted[1].u;
    }

    const sortedAll = UNDERTONES.map(u => ({ u, score: vec[u] })).sort((a, b) => b.score - a.score);
    const margin = sortedAll[0].score - sortedAll[1].score;

    let confidence = 'High';
    let uncertaintyReason = null;

    if (answeredWeight < 0.55) {
      confidence = 'Low';
      uncertaintyReason = 'insufficient';
      if (cues.skin !== 'olive' && answeredWeight === 0) {
        primary = 'neutral';
      }
    } else if (conflictStrength >= 1.5 || (hasWarmCoolConflict && margin < 0.08 && cues.skin !== 'olive')) {
      confidence = 'Low';
      uncertaintyReason = 'contradictory';
    } else if (hasWarmCoolConflict || answeredWeight < 0.75 || (cues.skin !== 'olive' && margin < 0.12)) {
      confidence = 'Moderate';
      uncertaintyReason = hasWarmCoolConflict ? 'mixed' : 'subtle';
    }

    return {
      vec,
      primary,
      secondary,
      oliveLean,
      margin,
      answeredWeight,
      hasWarmCoolConflict,
      conflictStrength,
      confidence,
      uncertaintyReason,
      cues
    };
  }

  function computePreferenceVector(selectedColours) {
    if (!selectedColours || !selectedColours.length) return null;
    const acc = { warm: 0, cool: 0, neutral: 0, olive: 0 };
    selectedColours.forEach(c => {
      const cSum = UNDERTONES.reduce((s, u) => s + (c.aff[u] || 0), 0) || 1;
      UNDERTONES.forEach(u => {
        acc[u] += (c.aff[u] || 0) / cSum;
      });
    });
    const total = UNDERTONES.reduce((s, u) => s + acc[u], 0) || 1;
    const vec = {};
    UNDERTONES.forEach(u => { vec[u] = acc[u] / total; });
    const sorted = UNDERTONES.map(u => ({ u, score: vec[u] })).sort((a, b) => b.score - a.score);
    return {
      vec,
      top: sorted[0].u,
      second: sorted[1].u,
      selectedNames: selectedColours.map(c => c.name),
      selectedIds: new Set(selectedColours.map(c => c.id))
    };
  }

  function downgradeConfidence(conf) {
    if (conf === 'High') return 'Moderate';
    return 'Low';
  }

  function upgradeConfidence(conf) {
    if (conf === 'Moderate') return 'High';
    return conf;
  }

  /* ---------- 6. RECOMMENDATION ENGINE (6 BEST, 3 CAREFUL, 4 EXPERIMENT) ---------- */
  function scoreColour(c, vec, cues, confidence, prefInfo, oliveLean) {
    let s = 0;
    UNDERTONES.forEach(u => { s += (vec[u] || 0) * (c.aff[u] || 0); });

    // Olive sub-lean influence from remaining answers + preferences
    if (cues.skin === 'olive') {
      if (oliveLean === 'warm' && c.temp === 'warm') s += 0.9;
      if (oliveLean === 'cool' && c.temp === 'cool') s += 0.9;
      if (oliveLean === 'neutral' && c.temp === 'neutral') s += 0.9;
    }

    // Answer-specific personalization
    if (cues.white === 'washed') {
      s += (c.traits.washedWhite || 0) * 1.45;
      s -= (c.traits.brightWhite || 0) * 1.35;
    } else if (cues.white === 'brighter') {
      s += (c.traits.brightWhite || 0) * 1.35;
      s -= (c.traits.washedWhite || 0) * 0.45;
    } else if (cues.white === 'none') {
      s += (c.traits.noneWhite || 0) * 1.1;
    }

    if (cues.jewellery === 'gold') s += (c.traits.gold || 0) * 1.25;
    if (cues.jewellery === 'silver') s += (c.traits.silver || 0) * 1.25;
    if (cues.jewellery === 'both') s += (c.traits.bothMetal || 0) * 1.2;

    if (cues.skin === 'olive') s += (c.traits.oliveSafe || 0) * 1.45;
    if (cues.sun === 'tans') s += (c.traits.tans || 0) * 0.7;
    if (cues.sun === 'red') s += (c.traits.redSun || 0) * 0.7;

    if (confidence === 'Low') {
      if (c.temp === 'neutral') s += 1.35;
      if (c.traits.extreme) s -= 2.0;
    }

    // Respect user's virtual try-on preferences as a secondary signal (without forcing unselected colours as bad)
    if (prefInfo) {
      if (prefInfo.selectedIds.has(c.id)) {
        s += 1.35;
      } else {
        // Gentle alignment boost for colours sharing the preferred temperature/chroma
        const prefTempBoost = UNDERTONES.reduce((acc, u) => acc + (prefInfo.vec[u] * (c.aff[u] || 0)), 0);
        s += (prefTempBoost - 5) * 0.18;
      }
    }

    return s;
  }

  function pickDiverse(list, count, usedIds, maxPerFamily) {
    const picked = [];
    const famCount = {};
    for (const item of list) {
      if (picked.length >= count) break;
      if (usedIds.has(item.c.id)) continue;
      const fc = famCount[item.c.fam] || 0;
      if (fc >= maxPerFamily) continue;
      picked.push(item);
      usedIds.add(item.c.id);
      famCount[item.c.fam] = fc + 1;
    }
    if (picked.length < count) {
      for (const item of list) {
        if (picked.length >= count) break;
        if (usedIds.has(item.c.id)) continue;
        picked.push(item);
        usedIds.add(item.c.id);
      }
    }
    return picked;
  }

  function buildExplanation(c, role, primary, cues, prefInfo) {
    const metalNote = cues.jewellery === 'gold'
      ? 'Pairs cleanly with gold jewellery.'
      : cues.jewellery === 'silver'
      ? 'Complements silver jewellery nicely.'
      : cues.jewellery === 'both'
      ? 'Works easily with both gold and silver.'
      : '';
    const tryNote = prefInfo && prefInfo.selectedIds.has(c.id)
      ? ' Also aligns with the shade you preferred during your live try-on.'
      : '';

    if (role === 'best') {
      const capNote = c.note.charAt(0).toUpperCase() + c.note.slice(1);
      if (c.id === 'cream' && cues.white === 'washed') {
        return `Since pure white can dull your complexion, its ${c.note}. ${metalNote}${tryNote}`.trim();
      }
      if (c.id === 'white' && cues.white === 'brighter') {
        return `Because your skin brightens in pure white, its ${c.note}. ${metalNote}${tryNote}`.trim();
      }
      return `${capNote}. ${metalNote}${tryNote}`.trim();
    }
    if (role === 'careful') {
      if (c.id === 'white' && cues.white === 'washed') {
        return 'You noticed pure white leaves your skin looking dull or washed out—cream or off-white is a softer match near your face.';
      }
      if (c.temp === 'cool' && (primary === 'warm' || primary === 'olive')) {
        return `Its icy cool cast pulls away from your ${primary} undertones—${c.note}. Try wearing it below the waist or in accessories.`;
      }
      if (c.temp === 'warm' && primary === 'cool') {
        return `Its strong yellow-warm base can clash with cool rosy cues—${c.note}. Balance it with a silver accent near the neckline.`;
      }
      return `This shade sits far from your undertone balance—${c.note}.`;
    }
    return `A versatile accent to explore: ${c.note}. Style it near your face with ${cues.jewellery === 'silver' ? 'silver details' : cues.jewellery === 'gold' ? 'gold details' : 'your favourite neutrals'}.${tryNote}`.trim();
  }

  function generateRecommendations(quizRes, selectedColours) {
    const prefInfo = computePreferenceVector(selectedColours);
    const blendedVec = { ...quizRes.vec };
    let usedTryOnPrefs = false;
    let prefAlignment = 'none'; // 'none' | 'unsure' | 'supporting' | 'mixed' | 'contradicting'
    let confidence = quizRes.confidence;

    if (prefInfo) {
      usedTryOnPrefs = true;
      UNDERTONES.forEach(u => {
        blendedVec[u] = 0.75 * quizRes.vec[u] + 0.25 * prefInfo.vec[u];
      });

      // Evaluate alignment between quiz undertone and user's try-on selections
      if (quizRes.primary === 'olive') {
        if (prefInfo.vec.olive >= 0.24 || prefInfo.top === quizRes.oliveLean || prefInfo.top === 'olive') {
          prefAlignment = 'supporting';
          if (confidence === 'Moderate' && !quizRes.hasWarmCoolConflict && quizRes.answeredWeight >= 0.75) {
            confidence = upgradeConfidence(confidence);
          }
        } else {
          prefAlignment = 'mixed';
        }
      } else {
        const quizTop = quizRes.primary;
        const diff = (prefInfo.vec[prefInfo.top] || 0) - (prefInfo.vec[quizTop] || 0);
        if (prefInfo.top === quizTop || diff <= 0.05) {
          prefAlignment = 'supporting';
          if (confidence === 'Moderate' && !quizRes.hasWarmCoolConflict && quizRes.answeredWeight >= 0.75) {
            confidence = upgradeConfidence(confidence);
          }
        } else if (diff > 0.12 && !(quizTop === 'neutral' && prefInfo.vec.neutral >= 0.22)) {
          prefAlignment = 'contradicting';
          confidence = downgradeConfidence(confidence);
        } else {
          prefAlignment = 'mixed';
        }
      }
    } else if (state.unsureTryPref) {
      prefAlignment = 'unsure';
    }

    // Determine final undertone (preserving Olive as distinct when skin is olive unless overall evidence strongly shifts)
    const sortedU = UNDERTONES.map(u => ({ u, score: blendedVec[u] })).sort((a, b) => b.score - a.score);
    let primary = quizRes.cues.skin === 'olive' ? 'olive' : sortedU[0].u;
    if (quizRes.uncertaintyReason === 'insufficient' && quizRes.cues.skin !== 'olive' && (sortedU[0].score - sortedU[1].score) < 0.10) {
      primary = 'neutral';
    }
    const secondary = sortedU.find(x => x.u !== primary)?.u || quizRes.secondary;

    // Refine olive lean if user selected preferred colours
    let oliveLean = quizRes.oliveLean;
    if (primary === 'olive' && prefInfo) {
      const leanScores = ['warm', 'cool', 'neutral'].map(u => ({
        u,
        s: 0.75 * (quizRes.vec[u] || 0) + 0.25 * (prefInfo.vec[u] || 0)
      })).sort((a, b) => b.s - a.s);
      if (leanScores[0].s - leanScores[1].s >= 0.05) oliveLean = leanScores[0].u;
    }

    const ranked = COLOURS.map(c => ({
      c,
      score: scoreColour(c, blendedVec, quizRes.cues, confidence, prefInfo, oliveLean)
    })).sort((a, b) => b.score - a.score);

    const usedIds = new Set();
    const bestRaw = pickDiverse(ranked, 6, usedIds, 1);

    // Do not automatically mark user-selected favourites as "Careful With" unless there's no alternative
    const carefulPool = [...ranked]
      .filter(r => !prefInfo || !prefInfo.selectedIds.has(r.c.id))
      .reverse();
    const carefulRaw = pickDiverse(carefulPool, 3, usedIds, 1);

    const midPool = ranked.filter(r => !usedIds.has(r.c.id));
    const anchorScore = ranked[10]?.score || 5;
    const expOrdered = midPool.sort((a, b) => Math.abs(a.score - anchorScore) - Math.abs(b.score - anchorScore));
    const expRaw = pickDiverse(expOrdered, 4, usedIds, 1);

    return {
      primary,
      secondary,
      oliveLean,
      blendedVec,
      usedTryOnPrefs,
      prefInfo,
      prefAlignment,
      confidence,
      uncertaintyReason: quizRes.uncertaintyReason,
      cues: quizRes.cues,
      best: bestRaw.map(r => ({ ...r.c, reason: buildExplanation(r.c, 'best', primary, quizRes.cues, prefInfo) })),
      careful: carefulRaw.map(r => ({ ...r.c, reason: buildExplanation(r.c, 'careful', primary, quizRes.cues, prefInfo) })),
      experiment: expRaw.map(r => ({ ...r.c, reason: buildExplanation(r.c, 'experiment', primary, quizRes.cues, prefInfo) })),
      makeup: MAKEUP[primary]
    };
  }

  function buildTryOnPool(prelimRecs) {
    // Up to 4 diverse colours selected from quiz answers & preliminary analysis (shuffled, unlabelled)
    const candidates = [
      prelimRecs.best[0],
      prelimRecs.best[2] || prelimRecs.best[1],
      prelimRecs.experiment[0],
      prelimRecs.careful[0]
    ].filter(Boolean);

    const seed = state.answers.reduce((acc, v, i) => acc + ((v ?? 1) + 1) * (i + 3), 0);
    const arr = [...candidates];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (seed + i * 7) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.slice(0, 4);
  }

  /* ---------- 7. POSITION-ONLY TRACKING + REALISTIC FABRIC DRAPE ---------- */
  // Note: Camera pixels are used ONLY to position the neck/shoulder overlay & match room brightness—never to judge complexion or predict undertone.
  let mpLandmarker = null;
  let mpLoading = false;
  let mpLastVideoTime = -1;

  async function initMediaPipeIfOnline() {
    if (mpLandmarker || mpLoading) return;
    mpLoading = true;
    try {
      const vision = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm');
      const fileset = await vision.FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      mpLandmarker = await vision.FaceLandmarker.createFromOptions(fileset, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
          delegate: 'GPU'
        },
        runningMode: 'VIDEO',
        numFaces: 1
      });
    } catch (err) {
      mpLandmarker = null;
    } finally {
      mpLoading = false;
    }
  }

  const anchor = { cx: 0.5, chinY: 0.50, faceW: 0.25, roomLum: 0.92 };
  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = 72;
  sampleCanvas.height = 54;
  const sampleCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

  let weavePattern = null;
  function getWeavePattern(ctx) {
    if (weavePattern) return weavePattern;
    const p = document.createElement('canvas');
    p.width = 12;
    p.height = 12;
    const px = p.getContext('2d');
    px.fillStyle = 'rgba(255,255,255,0.035)';
    for (let y = 0; y < 12; y += 3) px.fillRect(0, y, 12, 1);
    px.fillStyle = 'rgba(0,0,0,0.045)';
    for (let x = 0; x < 12; x += 3) px.fillRect(x, 0, 1, 12);
    weavePattern = ctx.createPattern(p, 'repeat');
    return weavePattern;
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function shadeRgb(rgb, factor) {
    const clamp = v => Math.max(0, Math.min(255, Math.round(v)));
    return `rgb(${clamp(rgb.r * factor)}, ${clamp(rgb.g * factor)}, ${clamp(rgb.b * factor)})`;
  }

  function trackOverlayPosition(video) {
    if (!video || video.readyState < 2 || !video.videoWidth) return;
    const w = sampleCanvas.width;
    const h = sampleCanvas.height;
    sampleCtx.save();
    sampleCtx.translate(w, 0);
    sampleCtx.scale(-1, 1);
    sampleCtx.drawImage(video, 0, 0, w, h);
    sampleCtx.restore();

    const data = sampleCtx.getImageData(0, 0, w, h).data;
    let skinN = 0;
    const ys = [];
    const xs = [];
    let totalLum = 0, lumCount = 0;

    for (let y = 2; y < Math.floor(h * 0.78); y++) {
      for (let x = Math.floor(w * 0.16); x < Math.floor(w * 0.84); x++) {
        const idx = (y * w + x) * 4;
        const r = data[idx], g = data[idx + 1], b = data[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        totalLum += lum;
        lumCount++;

        if (!mpLandmarker) {
          const Y = 16 + (65.481 * r + 128.553 * g + 24.966 * b) / 255;
          const Cb = 128 + (-37.797 * r - 74.203 * g + 112 * b) / 255;
          const Cr = 128 + (112 * r - 93.786 * g - 18.214 * b) / 255;
          if (Y > 45 && Cb >= 76 && Cb <= 132 && Cr >= 131 && Cr <= 176) {
            skinN++;
            xs.push(x / w);
            ys.push(y / h);
          }
        }
      }
    }

    if (lumCount > 0) {
      const avgRoom = totalLum / lumCount;
      const targetLum = Math.max(0.70, Math.min(1.06, 0.62 + avgRoom * 0.65));
      anchor.roomLum += (targetLum - anchor.roomLum) * 0.12;
    }

    if (!mpLandmarker && skinN >= 45) {
      xs.sort((a, b) => a - b);
      ys.sort((a, b) => a - b);
      const medX = xs[Math.floor(xs.length * 0.5)];
      const p15x = xs[Math.floor(xs.length * 0.15)];
      const p85x = xs[Math.floor(xs.length * 0.85)];
      const chinEst = ys[Math.floor(ys.length * 0.86)];
      const estW = Math.max(0.18, Math.min(0.42, (p85x - p15x) * 1.15));

      anchor.cx += (medX - anchor.cx) * 0.16;
      anchor.chinY += (Math.max(0.28, Math.min(0.72, chinEst)) - anchor.chinY) * 0.16;
      anchor.faceW += (estW - anchor.faceW) * 0.14;
    }
  }

  function updateMediaPipeLandmarks(video) {
    if (!mpLandmarker || !video || video.readyState < 2) return;
    if (video.currentTime === mpLastVideoTime) return;
    mpLastVideoTime = video.currentTime;
    try {
      const res = mpLandmarker.detectForVideo(video, performance.now());
      const lm = res?.faceLandmarks?.[0];
      if (!lm) return;
      const chin = lm[152];
      const leftCheek = lm[234];
      const rightCheek = lm[454];
      const cx = 1 - ((leftCheek.x + rightCheek.x) * 0.5);
      const faceW = Math.max(0.16, Math.min(0.45, Math.abs(leftCheek.x - rightCheek.x)));
      const chinY = Math.max(0.25, Math.min(0.75, chin.y));

      anchor.cx += (cx - anchor.cx) * 0.24;
      anchor.chinY += (chinY - anchor.chinY) * 0.24;
      anchor.faceW += (faceW - anchor.faceW) * 0.22;
    } catch (e) {
      // Ignore transient frame errors
    }
  }

  function drawFabricDrape(ctx, W, H, colourObj) {
    ctx.clearRect(0, 0, W, H);
    if (!colourObj) return;

    const rgb = hexToRgb(colourObj.hex);
    const lumFactor = anchor.roomLum;
    const cx = anchor.cx * W;
    const faceW = anchor.faceW * W;
    const neckTopY = (anchor.chinY + state.fitOffset) * H + faceW * 0.16;
    const neckHalfW = Math.max(faceW * 0.42, W * 0.08);
    const shoulderY = neckTopY + faceW * 0.36;
    const shoulderSpan = Math.max(faceW * 1.95, W * 0.44);
    const leftEdge = Math.max(-W * 0.08, cx - shoulderSpan);
    const rightEdge = Math.min(W * 1.08, cx + shoulderSpan);

    const buildPath = () => {
      ctx.beginPath();
      if (state.drapeStyle === 'vneck') {
        const vDrop = neckTopY + faceW * 0.62;
        ctx.moveTo(leftEdge, H + 10);
        ctx.lineTo(leftEdge, shoulderY + faceW * 0.42);
        ctx.quadraticCurveTo(cx - shoulderSpan * 0.56, shoulderY - faceW * 0.05, cx - neckHalfW * 0.92, neckTopY);
        ctx.quadraticCurveTo(cx - neckHalfW * 0.35, vDrop * 0.68 + neckTopY * 0.32, cx, vDrop);
        ctx.quadraticCurveTo(cx + neckHalfW * 0.35, vDrop * 0.68 + neckTopY * 0.32, cx + neckHalfW * 0.92, neckTopY);
        ctx.quadraticCurveTo(cx + shoulderSpan * 0.56, shoulderY - faceW * 0.05, rightEdge, shoulderY + faceW * 0.42);
        ctx.lineTo(rightEdge, H + 10);
        ctx.closePath();
      } else if (state.drapeStyle === 'shawl') {
        const drop = neckTopY + faceW * 0.48;
        ctx.moveTo(leftEdge, H + 10);
        ctx.lineTo(leftEdge, shoulderY + faceW * 0.30);
        ctx.quadraticCurveTo(cx - shoulderSpan * 0.5, shoulderY - faceW * 0.16, cx - neckHalfW * 0.78, neckTopY - faceW * 0.08);
        ctx.bezierCurveTo(cx - neckHalfW * 0.35, drop, cx + neckHalfW * 0.35, drop, cx + neckHalfW * 0.78, neckTopY - faceW * 0.08);
        ctx.quadraticCurveTo(cx + shoulderSpan * 0.5, shoulderY - faceW * 0.16, rightEdge, shoulderY + faceW * 0.30);
        ctx.lineTo(rightEdge, H + 10);
        ctx.closePath();
      } else {
        const collarDip = neckTopY + faceW * 0.30;
        ctx.moveTo(leftEdge, H + 10);
        ctx.lineTo(leftEdge, shoulderY + faceW * 0.45);
        ctx.quadraticCurveTo(cx - shoulderSpan * 0.55, shoulderY - faceW * 0.02, cx - neckHalfW, neckTopY + faceW * 0.04);
        ctx.bezierCurveTo(cx - neckHalfW * 0.45, collarDip, cx + neckHalfW * 0.45, collarDip, cx + neckHalfW, neckTopY + faceW * 0.04);
        ctx.quadraticCurveTo(cx + shoulderSpan * 0.55, shoulderY - faceW * 0.02, rightEdge, shoulderY + faceW * 0.45);
        ctx.lineTo(rightEdge, H + 10);
        ctx.closePath();
      }
    };

    ctx.save();
    ctx.shadowColor = 'rgba(12, 8, 7, 0.32)';
    ctx.shadowBlur = Math.max(8, faceW * 0.09);
    ctx.shadowOffsetY = -2;
    buildPath();
    ctx.fillStyle = shadeRgb(rgb, lumFactor);
    ctx.fill();
    ctx.restore();

    ctx.save();
    buildPath();
    ctx.clip();

    const torsoGrad = ctx.createRadialGradient(
      cx, neckTopY + faceW * 0.45, faceW * 0.1,
      cx, shoulderY + faceW * 0.9, shoulderSpan * 1.15
    );
    torsoGrad.addColorStop(0, 'rgba(255,255,255,0.16)');
    torsoGrad.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    torsoGrad.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = torsoGrad;
    ctx.fillRect(0, 0, W, H);

    const folds = [
      { x1: cx - neckHalfW * 0.75, x2: cx - shoulderSpan * 0.45, alpha: 0.14 },
      { x1: cx + neckHalfW * 0.75, x2: cx + shoulderSpan * 0.45, alpha: 0.14 },
      { x1: cx - neckHalfW * 0.28, x2: cx - shoulderSpan * 0.18, alpha: 0.09 },
      { x1: cx + neckHalfW * 0.28, x2: cx + shoulderSpan * 0.18, alpha: 0.09 }
    ];
    folds.forEach(f => {
      const fg = ctx.createLinearGradient(f.x1, neckTopY, f.x2, H);
      fg.addColorStop(0, `rgba(0,0,0,${f.alpha})`);
      fg.addColorStop(0.45, `rgba(255,255,255,${f.alpha * 0.55})`);
      fg.addColorStop(1, `rgba(0,0,0,${f.alpha * 1.2})`);
      ctx.strokeStyle = fg;
      ctx.lineWidth = Math.max(10, faceW * 0.16);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f.x1, neckTopY + 4);
      ctx.quadraticCurveTo((f.x1 + f.x2) * 0.5, (neckTopY + H) * 0.52, f.x2, H);
      ctx.stroke();
    });

    if (state.drapeStyle === 'shawl') {
      ctx.strokeStyle = 'rgba(0,0,0,0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - neckHalfW * 0.9, neckTopY + faceW * 0.05);
      ctx.quadraticCurveTo(cx, neckTopY + faceW * 0.58, cx + shoulderSpan * 0.35, H * 0.92);
      ctx.stroke();
    }

    const pat = getWeavePattern(ctx);
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, W, H);
    }

    ctx.lineWidth = Math.max(3, faceW * 0.03);
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    buildPath();
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- 8. CAMERA LIFECYCLE ---------- */
  function stopCamera() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    if (state.stream) {
      state.stream.getTracks().forEach(t => t.stop());
      state.stream = null;
    }
    state.cameraActive = false;
  }

  async function startCamera() {
    state.cameraError = null;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      state.cameraError = 'Camera access is not supported in this browser or context (requires HTTPS or localhost).';
      render();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } },
        audio: false
      });
      state.stream = stream;
      state.cameraActive = true;
      state.skippedTryOn = false;
      state.triedIndices.add(state.activeTryIdx);
      render();

      const video = document.getElementById('pca-video');
      const canvas = document.getElementById('pca-canvas');
      if (!video || !canvas) return;
      video.srcObject = stream;
      await video.play();

      initMediaPipeIfOnline();

      const ctx = canvas.getContext('2d');
      let lastLocalTick = 0;

      const loop = ts => {
        if (!state.cameraActive) return;
        const rect = canvas.getBoundingClientRect();
        if (rect.width && rect.height) {
          const targetW = Math.round(rect.width);
          const targetH = Math.round(rect.height);
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          }
        }
        updateMediaPipeLandmarks(video);
        if (ts - lastLocalTick > 130) {
          lastLocalTick = ts;
          trackOverlayPosition(video);
        }
        drawFabricDrape(ctx, canvas.width, canvas.height, state.tryOnPool[state.activeTryIdx]);
        state.rafId = requestAnimationFrame(loop);
      };
      state.rafId = requestAnimationFrame(loop);
    } catch (err) {
      stopCamera();
      state.cameraError = err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError'
        ? 'Camera permission was denied. You can allow access in your browser bar and retry, or skip directly to your quiz-based results.'
        : 'No front-facing camera was found or it is currently in use by another app. You can skip the try-on and view your quiz results directly.';
      render();
    }
  }

  /* ---------- 9. RENDERERS ---------- */
  function stepHeaderHTML() {
    const s = state.stage;
    const step1 = s === 'quiz' ? 'on' : 'done';
    const step2 = (s === 'tryon-intro' || s === 'tryon-live') ? 'on' : (s === 'results' && !state.skippedTryOn ? 'done' : '');
    const step3 = s === 'results' ? 'on' : '';
    return `
      <div class="pca-steps" aria-label="Analysis progress">
        <div class="pca-step ${step1}"><b>01</b><span>Undertone Quiz</span></div>
        <div class="pca-step ${step2}"><b>02</b><span>Virtual Colour Try-On</span></div>
        <div class="pca-step ${step3}"><b>03</b><span>Personal Reveal</span></div>
      </div>`;
  }

  function renderQuiz() {
    const q = QUESTIONS[state.qi];
    const sel = state.answers[state.qi];
    const letters = ['A', 'B', 'C', 'D'];
    return `
      ${stepHeaderHTML()}
      <div class="pca-card pca-qwrap fade" id="pca-qcard">
        <div class="pca-prog-head">
          <span class="eyebrow red">Question ${state.qi + 1} of ${QUESTIONS.length}</span>
          <span class="small">${Math.round((state.qi / QUESTIONS.length) * 100)}% complete</span>
        </div>
        <div class="pca-prog-bar" aria-hidden="true">
          ${QUESTIONS.map((_, i) => `<i class="${i < state.qi ? 'done' : i === state.qi ? 'cur' : ''}"></i>`).join('')}
        </div>
        <h3 class="pca-qtitle">${esc(q.q)}</h3>
        <div class="pca-opts" role="radiogroup" aria-label="${esc(q.q)}">
          ${q.opts.map((o, i) => `
            <button type="button" class="pca-opt ${sel === i ? 'on' : ''}" data-opt="${i}" role="radio" aria-checked="${sel === i}">
              <span class="pca-opt-k">${letters[i]}</span>
              <span class="pca-opt-t">${esc(o.label)}</span>
            </button>`).join('')}
        </div>
        <div class="pca-qnav">
          <button type="button" class="pca-btn-ghost" id="pca-back" ${state.qi === 0 ? 'disabled' : ''}>← Back</button>
          <span class="small">Select an option to continue</span>
        </div>
      </div>`;
  }

  function renderTryOnIntro() {
    // IMPORTANT: Never show preliminary undertone, score, palette, or recommendations here!
    return `
      ${stepHeaderHTML()}
      <div class="pca-card fade">
        <div class="pca-intro">
          <div>
            <p class="eyebrow red">Step 02 · Live Draping</p>
            <h3 class="h2 mt1">Now compare <span class="it">selected colours</span> on yourself</h3>
            <p class="lede mt1">We have chosen four clothing colours based on your quiz responses. Compare how each colour looks against your face on your live camera preview, then select the ones you feel look best on you before revealing your undertone.</p>
            <div class="pca-privacy">
              <span>✦</span>
              <span><b style="font-weight:500;color:var(--char)">Private by design:</b> camera footage stays 100% in your browser. Nothing is recorded, saved, or uploaded.</span>
            </div>
            <div class="pca-actions">
              <button type="button" class="pca-btn burg" id="pca-start-cam">Start Virtual Try-On</button>
              <button type="button" class="pca-btn-ghost" id="pca-skip-tryon">Skip &amp; view quiz results →</button>
            </div>
            ${state.cameraError ? `<p class="notice mt2">${esc(state.cameraError)}</p>` : ''}
          </div>
          <div class="pca-intro-visual" aria-hidden="true">
            <span class="eyebrow">4 Selected Comparison Colours</span>
            <div class="pca-swatch-fan">
              ${state.tryOnPool.map(c => `<span style="background:${c.hex}"><i>${esc(c.name)}</i></span>`).join('')}
            </div>
            <span class="small" style="color:var(--char)">Your own preference helps refine your final personal colour reveal.</span>
          </div>
        </div>
      </div>`;
  }

  function hasSubmittedTryPref() {
    return state.unsureTryPref || state.preferredTryIds.size > 0;
  }

  function renderTryOnLive() {
    const active = state.tryOnPool[state.activeTryIdx];
    const triedCount = state.triedIndices.size;
    const canReveal = hasSubmittedTryPref();
    return `
      ${stepHeaderHTML()}
      <div class="pca-card fade">
        <div class="pca-studio">
          <div>
            <div class="pca-stage">
              ${state.cameraActive
                ? `<video id="pca-video" class="pca-video" autoplay playsinline muted></video>
                   <canvas id="pca-canvas" class="pca-canvas"></canvas>
                   <div class="pca-hud-top">
                     <span class="pca-pill"><span class="pca-dot"></span>Live Local Preview</span>
                     <span class="pca-pill" id="pca-hud-shade">${esc(active.name)}</span>
                   </div>`
                : `<div class="pca-stage-msg">
                     <p class="eyebrow" style="color:var(--beige)">Camera Paused</p>
                     <h4 class="h3 mt1" style="color:var(--ivory)">${state.cameraError ? 'Camera unavailable' : 'Live preview stopped'}</h4>
                     <p class="small mt1" style="color:rgba(248,243,234,.75)">${esc(state.cameraError || 'Restart the camera to keep trying colours, or submit your preference below.')}</p>
                   </div>`
              }
            </div>
            <div class="pca-hud-bot">
              <div class="pca-controls-bar">
                ${[['crew', 'Crew Neck'], ['vneck', 'V-Neck'], ['shawl', 'Shawl Drape']].map(([k, lbl]) => `
                  <button type="button" class="pca-mini-btn ${state.drapeStyle === k ? 'on' : ''}" data-drape="${k}">${lbl}</button>
                `).join('')}
              </div>
              <label class="pca-fit-range">
                <span>Neckline Fit</span>
                <input type="range" id="pca-fit" min="-0.08" max="0.08" step="0.005" value="${state.fitOffset}">
              </label>
            </div>
          </div>

          <div class="pca-panel">
            <div>
              <p class="eyebrow red">1 · Try Each Colour Live</p>
              <h3 class="h3 mt1">Tap a colour to drape it</h3>
              <p class="small mt1">Switch between colours freely without restarting the camera. Notice which tones brighten your face.</p>
            </div>

            <div class="pca-try-grid">
              ${state.tryOnPool.map((c, i) => `
                <button type="button" class="pca-try-sw ${state.activeTryIdx === i ? 'on' : ''}" data-try="${i}">
                  <div class="pca-try-chip" style="background:${c.hex}">
                    <i>${state.triedIndices.has(i) ? 'Tried' : 'Preview'}</i>
                  </div>
                  <span class="pca-try-name">${esc(c.name)}</span>
                </button>`).join('')}
            </div>

            <div class="pca-try-status">
              <span id="pca-tried-status">${triedCount} of ${state.tryOnPool.length} colours previewed</span>
              <span>${state.cameraActive ? 'Camera active locally' : 'Camera off'}</span>
            </div>

            <div class="pca-pref-box" id="pca-pref-box">
              <span class="eyebrow red">2 · Your Personal Choice</span>
              <h4>Which of these colours do you think looks best on you?</h4>
              <p class="small">Select as many as you feel suit you—or choose "I'm not sure". Leaving a colour unselected does not mark it as unflattering.</p>
              <div class="pca-pref-grid">
                ${state.tryOnPool.map(c => {
                  const on = state.preferredTryIds.has(c.id);
                  return `
                    <button type="button" class="pca-pref-opt ${on ? 'on' : ''}" data-pref="${esc(c.id)}" aria-pressed="${on}">
                      <span class="pca-pref-dot" style="background:${c.hex}"></span>
                      <span>${esc(c.name)}</span>
                      <span class="pca-pref-check">✓</span>
                    </button>`;
                }).join('')}
              </div>
              <button type="button" class="pca-btn-ghost pca-pref-unsure ${state.unsureTryPref ? 'on' : ''}" id="pca-pref-unsure" aria-pressed="${state.unsureTryPref}">
                I'm not sure
              </button>
            </div>

            <div class="pca-reveal-box ${canReveal ? 'ready' : ''}" id="pca-reveal-box">
              <button type="button" class="pca-btn burg" id="pca-reveal" style="width:100%" ${canReveal ? '' : 'disabled'}>
                Reveal My Personal Colour Analysis
              </button>
              <p class="small mt1" style="color:var(--char)" id="pca-reveal-hint">
                ${canReveal
                  ? 'Ready—click above to stop the camera and see your personalized colour &amp; makeup reveal.'
                  : 'Select at least one colour above (or "I\'m not sure") after trying them on.'}
              </p>
            </div>

            <div class="pca-actions" style="margin-top:0">
              ${state.cameraActive
                ? `<button type="button" class="pca-btn-ghost" id="pca-stop-cam">Stop Camera</button>`
                : `<button type="button" class="pca-btn-ghost" id="pca-restart-cam">Restart Camera</button>
                   <button type="button" class="pca-btn-ghost" id="pca-skip-tryon">Skip to Quiz Results →</button>`
              }
            </div>
          </div>
        </div>
      </div>`;
  }

  function buildUndertoneSummary(res) {
    const title = UNDERTONE_TITLES[res.primary];
    const leanLabel = res.oliveLean === 'warm'
      ? 'with warm-leaning characteristics'
      : res.oliveLean === 'cool'
      ? 'with cool-leaning characteristics'
      : 'with neutral-balanced characteristics';

    const baseDesc = {
      warm: 'Your indicators lean toward golden, peachy, or sun-warmed undertones. Earthy tones, cream, and warm rich hues tend to bring out your natural radiance.',
      cool: 'Your indicators lean toward rosy, pink, or blue-based undertones. Crisp cool hues, jewel tones, and clean contrasts tend to brighten your complexion.',
      neutral: 'Your indicators sit evenly between warm and cool, allowing you to wear balanced mid-tones and softened bridge colours across both sides of the spectrum.',
      olive: `Your natural skin cues indicate olive undertones (${leanLabel})—a distinct muted green-golden balance that looks freshest in rich forest, plum, burgundy, and grounded earth tones.`
    }[res.primary];

    let note = baseDesc;
    if (res.uncertaintyReason === 'insufficient') {
      note = `Several quiz answers were marked unsure, so this is a cautious exploratory estimate rather than a definitive classification. ${baseDesc}`;
    } else if (res.uncertaintyReason === 'contradictory' || res.prefAlignment === 'contradicting') {
      note = `Your indicators showed noticeable crossover between warm and cool signals, so confidence is kept intentionally modest. ${baseDesc} Use natural daylight and mirror checks to see which direction feels freshest.`;
    } else if (res.confidence === 'Moderate') {
      note = `${baseDesc} You also carry a subtle ${res.secondary} influence, giving you flexibility to borrow from neighbouring tones.`;
    }

    return {
      headline: `${title} Undertone`,
      confLabel: `Confidence: ${res.confidence}`,
      confClass: res.confidence.toLowerCase(),
      text: `${note} This is a personalized undertone estimate rather than a clinical measurement.`
    };
  }

  function renderColourCard(c) {
    // Strictly familiar colour name + swatch + reason (NO HEX codes displayed to users)
    return `
      <article class="pca-col-card">
        <div class="pca-swatch" style="background:${c.hex}"></div>
        <div class="pca-col-body">
          <h4>${esc(c.name)}</h4>
          <p>${esc(c.reason)}</p>
        </div>
      </article>`;
  }

  function renderResults() {
    const r = state.finalResult;
    const summary = buildUndertoneSummary(r);

    return `
      ${stepHeaderHTML()}
      <div class="pca-card fade">
        <div class="pca-res-hero">
          <div>
            <span class="pca-conf-badge ${summary.confClass}">${esc(summary.confLabel)}</span>
            <p class="eyebrow red">Your Skin Undertone</p>
            <h3 class="pca-res-title">${esc(summary.headline)}</h3>
            <p class="lede">${esc(summary.text)}</p>
          </div>
          <div class="pca-res-actions">
            <button type="button" class="pca-btn burg" id="pca-revisit">Revisit Virtual Try-On</button>
            <button type="button" class="pca-btn-ghost" id="pca-retake">Retake Quiz</button>
          </div>
        </div>

        <div class="pca-cat">
          <div class="pca-cat-head">
            <div><p class="eyebrow red">Category A</p><h3 class="h2 mt1">Your Best <span class="it">Colours</span></h3></div>
            <span class="small">6 everyday colours most likely to complement your undertone</span>
          </div>
          <div class="pca-cards">
            ${r.best.map(renderColourCard).join('')}
          </div>
        </div>

        <div class="pca-cat">
          <div class="pca-cat-head">
            <div><p class="eyebrow red">Category B</p><h3 class="h2 mt1">Colours to Be <span class="it">Careful</span> With</h3></div>
            <span class="small">3 colours that may dull or unbalance your complexion</span>
          </div>
          <div class="pca-cards">
            ${r.careful.map(renderColourCard).join('')}
          </div>
        </div>

        <div class="pca-cat">
          <div class="pca-cat-head">
            <div><p class="eyebrow red">Category C</p><h3 class="h2 mt1">Colours You Can <span class="it">Experiment</span> With</h3></div>
            <span class="small">4 additional colours to explore with styling and contrast</span>
          </div>
          <div class="pca-cards four">
            ${r.experiment.map(renderColourCard).join('')}
          </div>
        </div>

        <div class="pca-cat">
          <div class="pca-cat-head">
            <div><p class="eyebrow red">Beauty Edit</p><h3 class="h2 mt1">Personalized Makeup <span class="it">Recommendations</span></h3></div>
            <span class="small">Tailored to ${esc(UNDERTONE_TITLES[r.primary].toLowerCase())} undertones</span>
          </div>
          <div class="pca-makeup-grid">
            <div class="pca-mk-card">
              <span class="eyebrow red">01 · Complexion</span>
              <h4>Foundation</h4>
              <p>${esc(r.makeup.foundation)}</p>
            </div>
            <div class="pca-mk-card">
              <span class="eyebrow red">02 · Lips</span>
              <h4>Lipstick</h4>
              <p>${esc(r.makeup.lipstick.summary)}</p>
              <div class="pca-mk-dots">${r.makeup.lipstick.chips.map(([n, h]) => `<span class="pca-mk-chip"><i style="background:${h}"></i>${esc(n)}</span>`).join('')}</div>
            </div>
            <div class="pca-mk-card">
              <span class="eyebrow red">03 · Cheeks</span>
              <h4>Blush</h4>
              <p>${esc(r.makeup.blush.summary)}</p>
              <div class="pca-mk-dots">${r.makeup.blush.chips.map(([n, h]) => `<span class="pca-mk-chip"><i style="background:${h}"></i>${esc(n)}</span>`).join('')}</div>
            </div>
            <div class="pca-mk-card">
              <span class="eyebrow red">04 · Eyes</span>
              <h4>Eyeshadow</h4>
              <p>${esc(r.makeup.eyeshadow.summary)}</p>
              <div class="pca-mk-dots">${r.makeup.eyeshadow.chips.map(([n, h]) => `<span class="pca-mk-chip"><i style="background:${h}"></i>${esc(n)}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function render() {
    if (state.stage === 'quiz') mount.innerHTML = renderQuiz();
    else if (state.stage === 'tryon-intro') mount.innerHTML = renderTryOnIntro();
    else if (state.stage === 'tryon-live') mount.innerHTML = renderTryOnLive();
    else mount.innerHTML = renderResults();
  }

  function updatePreferenceUI() {
    mount.querySelectorAll('[data-pref]').forEach(btn => {
      const on = state.preferredTryIds.has(btn.dataset.pref);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    const unsureBtn = document.getElementById('pca-pref-unsure');
    if (unsureBtn) {
      unsureBtn.classList.toggle('on', state.unsureTryPref);
      unsureBtn.setAttribute('aria-pressed', String(state.unsureTryPref));
    }
    const ready = hasSubmittedTryPref();
    const box = document.getElementById('pca-reveal-box');
    const revBtn = document.getElementById('pca-reveal');
    const hint = document.getElementById('pca-reveal-hint');
    if (box) box.classList.toggle('ready', ready);
    if (revBtn) revBtn.disabled = !ready;
    if (hint) {
      hint.innerHTML = ready
        ? 'Ready—click above to stop the camera and see your personalized colour &amp; makeup reveal.'
        : 'Select at least one colour above (or "I\'m not sure") after trying them on.';
    }
  }

  /* ---------- 10. EVENT DELEGATION ---------- */
  mount.addEventListener('click', e => {
    const optBtn = e.target.closest('[data-opt]');
    if (optBtn) {
      if (state.quizTransitioning) return;
      state.quizTransitioning = true;
      const chosen = Number(optBtn.dataset.opt);
      state.answers[state.qi] = chosen;

      // Immediately highlight selected option, then smoothly advance
      mount.querySelectorAll('[data-opt]').forEach(b => {
        const isSel = Number(b.dataset.opt) === chosen;
        b.classList.toggle('on', isSel);
        b.setAttribute('aria-checked', String(isSel));
      });
      const qcard = document.getElementById('pca-qcard');
      if (qcard) qcard.classList.add('pca-leave');

      setTimeout(() => {
        state.quizTransitioning = false;
        if (state.qi < QUESTIONS.length - 1) {
          state.qi++;
          render();
        } else {
          // Silently compute preliminary undertone & try-on options (nothing revealed!)
          state.quizResult = computeQuizAnalysis(state.answers);
          const prelim = generateRecommendations(state.quizResult, null);
          state.tryOnPool = buildTryOnPool(prelim);
          state.activeTryIdx = 0;
          state.triedIndices = new Set();
          state.preferredTryIds = new Set();
          state.unsureTryPref = false;
          state.cameraError = null;
          state.stage = 'tryon-intro';
          render();
          mount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          if (window.track) window.track('colour_quiz_complete', { confidence: state.quizResult.confidence });
        }
      }, 210);
      return;
    }

    if (e.target.id === 'pca-back') {
      if (state.quizTransitioning || state.qi <= 0) return;
      state.qi--;
      render();
      return;
    }

    if (e.target.id === 'pca-start-cam' || e.target.id === 'pca-restart-cam') {
      state.stage = 'tryon-live';
      startCamera();
      return;
    }

    if (e.target.id === 'pca-stop-cam') {
      stopCamera();
      render();
      return;
    }

    const tryBtn = e.target.closest('[data-try]');
    if (tryBtn) {
      state.activeTryIdx = Number(tryBtn.dataset.try);
      state.triedIndices.add(state.activeTryIdx);
      // Instant drape colour switch without restarting camera
      mount.querySelectorAll('[data-try]').forEach((el, idx) => {
        el.classList.toggle('on', idx === state.activeTryIdx);
        const badge = el.querySelector('.pca-try-chip i');
        if (badge) badge.textContent = state.triedIndices.has(idx) ? 'Tried' : 'Preview';
      });
      const activeName = state.tryOnPool[state.activeTryIdx]?.name || '';
      const hudLabel = document.getElementById('pca-hud-shade');
      if (hudLabel) hudLabel.textContent = activeName;
      const statusEl = document.getElementById('pca-tried-status');
      if (statusEl) statusEl.textContent = `${state.triedIndices.size} of ${state.tryOnPool.length} colours previewed`;
      return;
    }

    const prefBtn = e.target.closest('[data-pref]');
    if (prefBtn) {
      const id = prefBtn.dataset.pref;
      state.unsureTryPref = false;
      if (state.preferredTryIds.has(id)) state.preferredTryIds.delete(id);
      else state.preferredTryIds.add(id);
      updatePreferenceUI();
      return;
    }

    if (e.target.id === 'pca-pref-unsure') {
      state.unsureTryPref = !state.unsureTryPref;
      if (state.unsureTryPref) state.preferredTryIds.clear();
      updatePreferenceUI();
      return;
    }

    const drapeBtn = e.target.closest('[data-drape]');
    if (drapeBtn) {
      state.drapeStyle = drapeBtn.dataset.drape;
      mount.querySelectorAll('[data-drape]').forEach(b => b.classList.toggle('on', b.dataset.drape === state.drapeStyle));
      return;
    }

    if (e.target.id === 'pca-skip-tryon') {
      stopCamera();
      state.skippedTryOn = true;
      state.preferredTryIds.clear();
      state.unsureTryPref = false;
      state.finalResult = generateRecommendations(state.quizResult, null);
      state.stage = 'results';
      render();
      mount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      trackQuizComplete();
      if (window.track) window.track('colour_analysis_reveal', { mode: 'quiz_only', undertone: state.finalResult.primary });
      return;
    }

    if (e.target.id === 'pca-reveal') {
      if (!hasSubmittedTryPref()) return;
      stopCamera();
      state.skippedTryOn = false;
      const chosenColours = state.unsureTryPref
        ? null
        : state.tryOnPool.filter(c => state.preferredTryIds.has(c.id));
      state.finalResult = generateRecommendations(state.quizResult, chosenColours);
      state.stage = 'results';
      render();
      mount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      trackQuizComplete();
      if (window.track) window.track('colour_analysis_reveal', { mode: state.finalResult.usedTryOnPrefs ? 'quiz_plus_user_prefs' : 'quiz_unsure_prefs', undertone: state.finalResult.primary });
      return;
    }

    if (e.target.id === 'pca-revisit') {
      state.stage = 'tryon-intro';
      state.cameraError = null;
      render();
      mount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    if (e.target.id === 'pca-retake') {
      stopCamera();
      state.stage = 'quiz';
      state.qi = 0;
      state.answers = [null, null, null, null, null];
      state.quizTransitioning = false;
      state.quizResult = null;
      state.finalResult = null;
      state.completionSent = false;
      state.triedIndices = new Set();
      state.preferredTryIds = new Set();
      state.unsureTryPref = false;
      render();
      mount.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  mount.addEventListener('input', e => {
    if (e.target.id === 'pca-fit') {
      state.fitOffset = Number(e.target.value);
    }
  });

  window.addEventListener('beforeunload', () => stopCamera());

  render();
})();
