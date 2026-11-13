/* MERROR — sample content. Everything on the site is rendered from this file.
   Add a story/outfit/product here and it appears in the right place (and in search).
   Images: every `img` key maps to assets/img/<key>.jpg  (portrait 4:5 or 3:4 works best). */
(function(){
const RET={
  myntra:q=>'https://www.myntra.com/'+encodeURIComponent(q).replace(/%20/g,'-'),
  ajio:q=>'https://www.ajio.com/search/?text='+encodeURIComponent(q),
  zara:q=>'https://www.zara.com/in/en/search?searchTerm='+encodeURIComponent(q),
  hm:q=>'https://www2.hm.com/en_in/search-results.html?q='+encodeURIComponent(q),
  nykaa:q=>'https://www.nykaafashion.com/catalogsearch/result/?q='+encodeURIComponent(q),
  nicobar:q=>'https://www.nicobar.com/search?q='+encodeURIComponent(q),
  souled:q=>'https://www.thesouledstore.com/search?q='+encodeURIComponent(q)
};
const RN={myntra:'Myntra',ajio:'Ajio',zara:'Zara India',hm:'H&M India',nykaa:'Nykaa Fashion',souled:'The Souled Store'};
// Sample products. Prices are indicative ₹ and for demo only. Links open a live search on the retailer.
const P={};
[
 ['whiteshirt','Oversized white poplin shirt','zara',2990,'oversized white shirt women'],
 ['blkfit','Fitted black ribbed top','hm',799,'black fitted ribbed top'],
 ['beigeblz','Relaxed beige blazer','zara',5990,'beige oversized blazer'],
 ['graphic','Vintage graphic tee','souled',599,'graphic oversized t-shirt'],
 ['straightjn','Straight-fit mid-blue jeans','myntra',1799,'straight fit blue jeans'],
 ['wideleg','Wide-leg black trousers','hm',1999,'wide leg black trousers'],
 ['pleated','Pleated tailored trousers','zara',3590,'pleated tailored trousers'],
 ['cargo','Utility cargo pants','souled',1499,'cargo pants'],
 ['hoodie','Heavyweight oversized hoodie','souled',1699,'oversized hoodie'],
 ['sneak','Chunky white sneakers','myntra',2499,'chunky white sneakers'],
 ['retro','Retro low-top trainers','ajio',2799,'retro trainers'],
 ['loafer','Chunky leather loafers','myntra',2999,'chunky loafers women'],
 ['boots','Black ankle boots','ajio',3299,'black ankle boots'],
 ['flats','Satin ballet flats','nykaa',1899,'ballet flats'],
 ['slip','Satin slip dress','zara',3990,'satin slip dress'],
 ['linenset','Linen co-ord set','myntra',2599,'linen co ord set'],
 ['tote','Structured leather tote','ajio',2999,'structured tote bag'],
 ['shoulder','Mini shoulder bag','nykaa',1799,'mini shoulder bag'],
 ['hoops','Chunky silver hoops','nykaa',699,'chunky silver hoop earrings'],
 ['belt','Slim leather belt','myntra',899,'slim leather belt'],
 ['scarf','Silk bandana scarf','ajio',599,'silk scarf'],
 ['shades','Oval tinted sunglasses','myntra',1299,'oval sunglasses'],
 ['kurta','Short block-print kurta','myntra',1899,'short block print kurta'],
 ['jhumka','Oxidised silver jhumkas','nykaa',799,'oxidised silver jhumka'],
 ['trench','Stone trench coat','zara',7990,'trench coat women'],
 ['leather','Cropped faux-leather jacket','hm',3499,'faux leather jacket'],
 ['knit','Chunky cable knit sweater','hm',2299,'cable knit sweater'],
 ['polo','Knit polo top','zara',2290,'knit polo top'],
 ['skirt','Satin midi skirt','myntra',1699,'satin midi skirt'],
 ['bowdress','Bow-detail mini dress','nykaa',2399,'bow mini dress'],
 ['tbl','Linen-blend relaxed blazer','zara',5990,'linen blend blazer'],
 ['ptr','Pleated tropical-wool trousers','myntra',3990,'Mango pleated trousers','Mango · via Myntra'],
 ['tcami','Satin-trim cami top','myntra',1799,'Westside satin camisole top','Westside · via Myntra'],
 ['shirtk','Mandarin-collar poplin shirt','zara',2990,'mandarin collar shirt'],
 ['kurtashirt','Short block-print kurta','nicobar',3500,'kurta','Nicobar'],
 ['strj','Straight-leg everyday jeans','hm',2299,'straight high jeans'],
 ['quickdry','Quick-dry cropped trousers','myntra',1999,'Urbanic cropped trousers','Urbanic · via Myntra'],
 ['raincoat','Packable rain jacket','hm',3499,'rain jacket'],
 ['slides','Grip-sole slides','zara',2990,'slides'],
 ['baggy','Baggy straight jeans','zara',3290,'baggy jeans'],
 ['canvastote','Canvas tote bag','myntra',1500,'Westside canvas tote bag','Westside · via Myntra'],
 ['dbblk','Double-breasted black blazer','myntra',5990,'Mango double breasted blazer','Mango · via Myntra'],
 ['straighttrs','Straight tailored trousers','hm',2499,'tailored trousers'],
 ['bandh','Printed structured blazer','myntra',4990,'Westside printed blazer','Westside · via Myntra'],
 ['longkurta','White cotton long kurta','myntra',1990,'white cotton long kurta'],
 ['redknit','Boxy red co-ord set','myntra',2990,'Urbanic red knit co ord','Urbanic · via Myntra'],
 ['redwide','Red wide-leg trousers','zara',3590,'red wide leg trousers'],
 ['corsetemb','Embroidered corset top','myntra',2490,'Urbanic corset top','Urbanic · via Myntra'],
 ['satintrs','Tailored satin trousers','zara',3590,'satin trousers'],
 ['tencelpants','Tencel wide-leg trousers','myntra',3490,'Mango wide leg trousers','Mango · via Myntra'],
 ['modaltee','Modal crew-neck tee','hm',799,'modal t-shirt'],
 ['boxytee','Heavy-GSM boxy tee','souled',899,'oversized tee'],
 ['canvassneak','Canvas low-top sneakers','myntra',1999,'canvas sneakers'],
 ['minisaree','Lightweight georgette saree','ajio',2999,'georgette saree'],
 ['denimdress','Belted denim shirt dress','myntra',2199,'belted denim shirt dress'],
 ['strawtote','Woven straw tote bag','ajio',1299,'woven straw tote bag'],
 ['sunhat','Wide-brim sun hat','myntra',899,'wide brim sun hat'],
 ['sandals','Flat leather sandals','myntra',1299,'flat leather sandals women'],
 ['meshgloves','Sheer mesh opera gloves','nykaa',799,'mesh gloves'],
 ['beadbag','Beaded mini bag','nykaa',1999,'beaded mini bag'],
 ['redgown','Fitted red column gown','zara',5990,'red column evening gown'],
 ['denimjkt','Patchwork denim jacket','souled',2999,'patchwork denim jacket'],
 ['printtrs','Printed straight trousers','myntra',1599,'printed straight trousers'],
 ['blkls','Black fitted long-sleeve top','hm',899,'black fitted long sleeve top'],
 ['denimshorts','Denim shorts','myntra',1199,'denim shorts women'],
 ['backpack','Compact backpack','ajio',1799,'compact backpack women'],
 ['trolley','Cabin trolley bag','myntra',3499,'cabin trolley bag'],
 ['ruffle','Ruffled column gown','zara',6490,'ruffled evening gown'],
 ['platform','White platform heels','ajio',2499,'white platform heels'],
 ['camelblz','Camel relaxed blazer','zara',5990,'camel blazer women'],
 ['camelpants','Camel wide-leg trousers','zara',3590,'camel wide leg trousers'],
 ['pumps','Pointed pumps','ajio',2199,'pointed pumps'],
 ['blkblz','Black tailored blazer','zara',4990,'black blazer women'],
 ['whitetop','Fitted white top','hm',599,'fitted white top'],
 ['lightjeans','Light-wash straight jeans','myntra',1799,'light wash straight jeans'],
 ['pinkshirt','Pink mandarin-collar shirt','myntra',1299,'pink mandarin collar shirt'],
 ['navysneak','Navy sneakers','myntra',2199,'navy sneakers'],
 ['overcoat','Dark wool-blend overcoat','zara',6990,'dark overcoat women'],
 ['tealtote','Teal structured tote','ajio',2499,'teal tote bag'],
 ['blkpants','Black straight trousers','hm',1799,'black straight trousers'],
 ['bomber','Leather bomber jacket','myntra',4999,'leather bomber jacket'],
 ['whitetee','Classic white tee','hm',499,'white t-shirt'],
 ['greytrs','Cropped grey trousers','zara',2990,'cropped grey trousers'],
 ['derby','Black leather derby shoes','myntra',2999,'black derby shoes'],
 ['whitekurta','White embroidered kurta set','myntra',2499,'white embroidered kurta set'],
 ['juttis','Embroidered juttis','nykaa',999,'embroidered juttis'],
 ['drape','Red and black saree','ajio',2999,'red black saree'],
 ['beadneck','Beaded statement necklace','nykaa',599,'beaded necklace'],
 ['goldear','Gold-tone drop earrings','nykaa',699,'gold drop earrings'],
 ['sequin','Embellished sheer dress','zara',5490,'embellished sheer dress'],
 ['strappy','Strappy heels','ajio',1999,'strappy heels'],
 ['clutch','Mini clutch bag','nykaa',1299,'mini clutch bag'],
 ['slitmaxi','Slit maxi dress','myntra',2999,'slit maxi dress orange'],
 ['silksaree','Blue silk saree, gold border','ajio',5999,'blue silk saree gold border'],
 ['hairacc','Floral hair accessory','nykaa',499,'floral hair accessory'],
 ['lehenga','Fuchsia embroidered lehenga','ajio',7999,'fuchsia lehenga'],
 ['layernk','Layered necklace','nykaa',899,'layered necklace'],
 ['bangles','Glass bangles set','nykaa',399,'glass bangles set'],
 ['pinkjkt','Pink jacket','myntra',2499,'pink jacket women'],
 ['ptflats','Pointed flats','myntra',1699,'pointed flats women'],
 ['sundress','Floral mini sundress','myntra',1599,'floral mini sundress'],
 ['printset','Printed co-ord set','myntra',2799,'printed co ord set women'],
 ['satincami','Black satin cami top','hm',799,'black satin cami top'],
 ['huggies','Gold huggie earrings','nykaa',599,'gold huggie earrings'],
 ['chains','Layered gold chains','nykaa',899,'layered gold chain necklace'],
 ['hoodbrn','Oversized brown hoodie','souled',1699,'oversized brown hoodie']
].forEach(([id,name,r,price,q,label])=>P[id]={id,name,retailer:label||RN[r],price,url:RET[r](q)});
const shop=ids=>ids.map(i=>P[i]).filter(Boolean);

// ---------- WHAT'S POPPIN' ----------
const trends=[
 {id:'t1',vibe:'Office Siren in Metro Cities',title:'The Office Siren',sub:'Tailoring for the AC-cold office and the sweltering commute.',ctx:'Mumbai and Gurugram offices run cold while the commute runs hot, so young professionals dress for two climates at once: a sharp shoulder over a fluid base. Soft tailoring reads polished on a video call and survives a metro platform.',style:'Pair a hip-length blazer with high-rise, straight trousers. Choose unlined tropical wool, linen blends and tencel that breathe but hold a crease. Keep one fluid layer underneath, and carry the blazer on the commute.',col:[['Chai Cream','#e6d3b3'],['Kajal Black','#1c1a19'],['Dune','#bfa68a'],['Brick Dust','#a0522d']],picks:['tbl','ptr','tcami'],img:'trend-soft-tailoring',a:'#b89f82',b:'#5b4636'},
 {id:'t2',vibe:'Deconstructed Kurta-Shirting',title:'Kurta-Shirting, Deconstructed',sub:'The mandarin collar meets the everyday shirt.',ctx:'Campuses and cafes in Delhi and Bengaluru are quietly pulling the mandarin collar and side slits of the kurta into everyday shirting. It is heritage without the costume: worn with jeans, sneakers and silver jewellery.',style:'Go boxy and hip-length with straight jeans or relaxed trousers, sleeves rolled. Poplin, khadi-cotton and chanderi blends stay crisp in the heat. Keep the cut collar-led with side slits, and let one print do the talking.',col:[['Rani Haze','#e3a6b0'],['Indigo Wash','#3d5a8a'],['Chalk Muslin','#f1ebdd'],['Oxidised Silver','#8a8883']],picks:['shirtk','kurtashirt','strj'],img:'look-college-1',a:'#e7bfb5',b:'#3d5a8a'},
 {id:'t3',vibe:'Monsoon Utilitarian',title:'Monsoon Utilitarian',sub:'Dressing for waterlogged streets without giving up style.',ctx:'Four months of rain turn commutes in Mumbai, Chennai and Kolkata into obstacle courses. Gen Z treats function as the aesthetic: cropped hems, quick-dry fabrics and technical shells over soft layers.',style:'Wear cropped trousers (hem 2 to 3 cm above the ankle) with a hip-length shell. Look for quick-dry nylon blends, tencel and waxed cotton. Keep the fit roomy but never trailing, and choose rubber soles over leather.',col:[['Raincoat Yellow','#e5b522'],['Slate Sky','#7c8794'],['Wet Pavement','#4a4f57'],['Banyan Green','#3e5b45']],picks:['quickdry','raincoat','slides'],img:'trend-monsoon',a:'#e5b522',b:'#3e5b45'},
 {id:'t4',vibe:'Thrift-Core Campus',title:'Thrift-Core Campus',sub:'Bandra racks, Hauz Khas finds and the heavy-GSM hoodie.',ctx:'Thrift lanes in Bandra and Colaba, Shahpur Jat boutiques and Indiranagar streetwear drops have made second-hand and oversized the default on campuses from NIFT to Christ University. The look is borrowed, layered and deliberately worn-in.',style:'Go big on top and big on the bottom, and keep one thing fitted (a tee, a belt, a shoe). Choose heavy-GSM cotton, washed denim and corduroy. Pair a boxy hoodie with baggy straight jeans and a canvas tote.',col:[['Haldi Hoodie','#c9a227'],['Washed Denim','#4c6a92'],['Chai Cup','#a67b5b'],['Thrift Charcoal','#3a3a3a']],picks:['hoodie','baggy','canvastote'],img:'trend-oversized',a:'#c9a227',b:'#3a2820'}
];
const launches=[
 {id:'l1',cat:'Street Collab',brand:'Huemn',title:'The Shreyas Iyer capsule',price:'Indicative ₹3,500 – ₹9,000',critique:'Delhi label Huemn, led by creative director Pranav Kirti Misra, has teamed up with cricketer Shreyas Iyer on a capsule and shows at Lakmé Fashion Week this season. It matters because Indian menswear is borrowing international street silhouettes while keeping a designer\'s point of view, and sport-star collaborations show how youth culture now moves between stadium and runway.',hero:[['Boxy bomber jacket','~₹6,500'],['Wide-leg utility trousers','~₹4,500']],img:'drop-huemn',link:'https://www.huemn.in/',cta:'Visit Huemn',a:'#9aa68b',b:'#3c4635'},
 {id:'l2',cat:'Sustainable Upcycle',brand:'Doodlage',title:'Factory-surplus upcycle line',price:'Indicative ₹2,500 – ₹8,000',critique:'Doodlage builds clothing from factory surplus and leftover fabric, and has partnered on upcycled bags with Allied Blenders & Distillers and on ceramics with Srinia. It matters because thrift-minded Gen Z gets one-of-one pieces with an Indian textile hand, and sustainability becomes style rather than a lecture.',hero:[['Patchwork upcycled shirt-dress','~₹5,500'],['Wide-leg co-ord trousers','~₹3,500']],img:'drop-doodlage',link:'https://www.doodlage.in/',cta:'Visit Doodlage',a:'#b89f82',b:'#3a2820'},
 {id:'l3',cat:'Collection Drop',brand:'Nicobar',title:'Recycled wool & everyday linen',price:'Indicative ₹2,500 – ₹9,500',critique:'Nicobar has used recycled wool for shirts, jackets and dresses alongside its linen-led everyday dressing. It matters because it offers a considered, slightly off-duty Indian wardrobe: breathable weaves, quiet palettes and cuts that move between cafe and conference room.',hero:[['Washed-linen camp-collar shirt','~₹3,500'],['Block-print short kurta','~₹3,500']],img:'drop-nicobar',link:'https://www.nicobar.com/',cta:'Visit Nicobar',a:'#a3152b',b:'#3a0b13'},
 {id:'l4',cat:'Footwear',brand:'Almost Gods',title:'Chunky soles & workwear shapes',price:'Indicative ₹3,000 – ₹8,000',critique:'A streetwear label that sits in the Indian sneaker-and-hoodie conversation. It matters because chunky soles and workwear shapes now define campus dressing in Delhi and Bengaluru. Look to it for the silhouette rather than the logo.',hero:[['Chunky-sole sneakers','~₹5,500'],['Heavyweight boxy hoodie','~₹3,500']],img:'drop-almostgods',link:RET.myntra('Almost Gods'),cta:'Find Almost Gods',a:'#6d625a',b:'#1c1a19'}
];
const celebs=[
 {id:'c1',name:'The Off-Duty Suit',muse:'Sobhita Dhulipala',occasion:'Off-Duty Airport Suiting',tag:'Quiet power in tonal black',breakdown:['Outerwear: a double-breasted blazer cut long, buttoned once','Base: a fine-knit or silk tee in the same tone','Trousers: straight and high-rise with a slight break','Shoes & extras: pointed heels and one structured bag'],note:'Tone-on-tone lengthens the line, and the soft base balances the sharp shoulder.',alt:['dbblk','straighttrs'],img:'launch-tailoring',a:'#2a2a2a',b:'#0e0e0e'},
 {id:'c2',name:'The Festival Tailor',muse:'Diljit Dosanjh',occasion:'Music-Festival Street Tailoring',tag:'Heritage, tailored loud',breakdown:['Outerwear: a printed, structured blazer','Base: a long white cotton kurta with side slits','Pants: slim white trousers in a matching tone','Shoes & extras: tan leather brogues and sunglasses'],note:'The white base lets the print lead. A kurta length under a cropped blazer is fusion by proportion, not costume.',alt:['bandh','longkurta'],img:'celeb-streettailoring',a:'#9aa68b',b:'#3c4635'},
 {id:'c3',name:'The Colour-Block Creator',muse:'Komal Pandey',occasion:'Creator Colour-Block',tag:'Maximal colour, minimal clutter',breakdown:['Top: a boxy, short-sleeve top in saturated red','Pants: wide-leg trousers in the exact same red','Shoes: clean white sneakers or a black boot to ground it','Jewellery: a retro digital watch, and nothing more'],note:'Monochrome makes volume look intentional. One colour also means the styling is effortless.',alt:['redknit','redwide'],img:'trend-quiet-maximalism',a:'#a3152b',b:'#2a1014'}
];
const blueprints=[
 {id:'bp1',name:'The Modern Sangeet',sub:'The Diwali card-party look: sharp, youthful, never tacky.',img:'bp-festive',a:'#a3152b',b:'#3a0b13',formula:['Embroidered corset top with brocade or zari trim','Tailored satin trousers','Oxidised silver jhumkas','Block-heel mules','Mini potli or clutch'],fabrics:['Chanderi','Silk blends','Brocade trims','Modal-satin'],weather:['Festival nights run warm: choose a sleeveless corset and carry a light chanderi shawl.','Dark or patterned silks hide sweat marks better than pale poly satin.'],shop:['corsetemb','satintrs','jhumka','clutch']},
 {id:'bp2',name:'The Metro Commute',sub:'AC office at 11, humid platform at 6.',img:'bp-commute',a:'#6d625a',b:'#2a1f18',formula:['Unlined tropical-wool blazer (carried, not worn, outside)','Modal or tencel tee','Wide-leg tencel trousers','Lightweight loafers or flats','Foldable tote'],fabrics:['Unlined tropical wool','Tencel','Modal','Linen blends'],weather:['Dress in layers: tee for the commute, blazer on once you reach the AC.','Open-weave collars wick sweat. Skip heavy cotton shirting in the morning heat.'],shop:['tbl','tencelpants','modaltee','loafer']},
 {id:'bp3',name:'The Campus Sprint',sub:'Lecture hall to canteen to library, in 35°C.',img:'bp-campus',a:'#d6c3a8',b:'#7a6350',formula:['Light-wash straight jeans in a lighter weight','Boxy heavy-GSM tee','Canvas tote with room for a laptop','Canvas sneakers','Cap or tied scarf'],fabrics:['Khadi-denim','Heavy-GSM cotton','Canvas','Jersey'],weather:['In monsoon, cuff jeans 2 to 3 cm above the ankle.','Keep a spare tee in the tote. It beats any sweat fix.'],shop:['strj','boxytee','canvastote','canvassneak']}
];
const buzz=[
 {id:'b1',cat:'Luxury vs. High Street',title:'Luxury resale is growing two to three times faster than new luxury',d:'The RealReal\'s 2026 report says the luxury secondary market is outpacing the primary market, with Gen Z and Millennials driving demand.',src:'FashionUnited',date:'Aug 2026',url:'https://fashionunited.in/news/business/luxury-resale-market-outpaces-primary-market-driven-by-gen-z-and-millennials/2026082555921'},
 {id:'b2',cat:'Designer Updates',title:'India Couture Week opens in Hyderabad for the first time, led by Anamika Khanna',d:'The 2026 edition began at Falaknuma Palace with Khanna\'s "Moonlit Palace" collection, the first time the week has opened outside Delhi.',src:'Outlook Luxe',date:'Jul 2026',url:'https://luxe.outlookindia.com/fashion-beauty/couture/india-couture-week-2026-opens-with-anamika-khannas-stunning-moonlit-palace-collection'},
 {id:'b3',cat:'Industry News',title:'Gen Z is driving secondhand growth, but bad returns cost brands their loyalty',d:'A Seel survey found 60 percent of Gen Z have stopped buying from a brand after a negative returns experience.',src:'FashionUnited',date:'May 2026',url:'https://fashionunited.com/news/fashion/gen-z-is-driving-secondhand-growth-but-poor-returns-are-costing-brands-loyalty/2026052872620'},
 {id:'b4',cat:'Fashion Week',title:'Lakmé Fashion Week x FDCI proves runway fashion can be wearable too',d:'The spring 2026 edition in Mumbai put ready-to-wear and everyday dressability front and centre.',src:"Harper's Bazaar India",date:'Mar 2026',url:'https://www.harpersbazaar.in/fashion/story/lakme-fashion-week-2026-proved-runway-fashion-can-be-wearable-too-1364488-2026-03-24'},
 {id:'b5',cat:'Fashion Week',title:'New York Fashion Week A/W 2026: Calvin Klein, Michael Kors and more',d:'Minimalist chic at Calvin Klein and polished glam at Michael Kors, which marked 45 years with its "Urban Glamour" season.',src:'South China Morning Post',date:'Feb 2026',url:'https://www.scmp.com/magazines/style/fashion/fashion-news/article/3367378/new-york-fashion-week-2026-calvin-kleins-minimalist-chic-michael-kors-polished-glam-and-other'}
];
const stories=[
 {id:'s1',tag:'Trend Radar',title:'Why everyone\'s wearing a third piece',d:'The styling rule that turns basics into outfits.',img:'story-third-piece',a:'#b89f82',b:'#4a3528',url:'whats-poppin.html#trend-radar'},
 {id:'s2',tag:'Style Guide',title:'How to dress for a 9-to-9 day',d:'One outfit, three settings: lecture, lunch, late-night.',img:'story-9to9',a:'#5e1220',b:'#1c1a19',url:'outfit-oclock.html#week'},
 {id:'s3',tag:'Latest Launches',title:'Five Indian labels to bookmark this season',d:'Fresh cuts, honest prices.',img:'story-labels',a:'#d6c3a8',b:'#7a6350',url:'whats-poppin.html#launches'},
 {id:'s4',tag:'Style Me Up',title:'What your colour palette says about you',d:'Undertones, explained without the jargon.',img:'story-palette',a:'#a3152b',b:'#4a0a14',url:'style-me-up.html#palette'}
];

// ---------- OUTFIT O'CLOCK ----------
const occasions=[
 {id:'office',name:'Office & Corporate',blurb:'Polished without the stiffness. Sharp lines, soft fabrics.',looks:[
  {title:'The Camel Suit',desc:'A camel blazer with matching wide-leg trousers, pointed heels and sunglasses. A one-colour power look.',pieces:['Camel blazer','Matching wide-leg trousers','Pointed pumps','Tinted sunglasses'],tip:'A matching set looks expensive, however you buy it.',img:'look-office-1',a:'#b89f82',b:'#4a3528',shop:['camelblz', 'camelpants', 'pumps', 'shades']},
  {title:'Blazer-and-Denim Friday',desc:'A black blazer worn open over a fitted white top and light-wash jeans.',pieces:['Black blazer','Fitted white top','Light-wash jeans','Loafers'],tip:'Dress denim up with one sharp layer.',img:'look-office-2',a:'#2a2a2a',b:'#8a8883',shop:['blkblz', 'whitetop', 'lightjeans', 'loafer']}]},
 {id:'college',name:'College & Everyday',blurb:'Comfortable, repeatable, effortlessly cool.',looks:[
  {title:'Pink Shirt, Easy Denim',desc:'A pink mandarin-collar shirt with light-wash jeans and navy sneakers.',pieces:['Pink mandarin-collar shirt','Light-wash jeans','Navy sneakers','Smartwatch'],tip:'Pastel shirts make denim look fresh.',img:'look-college-1',a:'#e7bfb5',b:'#3d5a8a',shop:['pinkshirt', 'lightjeans', 'navysneak']},
  {title:'The Cold-Morning Lecture',desc:'A dark overcoat with a teal tote and a notebook in hand.',pieces:['Dark overcoat','Teal structured tote','Notebook','Black trousers'],tip:'Pick a bag with one pop of colour.',img:'look-college-2',a:'#2f6f6a',b:'#0e2a29',shop:['overcoat', 'tealtote', 'blkpants']}]},
 {id:'street',name:'Streetwear',blurb:'Volume, layers and sneakers worth talking about.',looks:[
  {title:'Hood Up',desc:'A heavyweight brown hoodie with black trousers, pulled low.',pieces:['Brown oversized hoodie','Black cargo pants','Chunky sneakers','Silver hoops'],tip:'Keep the colours earthy and the shapes big.',img:'look-street-1',a:'#6d625a',b:'#1c1a19',shop:['hoodbrn', 'cargo', 'sneak', 'hoops']},
  {title:'Leather Bomber',desc:'A black leather bomber over a white tee with cropped grey trousers and black derbies.',pieces:['Leather bomber','White tee','Cropped grey trousers','Black derbies'],tip:'A crop at the ankle makes tailored trousers feel street-ready.',img:'look-street-2',a:'#2a2a2a',b:'#5e1220',shop:['bomber', 'whitetee', 'greytrs', 'derby']}]},
 {id:'festive',name:'Festive & Ethnic',blurb:'Heritage, remixed. Tradition with a modern cut.',looks:[
  {title:'Floral Embroidered Kurta Set',desc:'A white kurta with soft floral embroidery, matching straight pants and a draped dupatta.',pieces:['White embroidered kurta','Matching straight pants','Dupatta','Embroidered juttis'],tip:'Pastels and whites feel fresh in daylight celebrations.',img:'look-festive-1',a:'#efe6d6',b:'#b89f82',shop:['whitekurta', 'juttis']},
  {title:'The Red & Black Drape',desc:'A black-and-red drape with a beaded necklace and gold earrings.',pieces:['Red and black saree-style drape','Beaded necklace','Gold earrings','Bindi'],tip:'Red and black is a bold, timeless pairing.',img:'look-festive-2',a:'#a3152b',b:'#14080b',shop:['drape', 'beadneck', 'goldear']}]},
 {id:'party',name:'Party & Night-Out',blurb:'After-dark dressing with a little drama.',looks:[
  {title:'The Sparkle Column',desc:'A sheer, beaded column dress with strappy heels and a statement ring.',pieces:['Embellished sheer dress','Strappy heels','Statement ring','Mini clutch'],tip:'Let the dress shimmer; keep jewellery minimal.',img:'look-party-1',a:'#5e1220',b:'#14080b',shop:['sequin', 'strappy', 'clutch']},
  {title:'Slit & Strappy',desc:'A fitted orange-red maxi with a high slit and strappy heels.',pieces:['Orange-red slit maxi dress','Strappy heels','Mini clutch','Gold earrings'],tip:'One block of bright colour is all you need after dark.',img:'look-party-2',a:'#c1272d',b:'#14080b',shop:['slitmaxi', 'strappy', 'clutch', 'goldear']}]},
 {id:'sangeet',name:'Sangeet & Diwali Parties',blurb:'Fusion that looks like you, not like a costume.',looks:[
  {title:'Corset & Cream Trousers',desc:'A black ruffle-trimmed corset top with wide-leg cream trousers.',pieces:['Black ruffle corset top','Cream wide-leg trousers','Block-heel mules','Silver jhumkas'],tip:'Brocade or zari trim turns any corset into festive wear.',img:'look-sangeet-1',a:'#1c1a19',b:'#d6c3a8',shop:['corsetemb','satintrs','jhumka']},
  {title:'The Minimal Saree',desc:'A pale saree with small star motifs and a sheer black-bordered blouse.',pieces:['Pale saree with star motifs','Sheer black blouse','Oxidised earrings','Flat sandals'],tip:'For a modern drape, swap the blouse for a fitted bodysuit or a cropped blazer.',img:'look-sangeet-2',a:'#9aa68b',b:'#3c4635',shop:['minisaree','jhumka']}]},
 {id:'travel',name:'Travel & Vacation',blurb:'Pack light, look sharp, stay comfortable.',looks:[
  {title:'Airport Pink',desc:'A hot-pink jacket with straight jeans and a matching pink cabin trolley.',pieces:['Pink jacket','Straight jeans','Pointed flats','Pink cabin trolley'],tip:'A colour-matched bag makes any outfit look planned.',img:'look-travel-1',a:'#e7bfb5',b:'#c2185b',shop:['pinkjkt', 'straightjn', 'ptflats', 'trolley']},
  {title:'The Sunny Sundress',desc:'A floral mini sundress with sunglasses, ideal for warm-weather escapes.',pieces:['Floral mini sundress','Tinted sunglasses','Flat sandals','Woven bag'],tip:'Pack dresses: one piece, no outfit planning.',img:'look-travel-2',a:'#efe0a8',b:'#b89f82',shop:['sundress', 'shades', 'sandals', 'strawtote']}]},
 {id:'brunch',name:'Brunch & Date',blurb:'Relaxed romance. Pretty without trying too hard.',looks:[
  {title:'The Printed Co-ord',desc:'A relaxed printed top and matching wide-leg pants with a woven bag and flat sandals.',pieces:['Printed relaxed top','Matching wide-leg pants','Woven bag','Flat sandals'],tip:'Matching prints mean zero decisions.',img:'look-brunch-1',a:'#d6c3a8',b:'#6d625a',shop:['printset', 'strawtote', 'sandals']},
  {title:'Satin & Camel',desc:'A black satin cami with a camel blazer slipped off the shoulder.',pieces:['Black satin cami','Camel blazer','Gold huggies','Layered chains'],tip:'Wear a blazer off the shoulder for relaxed polish.',img:'look-brunch-2',a:'#b89f82',b:'#2a2a2a',shop:['satincami', 'camelblz', 'huggies', 'chains']}]}
];
const week=[
 {d:'Monday',fab:'Unlined tropical wool, tencel',hack:'Carry the blazer on the commute and wear it only inside the AC.',t:'Office Chic',combo:'Grey tweed blazer, black top, black wide-leg trousers',foot:'Pointed pumps or loafers',acc:'Structured tote, slim watch',tip:'Keep the palette tonal. Texture does the talking.',img:'week-mon',a:'#b89f82',b:'#4a3528'},
 {d:'Tuesday',fab:'Heavy-GSM cotton, washed denim',hack:'Dark washes hide monsoon splashes.',t:'Casual Cool',combo:'Mustard hoodie, dark relaxed jeans',foot:'Canvas high-tops',acc:'Smartwatch, crossbody bag',tip:'One bright piece with dark denim always works.',img:'week-tue',a:'#c9a227',b:'#3a2820'},
 {d:'Wednesday',fab:'Modal, tencel',hack:'Modal drapes cool against humid skin.',t:'Minimalist Mood',combo:'Black blazer, black flared trousers, nothing extra',foot:'Black ankle boots',acc:'Thin gold chain, small tote',tip:'Pick one colour family and let the cut do the work.',img:'week-wed',a:'#d6c3a8',b:'#7a6350'},
 {d:'Thursday',fab:'Linen blends, chanderi',hack:'Crease-resistant blends survive a crowded metro.',t:'Smart Casuals',combo:'Camel double-breasted overcoat, tailored trousers, sunglasses',foot:'Leather derbies',acc:'Watch, tinted shades',tip:'A great coat makes everything underneath look intentional.',img:'week-thu',a:'#6d625a',b:'#2a1f18'},
 {d:'Friday',fab:'Cotton twill, stretch cotton',hack:'In monsoon, hem 2 to 3 cm above the ankle.',t:'Friday Fits',combo:'Snake-print flared trousers, fitted black top',foot:'Pointed ankle boots',acc:'Mini shoulder bag, silver hoops',tip:'Let the trousers be loud and keep the top quiet.',img:'week-fri',a:'#a3152b',b:'#3a0b13'},
 {d:'Saturday',fab:'Sequins on a modal base',hack:'Dark or patterned silks hide sweat; carry a spare layer for AC venues.',t:'Party Ready',combo:'Gold sequin dress, statement earrings',foot:'Strappy heels',acc:'Clutch, drop earrings',tip:'When the dress sparkles, keep everything else simple.',img:'week-sat',a:'#5e1220',b:'#14080b'},
 {d:'Sunday',fab:'Khadi-denim, jersey',hack:'Choose grip-sole slides for wet floors.',t:'Effortless Comfort',combo:'Oversized hooded sweatshirt, relaxed trousers',foot:'Clean sneakers or slides',acc:'Baseball cap, tote',tip:'Comfort is a style. Choose pieces that feel good.',img:'week-sun',a:'#efe0a8',b:'#b89f82'}
];
const capPieces=[
 {id:'wt',cat:'Tops & Shirts',n:'White shirt',h:'#f4f1ea'},{id:'bt',cat:'Tops & Shirts',n:'Black fitted tee',h:'#1c1a19'},{id:'gt',cat:'Tops & Shirts',n:'Graphic tee',h:'#b89f82'},
 {id:'dj',cat:'Denim & Trousers',n:'Blue straight jeans',h:'#3d5a8a'},{id:'bk',cat:'Denim & Trousers',n:'Black trousers',h:'#2a2a2a'},{id:'bg',cat:'Denim & Trousers',n:'Beige pleated trousers',h:'#d6c3a8'},
 {id:'bz',cat:'Blazers & Outerwear',n:'Beige blazer',h:'#c9b394'},{id:'lj',cat:'Blazers & Outerwear',n:'Leather jacket',h:'#3a2820'},{id:'tc',cat:'Blazers & Outerwear',n:'Trench coat',h:'#b89f82'},
 {id:'bd',cat:'Dresses',n:'Black slip dress',h:'#14080b'},{id:'sd',cat:'Dresses',n:'Shirt dress',h:'#a3b0c8'},
 {id:'sn',cat:'Shoes',n:'White sneakers',h:'#ffffff'},{id:'lf',cat:'Shoes',n:'Loafers',h:'#4b3228'},{id:'bo',cat:'Shoes',n:'Ankle boots',h:'#1c1a19'},
 {id:'tt',cat:'Accessories',n:'Leather tote',h:'#5e1220'},{id:'hp',cat:'Accessories',n:'Silver hoops',h:'#c0c0c0'}
];
const capOutfits=[
 {n:'The Desk-to-Dinner',p:['wt','bk','bz','lf'],note:'Shirt, trousers, blazer, loafers. The reliable one.'},
 {n:'Weekend Errands',p:['gt','dj','sn','tt'],note:'Easy, relaxed and bag-ready.'},
 {n:'Monochrome Mood',p:['bt','bk','bo','hp'],note:'All black, with a pop of silver.'},
 {n:'Smart Casual Friday',p:['wt','dj','bz','sn'],note:'Dress up denim with a blazer.'},
 {n:'Night-Out Slip',p:['bd','lj','bo','hp'],note:'Slip dress, leather jacket, boots.'},
 {n:'Brunch Layers',p:['bt','bg','tc','sn'],note:'Beige on beige, and a black top for contrast.'},
 {n:'The Shirt Dress Day',p:['sd','tc','lf','tt'],note:'One piece, polished in seconds.'},
 {n:'Rainy-Day Trench',p:['gt','bk','tc','bo'],note:'Weather-proof and stylish.'},
 {n:'Date-Night Denim',p:['bt','dj','lj','bo'],note:'Classic combination, always works.'},
 {n:'Dress It Down',p:['bd','wt','sn'],note:'Slip dress over a white shirt, with sneakers.'},
 {n:'Neutral Brunch',p:['wt','bg','lf','hp'],note:'Soft palette, strong style.'},
 {n:'The Everyday Uniform',p:['gt','bk','sn','tt'],note:'Graphic tee, black trousers, white sneakers.'}
];
const seasons=[
 {id:'summer',name:'Summer',fab:['Linen','Cotton poplin','Seersucker','Light denim'],ideas:['Linen co-ord with sneakers','Slip dress and flat sandals','Boxy tee with tailored shorts'],col:[{n:'Butter',h:'#efe0a8'},{n:'White',h:'#f8f3ea'},{n:'Sky',h:'#a3b0c8'},{n:'Terracotta',h:'#b86a4a'}],acc:['Tinted sunglasses','Straw tote','Bandana scarf'],img:'season-summer',a:'#efe0a8',b:'#b86a4a'},
 {id:'winter',name:'Winter',fab:['Wool','Cashmere blends','Corduroy','Faux leather'],ideas:['Oversized coat and chunky knit','Leather jacket with layered tees','Cord trousers and a turtleneck'],col:[{n:'Cocoa',h:'#4b3228'},{n:'Burgundy',h:'#5e1220'},{n:'Charcoal',h:'#2a2a2a'},{n:'Cream',h:'#efe6d6'}],acc:['Wool scarf','Leather gloves','Ankle boots'],img:'season-winter',a:'#2a2a2a',b:'#5e1220'},
 {id:'monsoon',name:'Monsoon',fab:['Quick-dry synthetics','Light denim','Nylon','Rubberised fabrics'],ideas:['Cropped pants and a waterproof jacket','Shirt dress with rain-friendly sandals','Short kurta and capri combo'],col:[{n:'Olive',h:'#6b6f3e'},{n:'Mustard',h:'#c9a227'},{n:'Navy',h:'#1f2c4d'},{n:'Teal',h:'#2f6f6a'}],acc:['Transparent umbrella','Waterproof backpack','Rubber clogs'],img:'season-monsoon',a:'#2f6f6a',b:'#0e2a29'},
 {id:'spring',name:'Spring & Transitional',fab:['Cotton','Light knits','Chambray','Viscose'],ideas:['Pastel puff-sleeve dress with a light cardigan','Trench over a slip dress','Light blazer with straight jeans'],col:[{n:'Blush',h:'#e7bfb5'},{n:'Sage',h:'#9aa68b'},{n:'Lilac',h:'#b9a8cf'},{n:'Cream',h:'#efe6d6'}],acc:['Silk scarf','Canvas tote','Ballet flats'],img:'season-spring',a:'#e7bfb5',b:'#9aa68b'},
 {id:'festive',name:'Festive Season',fab:['Silk blends','Organza','Velvet','Chanderi'],ideas:['Kurta jacket with straight trousers','Saree-style drape with a crop top','Co-ord set with statement jewellery'],col:[{n:'Marigold',h:'#e3a21a'},{n:'Burgundy',h:'#5e1220'},{n:'Emerald',h:'#0f5a3f'},{n:'Gold',h:'#b89a4a'}],acc:['Jhumkas','Potli bags','Embellished juttis'],img:'season-festive',a:'#a3152b',b:'#e3a21a'}
];

// ---------- STYLE ME UP ----------
const S={
 minimalist:{name:'Minimalist',tag:'Less, but better.',desc:'You value clean lines, quality fabrics and a considered wardrobe. Every piece earns its place, and your outfits read calm and confident.',outfits:[['The White-on-White','Crisp shirt, ivory trousers, sleek flats.'],['Monochrome Column','Tonal knit with straight trousers.'],['Office Blank Canvas','Black blazer, white tee, tailored trousers.']],col:[['Ivory','#f4efe4'],['Black','#1c1a19'],['Stone','#bfb6a6'],['Slate','#5b6068'],['Camel','#b08a5c']],ess:['White poplin shirt','Straight black trousers','Tailored blazer','Fine-gauge knit','Clean white sneakers','Structured tote'],shop:['whiteshirt','wideleg','tote']},
 oldmoney:{name:'Old Money',tag:'Heritage, understated.',desc:'You gravitate to polished, timeless pieces: cable knits, loafers, pearls. Your look is elegant, quiet and unmistakably refined.',outfits:[['The Country Club','Knit polo, pleated trousers, loafers.'],['Sunday Brunch','Striped shirt, camel coat, leather tote.'],['Polo Weekend','Cable knit, chinos, driving shoes.']],col:[['Navy','#1f2c4d'],['Cream','#efe6d6'],['Camel','#b08a5c'],['Forest','#2f4a3a'],['Burgundy','#5e1220']],ess:['Cable knit sweater','Pleated trousers','Loafers','Trench coat','Silk scarf','Pearl studs'],shop:['knit','pleated','loafer']},
 streetwear:{name:'Streetwear',tag:'Loud, layered, you.',desc:'You dress with attitude: oversized silhouettes, statement sneakers and layered graphics. Your outfits start conversations before you do.',outfits:[['Cargo Commander','Utility cargos, boxy hoodie, chunky trainers.'],['Skate Park Layers','Baggy jeans, graphic tee, overshirt.'],['Techwear Edit','Nylon jacket, tapered pants, trainers.']],col:[['Black','#1c1a19'],['Concrete','#8a8883'],['Olive','#6b6f3e'],['Cherry','#a3152b'],['Off-white','#ebe3d3']],ess:['Oversized hoodie','Baggy jeans','Cargo pants','Graphic tees','Chunky sneakers','Cap'],shop:['hoodie','cargo','sneak']},
 casualchic:{name:'Casual Chic',tag:'Easy but intentional.',desc:'You make simple outfits look styled. Relaxed denim, a good blazer and a pair of sneakers you\'d wear anywhere.',outfits:[['Denim & Blazer','Straight jeans, tee, relaxed blazer.'],['The Co-ord Weekend','Linen set with clean trainers.'],['Tee & Trousers','Fitted tee with wide-leg trousers.']],col:[['Denim','#3d5a8a'],['White','#f8f3ea'],['Sand','#d6c3a8'],['Sage','#9aa68b'],['Terracotta','#b86a4a']],ess:['Straight jeans','White tee','Relaxed blazer','Linen co-ord','White sneakers','Canvas tote'],shop:['straightjn','beigeblz','sneak']},
 coquette:{name:'Coquette',tag:'Soft, romantic, bow-tied.',desc:'You love femininity in small details: bows, lace, ballet flats and pastel pinks. Your style is delicate but never childish.',outfits:[['Bow Moment','Bow-detail mini, ballet flats.'],['Pink Picnic','Soft knit, satin skirt, mary janes.'],['Lace Layer','Lace trim cami, cardigan, pleated skirt.']],col:[['Blush','#e7bfb5'],['Cream','#efe6d6'],['Cherry','#a3152b'],['Butter','#efe0a8'],['Lilac','#b9a8cf']],ess:['Ballet flats','Satin skirt','Bow-detail top','Cardigan','Mini bag','Pearl accessories'],shop:['bowdress','flats','skirt']},
 bohemian:{name:'Bohemian',tag:'Free-spirited, earthy.',desc:'You prefer flowing fabrics, earthy tones and handcrafted details. Your outfits feel travelled, relaxed and artistic.',outfits:[['Festival Flow','Printed maxi, layered necklaces, sandals.'],['Earth Tones','Linen shirt, wide trousers, woven bag.'],['Boho Brunch','Peasant blouse, denim skirt, ankle boots.']],col:[['Terracotta','#b86a4a'],['Olive','#6b6f3e'],['Mustard','#c9a227'],['Sand','#d6c3a8'],['Rust','#8a3b1f']],ess:['Flowy maxi dress','Embroidered blouse','Wide-leg trousers','Woven bag','Suede boots','Layered jewellery'],shop:['linenset','kurta','jhumka']},
 sporty:{name:'Sporty',tag:'Fit, functional, fresh.',desc:'You love comfort-first fashion: athleisure, retro trainers, track pants and technical fabrics, styled with sharp precision.',outfits:[['Gym-to-Cafe','Matching set, trainers, mini bag.'],['Retro Runner','Track jacket, straight jeans, retro trainers.'],['Court Classic','Tennis skirt, polo, white sneakers.']],col:[['White','#f8f3ea'],['Navy','#1f2c4d'],['Red','#c1272d'],['Grey','#8a8883'],['Neon Lime','#d8f36a']],ess:['Track jacket','Retro trainers','Joggers','Sports bra top','Windbreaker','Cap'],shop:['retro','hoodie','sneak']},
 classic:{name:'Classic',tag:'Timeless and reliable.',desc:'You prefer outfits that never go out of style: white shirts, trench coats and neat denim. Your wardrobe is dependable and always polished.',outfits:[['Trench & Tee','Trench coat, white tee, straight jeans.'],['Navy & White','Striped shirt, tailored trousers.'],['The Little Black Dress','Simple black dress, pointed flats.']],col:[['Navy','#1f2c4d'],['White','#f8f3ea'],['Camel','#b08a5c'],['Black','#1c1a19'],['Red','#a3152b']],ess:['White shirt','Trench coat','Straight jeans','Black dress','Leather loafers','Simple watch'],shop:['trench','whiteshirt','loafer']},
 quietluxury:{name:'Quiet Luxury',tag:'Understated and expensive.',desc:'You choose quality over logos: cashmere, neutral palettes and perfect tailoring. Your look whispers rather than shouts.',outfits:[['Cashmere Day','Cashmere sweater, wool trousers, loafers.'],['Neutral Layers','Camel coat, cream knit, tailored pants.'],['Evening Quiet','Silk slip, long coat, leather flats.']],col:[['Oatmeal','#d9cbb2'],['Cocoa','#4b3228'],['Cream','#efe6d6'],['Taupe','#8c7b6b'],['Charcoal','#2a2a2a']],ess:['Cashmere knit','Wool trousers','Long coat','Silk blouse','Leather loafers','Quality tote'],shop:['knit','pleated','trench']},
 edgy:{name:'Edgy',tag:'Dark, sharp, a little dangerous.',desc:'You like contrast, attitude and statement pieces: leather, black and silver. You dress to make an impression.',outfits:[['Leather & Lace','Leather jacket, slip dress, boots.'],['Punk Tailoring','Black blazer, band tee, ripped jeans.'],['All-Black Attitude','Black cargos, bodysuit, boots.']],col:[['Black','#1c1a19'],['Oxblood','#4a0a14'],['Silver','#b9bcc0'],['Charcoal','#2a2a2a'],['Cherry','#a3152b']],ess:['Leather jacket','Black boots','Ripped jeans','Band tee','Silver jewellery','Black blazer'],shop:['leather','boots','slip']}
};
const quiz=[
 {q:'Which outfit would you grab first?',hint:'Go with your gut.',opts:[
  {l:'Oversized hoodie and jeans',s:{streetwear:2,sporty:1},img:'quiz-q1a',a:'#6d625a',b:'#1c1a19'},
  {l:'Crisp white shirt and black trousers',s:{minimalist:1,classic:1,oldmoney:1},img:'quiz-q1b',a:'#d6c3a8',b:'#7a6350'},
  {l:'Tulle, bows and a soft blazer',s:{coquette:2,casualchic:1},img:'quiz-q1c',a:'#e7bfb5',b:'#a3152b'},
  {l:'Leather jacket and loose denim',s:{edgy:2,streetwear:1},img:'quiz-q1d',a:'#2a2a2a',b:'#5e1220'}]},
 {q:'Pick your colour palette.',hint:'The one you\'d wear all season.',opts:[
  {l:'Black, white, grey',s:{minimalist:2,edgy:1,classic:1},img:'quiz-q2a',a:'#1c1a19',b:'#efe6d6'},
  {l:'Cream, camel, cocoa',s:{quietluxury:2,oldmoney:1,minimalist:1},img:'quiz-q2b',a:'#d9cbb2',b:'#4b3228'},
  {l:'Blush, butter, lilac',s:{coquette:2,casualchic:1},img:'quiz-q2c',a:'#e7bfb5',b:'#efe0a8'},
  {l:'Terracotta, olive, rust',s:{bohemian:2,casualchic:1},img:'quiz-q2d',a:'#b86a4a',b:'#6b6f3e'}]},
 {q:'What does a normal day look like?',hint:'Pick the one closest to your routine.',opts:[
  {l:'Lectures, cafe, library',s:{casualchic:2,minimalist:1},img:'quiz-q3a',a:'#b89f82',b:'#4a3528'},
  {l:'Office, meetings, lunch',s:{classic:2,quietluxury:1,oldmoney:1},img:'quiz-q3b',a:'#6d625a',b:'#2a1f18'},
  {l:'Studio, gym, errands',s:{sporty:2,streetwear:1},img:'quiz-q3c',a:'#1f2c4d',b:'#0c1226'},
  {l:'Creative work, markets, galleries',s:{bohemian:2,edgy:1},img:'quiz-q3d',a:'#8a3b1f',b:'#3a2820'}]},
 {q:'Choose your silhouette.',hint:'How do you like clothes to fit?',opts:[
  {l:'Oversized and slouchy',s:{streetwear:2,casualchic:1},img:'quiz-q4a',a:'#6d625a',b:'#1c1a19'},
  {l:'Sharp and tailored',s:{classic:1,oldmoney:2,quietluxury:1},img:'quiz-q4b',a:'#2a2a2a',b:'#0e0e0e'},
  {l:'Fitted and sleek',s:{edgy:2,minimalist:1},img:'quiz-q4c',a:'#5e1220',b:'#14080b'},
  {l:'Flowy and soft',s:{bohemian:2,coquette:1},img:'quiz-q4d',a:'#efe0a8',b:'#b89f82'}]},
 {q:'Who\'s your fashion inspiration?',hint:'Pick the board you\'d pin from.',opts:[
  {l:'Street-style photographers',s:{streetwear:1,casualchic:1,edgy:1},img:'quiz-q5a',a:'#6d625a',b:'#3a2820'},
  {l:'Riviera summers & heritage brands',s:{oldmoney:2,quietluxury:1,classic:1},img:'quiz-q5b',a:'#a3b0c8',b:'#1f2c4d'},
  {l:'Sneakerheads & athleisure',s:{sporty:2,streetwear:1},img:'quiz-q5c',a:'#c1272d',b:'#1c1a19'},
  {l:'Rock-and-roll leather',s:{edgy:2,coquette:1},img:'quiz-q5d',a:'#14080b',b:'#a3152b'}]},
 {q:'What are you dressing for most?',hint:'Pick your main occasion.',opts:[
  {l:'Weekend brunch',s:{casualchic:2,coquette:1,bohemian:1},img:'quiz-q6a',a:'#efe0a8',b:'#b89f82'},
  {l:'The 9-to-5',s:{classic:2,minimalist:1,quietluxury:1},img:'quiz-q6b',a:'#6d625a',b:'#2a1f18'},
  {l:'Night out',s:{edgy:2,streetwear:1},img:'quiz-q6c',a:'#5e1220',b:'#14080b'},
  {l:'Everything in between',s:{casualchic:1,sporty:1,minimalist:1},img:'quiz-q6d',a:'#d6c3a8',b:'#6d625a'}]},
 {q:'Finally, pick your shoes.',hint:'They say a lot.',opts:[
  {l:'Chunky white sneakers',s:{streetwear:1,casualchic:1,sporty:1},img:'quiz-q7a',a:'#f8f3ea',b:'#8a8883'},
  {l:'Chunky loafers',s:{oldmoney:2,classic:1,quietluxury:1},img:'quiz-q7b',a:'#4b3228',b:'#1c1a19'},
  {l:'Bow ballet flats',s:{coquette:2,minimalist:1},img:'quiz-q7c',a:'#e7bfb5',b:'#a3152b'},
  {l:'Lace-up boots',s:{edgy:2,bohemian:1},img:'quiz-q7d',a:'#2a2a2a',b:'#0e0e0e'}]}
];

// AI stylist demo responses: {looks:[title, desc], acc:{shoes,bag,jewellery}, shop:[ids]}
const stylist={
 jeans:{label:'Jeans',looks:[['White oversized shirt + sneakers','Crisp and easy. Leave the shirt untucked and roll the cuffs.'],['Black fitted top + boots','Dark on top, light on bottom: a night-out staple.'],['Beige blazer + basic tee','Smart casual in seconds.'],['Graphic tee + chunky sneakers','Weekend-ready and completely relaxed.']],acc:{Footwear:'Chunky sneakers, ankle boots, loafers',Bags:'Mini shoulder bag, structured tote',Jewellery:'Silver hoops, layered chains'},shop:['whiteshirt','blkfit','beigeblz','graphic','sneak','boots']},
 trousers:{label:'Trousers',looks:[['Fitted knit + loafers','Soft and sleek, tucked in.'],['Crisp white shirt + blazer','The nine-to-five formula.'],['Ribbed tank + oversized coat','Minimal and cool for cooler evenings.'],['Boxy tee + chunky sneakers','Dress-down tailoring.']],acc:{Footwear:'Loafers, pointed flats, white sneakers',Bags:'Leather tote, baguette bag',Jewellery:'Gold huggies, a slim watch'},shop:['polo','whiteshirt','trench','sneak','loafer','tote']},
 shirt:{label:'Shirt',looks:[['Open over a fitted tee + jeans','Layered and relaxed.'],['Tucked into tailored trousers','Smart without trying.'],['Over a slip dress','An unexpected, elegant pairing.'],['Worn as a mini dress + belt','Cinch and go.']],acc:{Footwear:'Loafers, sneakers, ankle boots',Bags:'Crossbody, canvas tote',Jewellery:'Chunky hoops, a layered chain'},shop:['straightjn','pleated','slip','belt','loafer','tote']},
 tee:{label:'T-shirt / Top',looks:[['Tucked into wide-leg trousers','Add a belt to define the waist.'],['Under a blazer with jeans','Classic casual-smart.'],['Layered under a slip dress','Edgy twist on a soft piece.'],['Tied at the hem + cargos','Streetwear-ready.']],acc:{Footwear:'Sneakers, boots, slides',Bags:'Mini shoulder bag, tote',Jewellery:'Silver rings, chain necklace'},shop:['wideleg','beigeblz','slip','cargo','sneak','shoulder']},
 dress:{label:'Dress',looks:[['Leather jacket + boots','Hard and soft.'],['Oversized shirt tied at the waist','Casual cover-up.'],['Trench + loafers','Smart, rainy-day-ready.'],['Cardigan + ballet flats','Soft and sweet.']],acc:{Footwear:'Ankle boots, ballet flats, strappy sandals',Bags:'Mini shoulder bag, clutch',Jewellery:'Drop earrings, a delicate chain'},shop:['leather','whiteshirt','trench','knit','boots','flats']},
 blazer:{label:'Blazer',looks:[['White tee + straight jeans','Effortless and airy.'],['Slip dress + sneakers','Smart meets casual.'],['Matching trousers + shirt','Power dressing, elevated.'],['Hoodie underneath + cargos','High-low streetwear.']],acc:{Footwear:'Loafers, sneakers, boots',Bags:'Structured tote, laptop sleeve',Jewellery:'Studs, thin watch'},shop:['whiteshirt','slip','pleated','hoodie','loafer','tote']},
 jacket:{label:'Jacket',looks:[['Over a white tee + straight jeans','Timeless and easy.'],['With a slip dress and boots','Edgy-feminine.'],['With a hoodie + joggers','Weekend uniform.'],['With a collared shirt + trousers','Smart-casual office.']],acc:{Footwear:'Boots, sneakers',Bags:'Mini shoulder bag, backpack',Jewellery:'Silver hoops, chains'},shop:['graphic','slip','hoodie','whiteshirt','boots','sneak']},
 skirt:{label:'Skirt',looks:[['Fitted tee + ballet flats','Soft and simple.'],['Oversized knit + boots','Layered and cosy.'],['Crisp shirt + loafers','Smart and sharp.'],['Graphic tee + sneakers','Cool and relaxed.']],acc:{Footwear:'Ballet flats, boots, loafers',Bags:'Mini bag, tote',Jewellery:'Dainty necklace, hoops'},shop:['blkfit','knit','whiteshirt','graphic','flats','boots']},
 sneakers:{label:'Sneakers',looks:[['Straight jeans + overshirt','Classic and comfortable.'],['Midi skirt + tee','Sporty-feminine.'],['Slip dress + jacket','Elevated and edgy.'],['Tailored trousers + tee','Smart casual.']],acc:{Bags:'Crossbody, backpack',Jewellery:'Minimal chains'},shop:['straightjn','skirt','slip','pleated','graphic','shoulder']},
 kurta:{label:'Kurta',looks:[['With straight jeans','The easiest fusion.'],['With wide-leg trousers + jhumkas','Festive and modern.'],['Over a long skirt','Relaxed layering.'],['Belted over cigarette pants','Sharper silhouette.']],acc:{Footwear:'Flats, juttis, white sneakers',Bags:'Potli, tote',Jewellery:'Oxidised silver, jhumkas'},shop:['straightjn','wideleg','jhumka','belt','tote','sneak']}
};
const occNote={'':'',office:'Styled for the office: keep colours neutral and fits polished.',college:'Styled for campus: comfort first, with one statement piece.',party:'Styled for a night out: add some shine and a bolder shoe.',date:'Styled for a date: soft textures and a hint of drama.',travel:'Styled for travel: layers and comfortable shoes.',festive:'Styled for festivities: add jewel tones and gold accents.'};

// ---------- PERSONAL COLOUR ----------
const palettes={
 warm:{name:'Warm Undertone',desc:'Golden, peachy or olive skin tones glow in earthy, sun-baked colours.',best:[['Terracotta','#b86a4a'],['Olive','#6b6f3e'],['Mustard','#c9a227'],['Camel','#b08a5c'],['Rust','#8a3b1f'],['Cream','#efe6d6'],['Coral','#e2725b'],['Chocolate','#4b3228']],avoid:[['Icy Blue','#c9dbe9'],['Stark White','#ffffff'],['Fuchsia','#c2185b']],combos:[['Rust + Cream + Olive',['#8a3b1f','#efe6d6','#6b6f3e']],['Mustard + Chocolate + Denim',['#c9a227','#4b3228','#3d5a8a']],['Coral + Camel + White',['#e2725b','#b08a5c','#f8f3ea']]],outfits:['Rust shirt, cream trousers, camel loafers','Olive co-ord with a chocolate belt and tote']},
 cool:{name:'Cool Undertone',desc:'Pink, rosy or blue-toned skin tones suit jewel and icy colours.',best:[['Navy','#1f2c4d'],['Emerald','#0f5a3f'],['Burgundy','#5e1220'],['Lavender','#b9a8cf'],['Charcoal','#2a2a2a'],['Rose','#d98ca3'],['Icy Blue','#c9dbe9'],['Pure White','#ffffff']],avoid:[['Mustard','#c9a227'],['Orange','#e8742a'],['Khaki','#a49a67']],combos:[['Navy + White + Rose',['#1f2c4d','#ffffff','#d98ca3']],['Burgundy + Charcoal + Lavender',['#5e1220','#2a2a2a','#b9a8cf']],['Emerald + Cream + Silver',['#0f5a3f','#efe6d6','#b9bcc0']]],outfits:['Navy blazer, white tee, charcoal trousers','Emerald slip dress with silver hoops']},
 neutral:{name:'Neutral Undertone',desc:'A balance of warm and cool: you can wear a broad range of soft, muted colours.',best:[['Dusty Rose','#c8909a'],['Sage','#9aa68b'],['Taupe','#8c7b6b'],['Soft Teal','#4d8a86'],['Mauve','#a07a96'],['Oatmeal','#d9cbb2'],['Denim','#3d5a8a'],['Cherry','#a3152b']],avoid:[['Neon Orange','#ff6a00'],['Electric Yellow','#fff200']],combos:[['Sage + Oatmeal + Denim',['#9aa68b','#d9cbb2','#3d5a8a']],['Dusty Rose + Taupe + White',['#c8909a','#8c7b6b','#f8f3ea']],['Cherry + Denim + Cream',['#a3152b','#3d5a8a','#efe6d6']]],outfits:['Sage shirt, denim trousers, taupe loafers','Dusty rose knit with cream trousers']}
};

// Search index (built from the sections above)
const index=[
 ...trends.map(t=>({t:t.title,k:'Trend Radar',u:'whats-poppin.html#trend-radar',x:t.vibe+' '+t.ctx+' '+t.style})),
 ...launches.map(t=>({t:t.brand+': '+t.title,k:'Brand drop · '+t.cat,u:'whats-poppin.html#launches',x:t.critique})),
 ...celebs.map(t=>({t:t.name+': '+t.occasion+' ('+t.muse+')',k:'Style breakdown',u:'whats-poppin.html#celeb',x:t.tag+' '+t.note})),
 ...blueprints.map(t=>({t:t.name,k:'Blueprint',u:'outfit-oclock.html#blueprints',x:t.sub+' '+t.fabrics.join(' ')})),
 ...buzz.map(t=>({t:t.title,k:'Fashion Buzz · '+t.src,u:'whats-poppin.html#buzz',x:t.d})),
 ...occasions.map(o=>({t:o.name,k:'Occasion',u:'outfit-oclock.html#occasions',x:o.blurb+' '+o.looks.map(l=>l.title+' '+l.desc).join(' ')})),
 ...week.map(w=>({t:w.d+': '+w.t,k:'7-Day Guide',u:'outfit-oclock.html#week',x:w.combo})),
 ...seasons.map(s=>({t:s.name+' styling',k:'Seasonal',u:'outfit-oclock.html#seasons',x:s.fab.join(' ')+s.ideas.join(' ')})),
 {t:'Capsule Cupboard',k:'Wardrobe',u:'outfit-oclock.html#capsule',x:'capsule wardrobe essentials mix and match'},
 {t:'Find Your Style Quiz',k:'Style Me Up',u:'style-me-up.html#quiz',x:'quiz style personality minimalist old money streetwear coquette'},
 {t:'AI Styling Bot (demo)',k:'Style Me Up',u:'style-me-up.html#stylist',x:'upload clothes outfit ideas jeans shirt blazer'},
 {t:'Personal Colour Palette',k:'Style Me Up',u:'style-me-up.html#palette',x:'colour analysis undertone warm cool neutral swatches'}
];
window.MERROR={RET,P,shop,trends,launches,celebs,blueprints,buzz,stories,occasions,week,capPieces,capOutfits,seasons,S,quiz,stylist,occNote,palettes,index};
})();
