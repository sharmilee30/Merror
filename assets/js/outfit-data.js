/* Outfit O'Clock content. Edit this file to change outfits, quiz questions or colours.
   Prices are planning estimates, not live prices. Shop links open a search on the retailer. */
window.OOC = (function () {
  // [top/dress, bottom (or ''), footwear, accessory]
  const look = (img, title, desc, pieces, tip, tags) => ({ img, title, desc, pieces, tip, tags });

  const occasions = [
    { id: 'office', name: 'Office Day', sub: 'Corporate and smart-casual', img: 'bp-commute', looks: [
      look('bp-commute', 'The Sharp Commute', 'An ivory blazer over black: polished from the metro to the meeting.', ['White blazer', 'Black straight trousers', 'Pointed flats', 'Gold studs'], 'Push the sleeves up once for an easy, confident finish.', ['minimalist', 'classic', 'elegant', 'neutral']),
      look("look-office-1", "Tonal Power", "One warm colour head to toe, so you look put together with no effort.", ["Brown blazer and black top","Brown tailored trousers","Burgundy pointed heels","Brown clutch"], "Keep the bag and shoes in the same family of brown.", ["elegant","bold","classic","neutral","dark"]),
      look('celeb-redcarpet', 'Burgundy Edge', 'A rich jacket with cream trousers for days that end after work.', ['Burgundy jacket', 'Cream wide-leg trousers', 'Loafers', 'Mini handbag'], 'Let the jacket be the only strong colour.', ['bold', 'trendy', 'dark']),
      look("trend-soft-tailoring", "Soft Suit", "A relaxed beige suit over black, sharp without feeling stiff.", ["Beige blazer and black camisole","Beige trousers","Loafers","Black shoulder bag"], "A black top underneath makes the beige look richer.", ["casual","trendy","elegant","neutral"]),
      look("hero", "Cocoa Suit", "A deep brown suit with a light top for big meetings.", ["Brown blazer and white top", "Brown straight trousers", "Pointed pumps", "Gold hoops"], "Keep the top light so the suit stands out.", ["elegant", "classic", "minimalist", "dark"]),
      look("quiz-q3b", "Blue Shirt Day", "A pale blue shirt that always looks fresh.", ["Pale blue shirt", "Navy trousers", "Loafers", "Simple watch"], "Fold the cuffs once and tuck in neatly.", ["minimalist", "classic", "pastel"]),
      look("season-winter", "Camel Coat Commute", "A belted camel coat that makes a cold commute look expensive.", ["Camel wrap coat","Black tights","Ankle boots","Leather handbag"], "Belt the coat to keep its shape.", ["classic","elegant","minimalist","neutral"]),
      look("quiz-q6d", "Power Blue", "A deep blue suit for presentations and big days.", ["Navy blazer and white shirt","Navy wide trousers","Black shoes","Statement earrings"], "One strong colour needs very little else.", ["bold","elegant","trendy","dark","bright"]),
      look("week-thu", "Borrowed Tie", "A blazer, shirt and loose tie with relaxed trousers.", ["Grey blazer and striped shirt","Wide black trousers","Black pumps","Sunglasses"], "Keep the tie loose so it looks styled, not uniform.", ["trendy","bold","classic","dark"]),
      look("look-peach-suit", "Peach Suit", "A soft peach suit that is gentle in colour and sharp in shape.", ["Peach blazer and top","Matching peach trousers","Nude heels","Mini handbag"], "Match the bag to the suit for a clean look.", ["elegant","trendy","pastel"]),
      look("look-blue-blazer", "Candy Blazer", "A powder blue blazer with a bright pink top and white trousers.", ["Powder blue blazer, pink top and scarf","White trousers","Loafers","Pink mini bag"], "Repeat the pink once, in your bag or lips.", ["casual","trendy","bold","bright","pastel"]) ] },
    { id: 'college', name: 'College', sub: 'Comfortable, trendy, everyday', img: 'look-college-shirt', looks: [
      look("trend-layers", "Cream Knit Day", "A soft tonal knit set for long days on campus.", ["Cream knit sweater","Matching cream skirt","White sneakers","Tote bag"], "Tuck the front of the sweater in for shape.", ["minimalist","classic","neutral","pastel"]),
      look('look-street-1', 'Hood Up', 'The hoodie that survives early lectures and cold classrooms.', ['Black hoodie', 'Cargo pants', 'Chunky sneakers', 'Silver hoops'], 'Balance a big hoodie with one neat detail, like hoops.', ['casual', 'bold', 'dark']),
      look("look-college-shirt", "Open Shirt Days", "A blue striped shirt worn open over a white top with relaxed jeans.", ["Blue striped shirt and white top","Relaxed straight blue jeans","White sneakers","Round sunglasses and chain"], "Roll the cuffs and leave the shirt open.", ["classic","casual","trendy","pastel"]),
      look('look-street-2', 'Soft Meets Sharp', 'A leather-look jacket thrown over a simple top and flowy skirt.', ['Faux leather jacket', 'White top and printed skirt', 'Ankle boots', 'Shoulder bag'], 'Carry the jacket on your arm when it gets warm.', ['trendy', 'elegant', 'classic', 'neutral', 'dark']),
      look("quiz-q1c", "Soft Prep", "A grey blazer with a floaty skirt and a bow.", ["Grey blazer", "Tulle midi skirt", "Ballet flats", "Ribbon tie"], "Mix one structured piece with one soft piece.", ["trendy", "elegant", "pastel"]),
      look("look-college-2", "Library Layers", "A long dark layer for cold mornings and heavy books.", ["Long dark coat","Black trousers","Loafers","Teal laptop tote"], "Choose a tote that fits your laptop.", ["minimalist","classic","dark"]),
      look("quiz-q1b", "Campus Classic", "A crisp white shirt tucked into black trousers: simple and smart.", ["White shirt","Black straight trousers","White sneakers","Tote bag"], "Roll the sleeves to keep it relaxed.", ["minimalist","classic","casual","elegant","neutral"]),
      look("poppin-cover", "Colour Pop Layers", "A bright printed cardigan and beanie that lift a grey day.", ["Printed cardigan and neon top","Relaxed jeans","Chunky sneakers","Pink beanie"], "Pick up one colour from the print in your accessory.", ["bold","trendy","casual","bright"]),
      look("studio-cover", "Thrift Day", "A matching brown set that works from class to the market.", ["Brown tie-front top","Matching brown skirt","Flat sandals","Drop earrings"], "Balance a fitted top with a looser bottom.", ["casual","trendy","minimalist","neutral"]),
      look("look-red-tank", "Red Pop", "A red tank and relaxed jeans for warm campus days.", ["Red tank top","Relaxed light jeans","White sneakers","Bracelets"], "One bright top is enough with faded denim.", ["casual","bold","trendy","bright"]) ] },
    { id: 'brunch', name: 'Brunch', sub: 'Chic, effortless, polished', img: 'look-brunch-knit', looks: [
      look('look-brunch-knit', 'Coastal Stripes', 'A striped knit polo with wide-leg blue trousers: easy and polished.', ['Navy striped knit polo', 'Blue wide-leg trousers', 'Flat shoes', 'Canvas tote and sunglasses'], 'Keep the bag neutral so the stripes stand out.', ['minimalist', 'classic', 'casual', 'neutral']),
      look("season-spring", "Cloud Dress", "A soft puff-sleeve dress for slow mornings.", ["Pale blue puff-sleeve dress","","Ballet flats","Pendant necklace"], "A thin belt gives the dress shape.", ["elegant","classic","pastel"]),
      look("look-brunch-2", "Cafe Minimal", "A black cami with a camel layer slipping off the shoulder.", ["Black satin camisole and camel blazer","Camel trousers","Loafers","Gold chain"], "Tuck the cami in to keep the line clean.", ["minimalist","trendy","neutral","dark"]),
      look('look-travel-2', 'Sunny Florals', 'A short floral dress that is made for daylight.', ['White floral mini dress', '', 'White sneakers', 'Sunglasses'], 'Swap sneakers for sandals to dress it up.', ['casual', 'trendy', 'bright', 'pastel']),
      look("quiz-q3d", "Terrace Bloom", "A warm floral dress for a long, slow brunch.", ["Floral midi dress","","Flat sandals","Gold earrings"], "Earthy jewellery suits warm prints.", ["elegant","casual","bright"]),
      look("quiz-q5b", "Ivory Tailoring", "A white blazer and slim cream skirt, very polished.", ["White blazer","Cream pencil skirt","Heels","Straw hat"], "Different shades of ivory add depth.", ["classic","elegant","minimalist","neutral"]),
      look("story-third-piece", "White Blazer Stroll", "A white blazer over a navy top, easy and bright.", ["White blazer and navy top","White midi skirt","Flats","Sunglasses"], "Push up the sleeves for a relaxed look.", ["minimalist","elegant","classic","neutral"]),
      look("look-dot-dress", "Polka Red", "A long red polka-dot dress that stands out at the table.", ["Red polka-dot slip dress","","Flat sandals","Sunglasses"], "Keep the jewellery small next to a bold print.", ["bold","elegant","bright"]),
      look("look-burgundy-flare", "Autumn Flare", "A black leather jacket over white, with burgundy flared trousers.", ["Black leather jacket and white shirt","Burgundy flared trousers","Ankle boots","Small earrings"], "Tuck the shirt in to show off the trousers.", ["bold","classic","trendy","dark"]) ] },
    { id: 'party', name: 'Party', sub: 'Evenings and nights out', img: 'look-party-2', looks: [
      look('look-party-2', 'The Red Entrance', 'One bold red dress does all the work.', ['Red slit dress', '', 'Strappy heels', 'Gold earrings'], 'Skip the necklace when the neckline is high.', ['bold', 'elegant', 'bright']),
      look('week-sat', 'Gold Hour', 'Warm sparkle for birthdays and celebrations.', ['Gold sequin dress', '', 'Metallic heels', 'Mini clutch'], 'Sequins are the jewellery, so keep the rest light.', ['trendy', 'bold', 'bright']),
      look("celeb-blacktie", "After Dark", "Black with ruffles: dramatic without any colour.", ["Black ruffle-trim dress","","White heels","Drop earrings"], "Mix textures so all black never looks flat.", ["elegant","classic","dark"]),
      look('look-party-1', 'Liquid Shimmer', 'A fitted shimmer dress with a long, sleek line.', ['Champagne shimmer dress', '', 'Nude heels', 'Stud earrings'], 'A sleek bun shows off the neckline.', ['minimalist', 'elegant', 'neutral']),
      look("quiz-q4d", "Ivory Evening", "A long pale gown for dressy celebrations.", ["Ivory evening gown", "", "Strappy heels", "Drop earrings"], "Keep hair up to show the neckline.", ["elegant", "classic", "pastel", "neutral"]),
      look("trend-quiet-maximalism", "Red Set", "A matching red set that is bold and comfortable to dance in.", ["Red top","Red wide-leg trousers","Block heels","Gold watch"], "Matching colours make you look taller.", ["bold","trendy","bright"]),
      look("quiz-q4c", "Midnight Gown", "A dark flowing gown with a strappy open back.", ["Navy embroidered open-back gown","","Strappy heels","Drop earrings"], "Wear your hair up to show the back.", ["elegant","bold","dark"]),
      look("quiz-q5d", "Leather Night", "A leather jacket over black for gigs and late dinners.", ["Leather jacket and black top","Black trousers","Ankle boots","Sunglasses"], "Mix matte and shine so all black has depth.", ["casual","trendy","bold","dark"]),
      look("look-red-cami", "Simple Red", "A red camisole with jeans for low-effort evenings out.", ["Red camisole","Straight jeans","Block heels","Thin chain"], "Swap sneakers for heels and you are party-ready.", ["casual","minimalist","bold","bright"]) ] },
    { id: 'vacation', name: 'Vacation', sub: 'Travel-friendly and photo-ready', img: 'season-summer', looks: [
      look("celeb-denim", "Airport Denim", "A comfortable denim dress you can sit in for hours.", ["Denim midi dress","","Flat sandals","Woven tote"], "Choose a dress with pockets for your boarding pass.", ["casual","classic","dark"]),
      look("trend-monsoon", "Rain-Ready Explorer", "A sunny raincoat that keeps sightseeing going.", ["Yellow raincoat", "Straight trousers", "Grip-sole boots", "Backpack"], "A bright coat also looks great in grey-sky photos.", ["trendy", "casual", "bright"]),
      look('season-summer', 'Sea Breeze Wrap', 'A light floral dress for beach walks and lunches.', ['Floral wrap dress', '', 'Flat sandals', 'Straw hat'], 'A wrap dress doubles as a beach cover-up.', ['elegant', 'bold', 'pastel', 'bright']),
      look('look-sangeet-1', 'Island Evening', 'A black top with flowing white trousers for dinners out.', ['Black camisole', 'White wide-leg trousers', 'Flat sandals', 'Layered necklace'], 'This pair packs small and works twice.', ['minimalist', 'classic', 'neutral']),
      look("quiz-q5a", "City Break Coat", "A long blue coat and skirt for cooler holiday cities.", ["Long blue coat","Blue pleated skirt","White boots","Pink belt bag"], "A crossbody keeps your hands free for photos.", ["classic","trendy","pastel"]),
      look("quiz-q6a", "Holiday Print", "A lively floral shirt dress that packs small.", ["Red floral belted shirt dress","","Slides","Gold statement earrings"], "Wear it open over a swimsuit too.", ["bold","casual","bright"]),
      look("quiz-q2b", "Wrap Coat Getaway", "A soft wrap coat over a red dress for chilly destinations.", ["Beige wrap coat and red dress","","Ankle boots","Sunglasses"], "Leave the coat open to show the colour.", ["classic","elegant","bold","neutral","bright"]),
      look("season-monsoon", "Umbrella Stroll", "A light printed dress and a bright umbrella for rainy sightseeing.", ["Short printed dress","","Grip-sole sandals","Bright umbrella"], "Short hems stay dry in puddles.", ["casual","trendy","bright","pastel"]),
      look("quiz-q2c", "Rose Garden Dress", "A pink floral dress that photographs beautifully in sunshine.", ["Pink floral midi dress","","Strappy sandals","Sunglasses"], "Let the print lead and keep accessories small.", ["elegant","classic","pastel"]) ] },
    { id: 'festive', name: 'Festive', sub: 'Ethnic, fusion, celebration-ready', img: 'look-festive-1', looks: [
      look('look-festive-1', 'Ivory Bloom', 'A printed kurta set for pujas and family lunches.', ['White printed kurta', 'White straight pants', 'Juttis', 'Jhumkas'], 'One pair of statement jhumkas is enough.', ['minimalist', 'elegant', 'classic', 'pastel', 'neutral']),
      look("look-festive-2", "Red and Black Drape", "A saree with contrast that photographs beautifully.", ["Red and black saree","","Block heels","Red bead necklace"], "Pin the pleats before you leave.", ["classic","bold","bright","dark"]),
      look('launch-fusion', 'Modern Paisley', 'A printed kurta worn the easy, fusion way.', ['Maroon paisley kurta', 'Straight trousers', 'Flat sandals', 'Oxidised earrings'], 'Wear it with jeans after the festivities.', ['trendy', 'casual', 'dark']),
      look("look-sangeet-2", "Soft Saree Story", "A pale saree with a deep border for day functions.", ["Pale green saree and black blouse","","Embellished flats","Statement earrings"], "Light fabrics keep daytime events comfortable.", ["elegant","classic","pastel"]),
      look("bp-festive", "Fusion Corset", "A corset top with red trousers for a modern festive look.", ["Printed corset top","Red wide-leg trousers","Juttis","Red bead necklace"], "Add a dupatta for the ceremony.", ["trendy","bold","bright"]),
      look("season-festive", "Festive Red", "A rich red dupatta look for weddings and Diwali.", ["Red embroidered kurta and dupatta","Matching straight pants","Embellished flats","Statement nose ring"], "Let the embroidery be the highlight.", ["classic","elegant","bold","bright"]),
      look("story-palette", "Rose Pink Kurta", "A soft pink kurta set with a statement bead necklace.", ["Pink kurta","Pink straight pants","Juttis","Bead necklace"], "One chunky necklace is all the jewellery you need.", ["elegant","classic","minimalist","pastel"]) ] }
  ];

  // weather each outfit suits (all work in pleasant weather)
  const weatherFit = {'hot':['look-peach-suit','look-blue-blazer','look-red-tank','look-dot-dress','look-red-cami','bp-commute','trend-soft-tailoring','quiz-q3b','look-college-shirt','quiz-q1b','studio-cover','look-brunch-knit','season-spring','look-brunch-2','look-travel-2','quiz-q3d','story-third-piece','look-party-2','week-sat','quiz-q4d','look-party-1','celeb-denim','season-summer','look-sangeet-1','quiz-q6a','quiz-q2c','season-monsoon','look-festive-1','launch-fusion','look-sangeet-2','bp-festive','story-palette'],'cold':['look-blue-blazer','look-burgundy-flare','bp-commute','look-office-1','celeb-redcarpet','trend-soft-tailoring','hero','season-winter','quiz-q6d','week-thu','trend-layers','look-street-1','look-street-2','quiz-q1c','look-college-2','poppin-cover','look-brunch-2','quiz-q5b','story-third-piece','celeb-blacktie','trend-quiet-maximalism','quiz-q5d','trend-monsoon','quiz-q5a','quiz-q2b','season-festive','look-festive-2'],'rainy':['look-burgundy-flare','look-red-tank','celeb-redcarpet','week-thu','look-street-1','studio-cover','look-travel-2','quiz-q5d','look-party-2','quiz-q4c','trend-monsoon','season-monsoon','quiz-q2b','launch-fusion','bp-festive','look-festive-1','look-college-shirt','quiz-q6a','season-winter']};
  occasions.forEach(o => o.looks.forEach(l => Object.entries(weatherFit).forEach(([k, imgs]) => { if (imgs.includes(l.img)) l.tags.push(k); })));

  // pieces that cannot be seen in the photo, shown as "Styled with" (0 top or dress, 1 bottom, 2 footwear, 3 accessory).
  // When you change a photo, update its line here.
  const notInPhoto = {'bp-commute':[3],'celeb-redcarpet':[2],'trend-soft-tailoring':[2],'hero':[2],'quiz-q3b':[2,3],'season-winter':[2,3],'look-peach-suit':[2],'look-blue-blazer':[2],'trend-layers':[2,3],'look-street-1':[1,2,3],'look-college-shirt':[2],'look-street-2':[2,3],'quiz-q1c':[2],'look-college-2':[1,2],'quiz-q1b':[2,3],'poppin-cover':[1,2],'studio-cover':[2],'look-red-tank':[2],'season-spring':[2],'look-brunch-2':[1,2],'look-travel-2':[2],'quiz-q3d':[2],'story-third-piece':[2],'look-dot-dress':[2],'look-burgundy-flare':[2,3],'week-sat':[2,3],'celeb-blacktie':[3],'look-party-1':[3],'quiz-q4d':[3],'trend-quiet-maximalism':[2],'quiz-q4c':[2,3],'quiz-q5d':[2],'look-red-cami':[1,2,3],'trend-monsoon':[2,3],'season-summer':[2,3],'look-sangeet-1':[2,3],'quiz-q6a':[2],'quiz-q2b':[2,3],'season-monsoon':[2],'quiz-q2c':[2],'look-festive-2':[2],'launch-fusion':[1,2],'look-sangeet-2':[2],'bp-festive':[2],'season-festive':[1,2],'story-palette':[2]};
  occasions.forEach(o => o.looks.forEach(l => { l.hidden = notInPhoto[l.img] || []; }));

  const budgets = [
    { id: 'b1', label: 'Under ₹1,500', max: 1500, total: 1450, retailers: ['myntra', 'ajio'] },
    { id: 'b2', label: '₹1,500 – ₹3,000', max: 3000, total: 2850, retailers: ['myntra', 'ajio', 'hm'] },
    { id: 'b3', label: '₹3,000 – ₹5,000', max: 5000, total: 4800, retailers: ['hm', 'myntra', 'ajio'] },
    { id: 'b4', label: '₹5,000+', max: 0, total: 8500, retailers: ['zara', 'hm', 'nykaa'] }
  ];
  const styles = ['Minimalist', 'Elegant', 'Trendy', 'Classic', 'Bold', 'Casual'];
  const weathers = ['Hot', 'Pleasant', 'Cold', 'Rainy'];
  const colours = ['Neutral', 'Pastel', 'Bright', 'Dark', 'No preference'];
  const weatherNote = {
    Hot: 'Hot day: pick cotton or linen, and leave heavy layers at home.',
    Pleasant: 'Pleasant weather: the outfit works as it is.',
    Cold: 'Cold day: layer up with something warm.',
    Rainy: 'Rainy day: choose shoes with grip and keep hems above the ankle.'
  };

  /* ---------- Capsule wardrobe ---------- */
  const item = (id, name, hex, q) => ({ id, name, hex, q });
  const capsules = {
    college: { name: 'College', groups: {
      Tops: [item('t1', "White tee", '#f4f1ea', "white tee women"), item('t2', "Black fitted top", '#222222', "black fitted top women"), item('t3', "Oversized shirt", '#a9c4dd', "oversized shirt women"), item('t4', "Striped tee", '#7b8794', "striped tee women"), item('t5', "Hoodie", '#9a9893', "hoodie women")],
      Bottoms: [item('b1', "Straight jeans", '#5b7ea8', "straight jeans women"), item('b2', "Cargo pants", '#8a8263', "cargo pants women"), item('b3', "Denim skirt", '#7d9cc0', "denim skirt women"), item('b4', "Wide-leg trousers", '#3a3a3a', "wide-leg trousers women")],
      Shoes: [item('s1', "White sneakers", '#ffffff', "white sneakers women"), item('s2', "Flat sandals", '#a4764f', "flat sandals women"), item('s3', "Canvas shoes", '#c9bda8', "canvas shoes women")] } },
    work: { name: 'Work', groups: {
      Tops: [item('t1', "White shirt", '#f8f6f0', "white shirt women"), item('t2', "Knit top", '#c9ab85', "knit top women"), item('t3', "Black blouse", '#1f1f1f', "black blouse women"), item('t4', "Blue shirt", '#b7cde3', "blue shirt women"), item('t5', "Beige blazer", '#cdb592', "beige blazer women")],
      Bottoms: [item('b1', "Black trousers", '#262626', "black trousers women"), item('b2', "Beige trousers", '#cdb592', "beige trousers women"), item('b3', "Midi skirt", '#6e4a3a', "midi skirt women"), item('b4', "Pleated trousers", '#77716a', "pleated trousers women")],
      Shoes: [item('s1', "Loafers", '#4b3228', "loafers women"), item('s2', "Block heels", '#1c1a19', "block heels women"), item('s3', "Pointed flats", '#b89f82', "pointed flats women")] } },
    weekend: { name: 'Weekend', groups: {
      Tops: [item('t1', "Camisole", '#e7cfc4', "camisole women"), item('t2', "Graphic tee", '#3b3b3b', "graphic tee women"), item('t3', "Linen shirt", '#e9dfc8', "linen shirt women"), item('t4', "Crop top", '#d8407f', "crop top women"), item('t5', "Knit vest", '#6b6f3e', "knit vest women")],
      Bottoms: [item('b1', "Wide-leg jeans", '#6f8fb5', "wide-leg jeans women"), item('b2', "White trousers", '#f3efe4', "white trousers women"), item('b3', "Printed skirt", '#b86a4a', "printed skirt women"), item('b4', "Linen shorts", '#d6c3a8', "linen shorts women")],
      Shoes: [item('s1', "White sneakers", '#ffffff', "white sneakers women"), item('s2', "Strappy sandals", '#b98b5e', "strappy sandals women"), item('s3', "Ballet flats", '#5e1220', "ballet flats women")] } },
    vacation: { name: 'Vacation', groups: {
      Tops: [item('t1', "Tank top", '#f7f5ef', "tank top women"), item('t2', "Printed shirt", '#d9824b', "printed shirt women"), item('t3', "Crochet top", '#efe3c8', "crochet top women"), item('t4', "Off-shoulder top", '#b7cde3', "off-shoulder top women"), item('t5', "Swim top", '#14654c', "swim top women")],
      Bottoms: [item('b1', "Linen trousers", '#e6dac0', "linen trousers women"), item('b2', "Sarong skirt", '#c96f52', "sarong skirt women"), item('b3', "Denim shorts", '#5b7ea8', "denim shorts women"), item('b4', "Flowy maxi skirt", '#a9b89a', "flowy maxi skirt women")],
      Shoes: [item('s1', "Flat sandals", '#a4764f', "flat sandals women"), item('s2', "Slides", '#d6c3a8', "slides women"), item('s3', "White sneakers", '#ffffff', "white sneakers women")] } },
    brunch: { name: 'Brunch', groups: {
      Tops: [item('t1', "Puff-sleeve top", '#f4f1ea', "puff-sleeve top women"), item('t2', "Satin camisole", '#e7bfb5', "satin camisole women"), item('t3', "Pastel cardigan", '#b9a3d1', "pastel cardigan women"), item('t4', "Floral blouse", '#d98c8c', "floral blouse women"), item('t5', "Polo knit top", '#a9b89a', "polo knit top women")],
      Bottoms: [item('b1', "Midi skirt", '#efe3c8', "midi skirt women"), item('b2', "Mom jeans", '#6f8fb5', "mom jeans women"), item('b3', "Tailored shorts", '#b88a57', "tailored shorts women"), item('b4', "Wide-leg trousers", '#f3efe4', "wide-leg trousers women")],
      Shoes: [item('s1', "Ballet flats", '#5e1220', "ballet flats women"), item('s2', "Kitten heels", '#cdb592', "kitten heels women"), item('s3', "White sneakers", '#ffffff', "white sneakers women")] } },
    party: { name: 'Party', groups: {
      Tops: [item('t1', "Sequin top", '#c99a2e', "sequin top women"), item('t2', "Corset top", '#1c1a19', "corset top women"), item('t3', "Satin camisole", '#a3152b', "satin camisole women"), item('t4', "Halter top", '#5e1220', "halter top women"), item('t5', "Mesh top", '#3a3a3a', "mesh top women")],
      Bottoms: [item('b1', "Black mini skirt", '#1c1a19', "black mini skirt women"), item('b2', "Satin skirt", '#b9a3d1', "satin skirt women"), item('b3', "Leather trousers", '#262626', "leather trousers women"), item('b4', "Flared trousers", '#1f2c4d', "flared trousers women")],
      Shoes: [item('s1', "Heels", '#1c1a19', "heels women"), item('s2', "Ankle boots", '#4b3228', "ankle boots women"), item('s3', "Metallic sandals", '#c9b37a', "metallic sandals women")] } },
    festive: { name: 'Festive', groups: {
      Tops: [item('t1', "Short kurta", '#b3202c', "short kurta women"), item('t2', "Long kurta", '#f4f1ea', "long kurta women"), item('t3', "Embroidered top", '#c99a2e', "embroidered top women"), item('t4', "Peplum top", '#14654c', "peplum top women"), item('t5', "Mirror-work blouse", '#d8407f', "mirror-work blouse women")],
      Bottoms: [item('b1', "Palazzo pants", '#efe3c8', "palazzo pants women"), item('b2', "Sharara", '#5e1220', "sharara women"), item('b3', "Ethnic skirt", '#c96f52', "ethnic skirt women"), item('b4', "Straight ethnic pants", '#f7f5ef', "straight ethnic pants women")],
      Shoes: [item('s1', "Juttis", '#b88a57', "juttis women"), item('s2', "Kolhapuri sandals", '#8a5a3b', "kolhapuri sandals women"), item('s3', "Block heels", '#1c1a19', "block heels women")] } }
  };

  /* ---------- Colour palette ---------- */
  const hex = { White: '#f7f5ef', Cream: '#efe3c8', Beige: '#cdb592', Camel: '#b88a57', Brown: '#5c3d2e', Black: '#1c1a19', Grey: '#9a9893', Navy: '#1f2c4d', 'Denim blue': '#5b7ea8', 'Powder blue': '#b7cde3', Olive: '#6b6f3e', 'Sage green': '#a9b89a', Emerald: '#14654c', Mustard: '#c99a2e', 'Butter yellow': '#f0dd8f', Rust: '#a8532f', Red: '#b3202c', Burgundy: '#5e1220', Blush: '#e7bfb5', 'Hot pink': '#d8407f', Lilac: '#b9a3d1' };
  // for each colour: safe neutrals, soft match, bold match
  const pairs = {
    White: [['Beige', 'Camel'], ['Powder blue', 'Sage green'], ['Red', 'Navy']],
    Black: [['White', 'Camel'], ['Grey', 'Blush'], ['Red', 'Emerald']],
    Beige: [['White', 'Brown'], ['Sage green', 'Blush'], ['Burgundy', 'Navy']],
    Brown: [['Cream', 'Beige'], ['Powder blue', 'Sage green'], ['Mustard', 'Rust']],
    Navy: [['White', 'Camel'], ['Powder blue', 'Grey'], ['Red', 'Mustard']],
    'Denim blue': [['White', 'Beige'], ['Butter yellow', 'Blush'], ['Red', 'Brown']],
    Olive: [['Cream', 'Black'], ['Beige', 'Blush'], ['Rust', 'Mustard']],
    Red: [['White', 'Black'], ['Blush', 'Denim blue'], ['Hot pink', 'Burgundy']],
    Burgundy: [['Cream', 'Grey'], ['Blush', 'Camel'], ['Emerald', 'Navy']],
    Blush: [['White', 'Grey'], ['Cream', 'Lilac'], ['Burgundy', 'Olive']],
    Mustard: [['White', 'Brown'], ['Cream', 'Denim blue'], ['Navy', 'Olive']],
    Lilac: [['White', 'Grey'], ['Butter yellow', 'Powder blue'], ['Emerald', 'Navy']]
  };

  /* ---------- Aesthetic quiz ---------- */
  const aesthetics = {
    cleangirl: { name: 'Clean Girl', tag: 'Fresh, simple, glowing.', desc: 'Neat basics, soft neutrals and small gold jewellery. You look polished without looking like you tried.', colours: ['White', 'Beige', 'Camel', 'Black'], pieces: ['Ribbed tank top', 'Straight trousers', 'White sneakers', 'Gold hoops'], tip: 'Slick-back hair and dewy makeup finish the look.' },
    oldmoney: { name: 'Old Money', tag: 'Quiet, classic, tailored.', desc: 'Timeless shapes and rich neutrals. You like clothes that look good for years, not weeks.', colours: ['Cream', 'Navy', 'Camel', 'Brown'], pieces: ['Cable knit sweater', 'Pleated trousers', 'Leather loafers', 'Pearl earrings'], tip: 'Skip big logos and choose good fit instead.' },
    coquette: { name: 'Coquette', tag: 'Soft, romantic, bow-tied.', desc: 'Bows, lace and pretty details. You love being feminine and you are not shy about it.', colours: ['Blush', 'White', 'Lilac', 'Red'], pieces: ['Lace-trim camisole', 'Satin mini skirt', 'Ballet flats', 'Hair ribbon'], tip: 'One bow is sweet; five is a costume.' },
    streetwear: { name: 'Streetwear', tag: 'Oversized and confident.', desc: 'Relaxed fits, great sneakers and attitude. Comfort and cool matter equally to you.', colours: ['Black', 'Grey', 'Olive', 'White'], pieces: ['Oversized hoodie', 'Cargo pants', 'Chunky sneakers', 'Crossbody bag'], tip: 'Pair one oversized piece with one fitted piece.' },
    boho: { name: 'Boho Chic', tag: 'Free, flowy, earthy.', desc: 'Prints, movement and handmade touches. Your outfits feel like a holiday.', colours: ['Rust', 'Olive', 'Mustard', 'Cream'], pieces: ['Printed flowy top', 'Maxi skirt', 'Tan sandals', 'Layered jewellery'], tip: 'Mix textures such as crochet, cotton and suede.' },
    y2k: { name: 'Y2K Revival', tag: 'Playful, bold, nostalgic.', desc: 'Early-2000s fun: baby tees, low waists and shine. You dress to be noticed.', colours: ['Hot pink', 'Powder blue', 'Lilac', 'White'], pieces: ['Baby tee', 'Low-waist jeans', 'Platform sneakers', 'Shoulder bag'], tip: 'Tinted sunglasses instantly set the mood.' }
  };
  const a = (l, s) => ({ l, s });
  const quiz = [
    { q: 'Which outfit feels most like you?', opts: [a('Tank top, straight trousers, hoops', 'cleangirl'), a('Knit sweater and pleated trousers', 'oldmoney'), a('Lace top and a mini skirt', 'coquette'), a('Big hoodie and cargos', 'streetwear'), a('Flowy skirt and a printed top', 'boho'), a('Baby tee and low-waist jeans', 'y2k')] },
    { q: 'Pick a colour mood.', opts: [a('White and beige', 'cleangirl'), a('Navy and cream', 'oldmoney'), a('Blush and lilac', 'coquette'), a('Black and grey', 'streetwear'), a('Rust and olive', 'boho'), a('Hot pink and baby blue', 'y2k')] },
    { q: 'Shoes you reach for first?', opts: [a('Crisp white sneakers', 'cleangirl'), a('Leather loafers', 'oldmoney'), a('Ballet flats', 'coquette'), a('Chunky trainers', 'streetwear'), a('Tan sandals', 'boho'), a('Platforms', 'y2k')] },
    { q: 'Your go-to accessory?', opts: [a('Small gold hoops', 'cleangirl'), a('Pearl studs', 'oldmoney'), a('A ribbon or bow', 'coquette'), a('A cap or crossbody bag', 'streetwear'), a('Stacked bangles', 'boho'), a('Tinted sunglasses', 'y2k')] },
    { q: 'How would you like your style to be described?', opts: [a('Fresh and effortless', 'cleangirl'), a('Classic and refined', 'oldmoney'), a('Soft and romantic', 'coquette'), a('Cool and confident', 'streetwear'), a('Free-spirited and artsy', 'boho'), a('Playful and daring', 'y2k')] }
  ];

  return { occasions, budgets, styles, weathers, colours, weatherNote, capsules, hex, pairs, aesthetics, quiz };
})();
