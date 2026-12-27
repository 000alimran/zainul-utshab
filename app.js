{
/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const BN = '০১২৩৪৫৬৭৮৯';
const bnNum = s => String(s).replace(/\d/g, d => BN[d]);
let lang = 'bn';
try { if (localStorage.getItem('zu-lang') === 'en') lang = 'en'; } catch (e) {}
const T = o => (lang === 'en' ? o.en : o.bn);
const N = s => (lang === 'en' ? String(s) : bnNum(s));
const ord = n => lang === 'en'
  ? n + (['th','st','nd','rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)] || 'th')
  : bnNum(n) + 'তম';

/* ---------- data ---------- */
const YEAR = 2026;
const FEST_START = Date.parse('2026-12-27T10:00:00+06:00');
const FEST_END = Date.parse('2026-12-29T19:00:00+06:00');

const rituals = [
  {bn:'সমাধিতে শ্রদ্ধা', en:'Tribute at the grave', dbn:'২৯ ডিসেম্বর সকালে, কেন্দ্রীয় মসজিদের পাশে', den:'Morning of 29 Dec, beside the Central Mosque', c:'var(--ink)'},
  {bn:'জয়নুল মেলা', en:'The Zainul fair', dbn:'আট বিভাগের স্টল আর দেশের কারিগর', den:'Stalls of eight departments and artisans from across the country', c:'var(--orange)'},
  {bn:'শিক্ষকদের প্রদর্শনী', en:"Teachers' exhibition", dbn:'জয়নুল গ্যালারি ১ ও ২', den:'Zainul Gallery 1 and 2', c:'var(--teal)'},
  {bn:'স্মারক বক্তৃতা', en:'Memorial lecture', dbn:'একজন শিল্প-তাত্ত্বিক বা গবেষক', den:'Given by an art historian or scholar', c:'var(--plum)'},
  {bn:'জয়নুল সম্মাননা', en:'Zainul Award', dbn:'ক্রেস্ট ও মানপত্র, দেশি ও বিদেশি শিল্পী', den:'Crest and citation for artists from home and abroad', c:'var(--yellow)'},
  {bn:'বকুলতলার আসর', en:'Evening at Bakultala', dbn:'শিক্ষার্থীদের গান আর নাচ', den:'Songs and dance by students', c:'var(--teal)'}
];

const stalls = {s:'10:00', e:'19:00', bn:'জয়নুল মেলা খোলা', en:'Zainul Fair open', pbn:'চারুকলা প্রাঙ্গণ, সকাল ১০টা থেকে সন্ধ্যা ৭টা', pen:'Charukala grounds, 10 am to 7 pm'};
const R = (rbn, ren, bn, en, tbn, ten) => ({rbn, ren, bn, en, tbn, ten});
const DEAN = R('সভাপতি', 'Presiding', 'অধ্যাপক ড. মো. আজহারুল ইসলাম শেখ', 'Prof Dr Md Azharul Islam Sheikh', 'ডিন, চারুকলা অনুষদ', 'Dean, Faculty of Fine Arts');
const MAINUL = (rbn, ren) => R(rbn, ren, 'প্রকৌশলী ময়নুল আবেদিন', 'Engr Mainul Abedin', '', '');
const days = [
  {d:'2026-12-27', n:27, bn:'ডিসেম্বর, রবিবার', en:'December, Sunday', ev:[
    stalls,
    {s:'11:00', e:'12:00', bn:'মেলা উদ্বোধন ও পরিদর্শন', en:'The fair opens, with a walk through', pbn:'লিচুতলা, চারুকলা অনুষদ', pen:'Lichutola, Faculty of Fine Arts'},
    {s:'12:00', e:'13:30', bn:'শিল্পকর্ম প্রদর্শনীর উদ্বোধন', en:'The art exhibition opens', pbn:'জয়নুল গ্যালারি, চারুকলা অনুষদ', pen:'Zainul Gallery, Faculty of Fine Arts', ppl:[
      R('প্রধান অতিথি', 'Chief guest', 'অধ্যাপক ড. এ বি এম ওবায়দুল ইসলাম', 'Prof Dr ABM Obaidul Islam', 'উপাচার্য, ঢাকা বিশ্ববিদ্যালয়', 'Vice-Chancellor, University of Dhaka'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক ড. আবদুস সালাম', 'Prof Dr Abdus Salam', 'প্রো-উপাচার্য (শিক্ষা)', 'Pro-Vice-Chancellor (Academic)'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক আল-আমিন', 'Prof Al-Amin', 'কোষাধ্যক্ষ, ঢাকা বিশ্ববিদ্যালয়', 'Treasurer, University of Dhaka'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক রেজা আসাদ আল হুদা অনুপম', 'Prof Reza Asad Al Huda Anupam', 'গ্রাফিক ডিজাইন বিভাগ', 'Department of Graphic Design'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক ইসরাফিল প্রাং', 'Prof Israfil Prang', 'প্রক্টর, ঢাকা বিশ্ববিদ্যালয়', 'Proctor, University of Dhaka'),
      DEAN]}
  ]},
  {d:'2026-12-28', n:28, bn:'ডিসেম্বর, সোমবার', en:'December, Monday', ev:[
    stalls,
    {s:'15:00', e:'17:00', bn:'স্মারক বক্তৃতা', en:'Memorial lecture', pbn:'ওসমান জামাল মিলনায়তন, চারুকলা অনুষদ', pen:'Osman Jamal Auditorium, Faculty of Fine Arts', ppl:[
      R('বক্তা', 'Speaker', 'অধ্যাপক ড. শেখ মনির উদ্দিন', 'Prof Dr Sheikh Monir Uddin', 'মহাপরিচালক, বাংলাদেশ জাতীয় জাদুঘর', 'Director General, Bangladesh National Museum'),
      MAINUL('প্রধান অতিথি', 'Chief guest'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক ড. মো. আব্দুস সাত্তার', 'Prof Dr Md Abdus Sattar', 'অনারারি অধ্যাপক, প্রাচ্যকলা বিভাগ', 'Honorary Professor, Oriental Art'),
      R('বিশেষ অতিথি', 'Special guest', 'অধ্যাপক আবুল মনসুর', 'Prof Abul Monsur', 'শিল্পী, লেখক ও শিল্প সমালোচক', 'Artist, writer and art critic'),
      DEAN]}
  ]},
  {d:'2026-12-29', n:29, bn:'ডিসেম্বর, মঙ্গলবার', en:'December, Tuesday', ev:[
    {s:'09:30', e:'10:00', bn:'শিল্পাচার্যের সমাধিতে পুষ্পস্তবক অর্পণ', en:"Wreaths at the Shilpacharya's grave", pbn:'ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় মসজিদ প্রাঙ্গণ', pen:'Dhaka University Central Mosque grounds'},
    stalls,
    {s:'10:00', e:'12:00', bn:'জয়নুল সম্মাননা প্রদান অনুষ্ঠান', en:'Zainul Award ceremony', pbn:'চারুকলা অনুষদ', pen:'Faculty of Fine Arts', ppl:[
      R('সম্মাননাপ্রাপ্ত শিল্পী', 'Award recipient', 'অধ্যাপক ড. ফরিদা জামান', 'Prof Dr Farida Zaman', 'সংখ্যাতিরিক্ত অধ্যাপক, অঙ্কন ও চিত্রায়ণ বিভাগ', 'Supernumerary Professor, Drawing and Painting'),
      R('সম্মাননাপ্রাপ্ত শিল্পী', 'Award recipient', 'অধ্যাপক আবুল মনসুর', 'Prof Abul Monsur', 'শিল্পী, লেখক ও শিল্প সমালোচক', 'Artist, writer and art critic'),
      R('প্রধান অতিথি', 'Chief guest', 'অধ্যাপক ড. মোহাম্মদ আলমোজাদ্দেদী আলফেছানী', 'Prof Dr Mohammad Almojaddedi Alfesani', 'প্রো-উপাচার্য (প্রশাসন), ঢাকা বিশ্ববিদ্যালয়', 'Pro-Vice-Chancellor (Administration)'),
      MAINUL('বিশেষ অতিথি', 'Special guest'),
      R('বিশেষ অতিথি', 'Special guest', 'জনাব মো. মহসিন হাবিব চৌধুরী', 'Md Mohsin Habib Chowdhury', 'সিইও ও ব্যবস্থাপনা পরিচালক, বার্জার পেইন্টস বাংলাদেশ লিমিটেড', 'CEO and MD, Berger Paints Bangladesh Ltd'),
      R('বিশেষ অতিথি', 'Special guest', 'জনাব কাজী মাহবুবুল আলম', 'Kazi Mahbubul Alam', 'পরিচালক, বাংলাদেশ লোক ও কারুশিল্প ফাউন্ডেশন, সোনারগাঁও', 'Director, Bangladesh Folk Arts and Crafts Foundation, Sonargaon'),
      DEAN]},
    {s:'15:30', e:'18:00', bn:'সাংস্কৃতিক অনুষ্ঠান', en:'Cultural programme', pbn:'পরিবেশনায় চারুকলা অনুষদের বর্তমান ও প্রাক্তন শিক্ষার্থীরা', pen:'By present and former students of the faculty'}
  ]}
];

const life = [
  [1914, 'কেন্দুয়ায় (তখন বৃহত্তর ময়মনসিংহ) জন্ম, ২৯ ডিসেম্বর। শৈশব কাটে ব্রহ্মপুত্রের পাড়ে।', 'Born on 29 December at Kendua, then greater Mymensingh. Grows up on the banks of the Brahmaputra.'],
  [1933, 'কলকাতা গভর্নমেন্ট স্কুল অব আর্টে ভর্তি, পাঁচ বছরের পড়া।', 'Joins the Government School of Art, Calcutta, for five years.'],
  [1938, 'ব্রহ্মপুত্রের জলরং সিরিজে নিখিল ভারত প্রদর্শনীতে গভর্নরের স্বর্ণপদক; আর্ট স্কুলে শিক্ষকতা শুরু।', "Wins the Governor's Gold Medal for Brahmaputra watercolours and starts teaching at the school."],
  [1943, 'মন্বন্তরের দুর্ভিক্ষের স্কেচ: সস্তা প্যাকিং কাগজে চীনা কালি আর তুলি।', 'Draws the Bengal famine in Chinese ink and brush on cheap packing paper.'],
  [1947, 'দেশভাগের পর ঢাকায় চলে আসা।', 'Moves to Dhaka after Partition.'],
  [1948, 'ঢাকায় আর্ট ইনস্টিটিউট প্রতিষ্ঠা, প্রতিষ্ঠাতা অধ্যক্ষ। আজকের চারুকলার শুরু।', 'Founds the art institute in Dhaka as founding principal: the start of today’s Charukala.'],
  [1951, 'লন্ডনের স্লেড স্কুলে দুই বছর; লোকশিল্প থেকে নিজস্ব ধারার খোঁজ।', 'Two years at the Slade School, London; turns to folk forms for a style of his own.'],
  [1953, 'পাইন্যার মা, দুই মহিলা: গোয়াশে বাংলার মানুষ।', "Painna's Mother and Two Women, in gouache."],
  [1959, 'সংগ্রাম: গরুর গাড়ি টানার লড়াই, তাঁর বিখ্যাত ছবি।', 'The Struggle, his famous image of a cart and bullock.'],
  [1969, 'নবান্ন: প্রায় ৬৫ ফুট লম্বা স্ক্রল, গণঅভ্যুত্থানের উদ্‌যাপনে।', 'Nabanna, a scroll about 65 feet long, for the mass uprising.'],
  [1970, 'মনপুরা: ঘূর্ণিঝড়ে নিহতদের স্মরণে প্রায় ৩০ ফুটের স্ক্রল।', 'Monpura, a 30-foot scroll for those killed by the cyclone.'],
  [1975, 'সোনারগাঁয়ে লোকশিল্প জাদুঘর; ময়মনসিংহে শিল্পাচার্য জয়নুল আবেদিন সংগ্রহশালা।', 'Founds the Folk Art Museum at Sonargaon and his own museum in Mymensingh.'],
  [1976, '২৮ মে ঢাকায় মৃত্যু; সমাহিত ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় মসজিদের পাশে।', 'Dies in Dhaka on 28 May; buried beside the Dhaka University Central Mosque.'],
  [2009, 'বুধ গ্রহের একটি গর্তের নাম "আবেদিন"। একই বছর চারুকলায় প্রথম জয়নুল উৎসব।', 'A crater on Mercury is named Abedin. The first Jainul Utsab is held the same year.']
];

const quotes = [
  {bn:'জয়নুল আবেদিনের শিল্পকলার সঙ্গে পরিচিত না হয়ে বাঙালি হিসেবে গড়ে ওঠা যায় না।', en:'One cannot grow up as a Bengali without knowing the art of Zainul Abedin.', cbn:'উপাচার্য নিয়াজ আহমদ খান, জয়নুল উৎসব ২০২৪', cen:'Vice-Chancellor Niaz Ahmed Khan, Jainul Utsab 2024'},
  {bn:'তিনি যে বীজ বুনেছিলেন, তা আজ বিশাল বটগাছ।', en:'The seeds he sowed have grown into a vast banyan tree.', cbn:'আসাদুজ্জামান নূর, জয়নুল উৎসব ২০১৬ (সারকথা)', cen:'Asaduzzaman Noor, Jainul Utsab 2016'},
  {bn:'এ ধরনের মেলায় এলে বুঝতে পারি আমরা কতটা সমৃদ্ধ।', en:'Coming to a fair like this, I see how rich we are.', cbn:'এক দর্শনার্থী, জয়নুল উৎসব ২০২৩', cen:'A visitor, Jainul Utsab 2023'},
  {bn:'এখন তো কেউ বায়োস্কোপ দেখতে চায় না।', en:'Nobody wants to watch a bioscope any more.', cbn:'জলিল মণ্ডল, বায়োস্কোপওয়ালা, জয়নুল উৎসব ২০২৩', cen:'Jalil Mondol, bioscope man, Jainul Utsab 2023'}
];

const P = (bn, en, abroad) => ({bn, en, abroad: !!abroad});
const years = {
  2009: {aw:[P('সফিউদ্দিন আহমেদ','Safiuddin Ahmed'), P('কে জি সুব্রামানিয়ান','K G Subramanyan',1)], nbn:'প্রথম আয়োজন: দুই দিনের "জয়নুল উৎসব ও মেলা", শুরু ২৮ ডিসেম্বর। উদ্বোধন করেন উপাচার্য আ আ ম স আরেফিন সিদ্দিক।', nen:'The first edition: a two-day festival and fair from 28 December, opened by Vice-Chancellor AAMS Arefin Siddique.'},
  2014: {aw:[], nbn:'জন্মশতবর্ষ, দেশজুড়ে উদ্‌যাপিত।', nen:'Birth centenary, marked across the country.'},
  2016: {aw:[P('হাশেম খান','Hashem Khan'), P('যোগেন চৌধুরী','Jogen Chowdhury',1)], nbn:'শতবর্ষ সেমিনারের ১২টি প্রবন্ধের বই প্রকাশ, জয়নুলের দুটি আবক্ষ মূর্তি উন্মোচন। চারুকলা ভবনের ৬০ বছর।', nen:'A book of 12 centenary essays, two busts of Zainul unveiled, and 60 years of the Charukala building.'},
  2019: {aw:[P('হামিদুজ্জামান খান','Hamiduzzaman Khan'), P('মাহমুদুল হক','Mahmudul Haque'), P('জনক ঝংকার নার্জারী','Janak Jhankar Narzary',1)], nbn:'১০৫তম জন্মবার্ষিকী, প্রতিদিন সেমিনার।', nen:'105th birthday, with a seminar every day.'},
  2020: {aw:[P('আবুল বারক আলভী','Abul Barak Alvi'), P('একজন জাপানি শিল্পী','A Japanese artist',1)], nbn:'করোনার কারণে ভার্চুয়াল উৎসব; সম্মাননা দেওয়া হয় ২০২১ সালে। জাপানি শিল্পীর নামের বানান যাচাই চলছে।', nen:'Held online because of Covid; the awards were handed over in 2021. The Japanese artist’s name is being checked.'},
  2021: {aw:[P('আব্দুস শাকুর শাহ','Abdus Shakoor Shah'), P('আর. শিবকুমার','R. Siva Kumar',1)], nbn:'সংস্কৃতি মন্ত্রণালয়ের সঙ্গে যৌথ আয়োজন।', nen:'Organised with the Ministry of Cultural Affairs.'},
  2023: {aw:[P('কাজী গিয়াস উদ্দীন','Kazi Ghiyasuddin'), P('আবদুস সাত্তার','Abdus Sattar')], nbn:'চারুকলার ৭৫ বছর পূর্তি সেমিনার; বাগমারার জলিল মণ্ডলের বায়োস্কোপ।', nen:'A seminar for 75 years of Charukala, and Jalil Mondol’s bioscope from Bagmara.'},
  2024: {aw:[P('মিজানুর রহিম','Mizanur Rahim'), P('রফিকুল আলম','Rafiqul Alam')], nbn:'১১০তম জন্মবার্ষিকী; পটচিত্র, বায়োস্কোপ, মৃৎশিল্প, বেত আর ধাতবশিল্প।', nen:'110th birthday; scroll paintings, bioscope, pottery, cane and metal work.'},
  2026: {aw:[P('ফরিদা জামান','Farida Zaman'), P('আবুল মনসুর','Abul Monsur')], nbn:'১১২তম জন্মবার্ষিকী; প্রায় ৪০টি কারুশিল্পের স্টল।', nen:'112th birthday, with about 40 craft stalls.'}
};

const crafts = [
  {bn:'শীতলপাটি', en:'Shital pati mats', wbn:'সিলেট ও মৌলভীবাজার', wen:'Sylhet and Moulvibazar', lon:91.77, lat:24.6, dbn:'মুর্তা বেত চিরে বোনা ঠান্ডা মাদুর।', den:'Cool mats woven from split murta cane.'},
  {bn:'শতরঞ্জি', en:'Shatranji rugs', wbn:'রংপুর', wen:'Rangpur', lon:89.25, lat:25.75, dbn:'তাঁতে বোনা নকশাদার সুতি গালিচা।', den:'Patterned cotton rugs from the loom.'},
  {bn:'কাঁসা-পিতলের কাজ', en:'Brass and bell metal', wbn:'ধামরাই, ঢাকা', wen:'Dhamrai, Dhaka', lon:90.21, lat:23.92, dbn:'মোম গলানো ঢালাইয়ে গড়া মূর্তি ও তৈজস।', den:'Figures and pots cast by the lost-wax method.'},
  {bn:'কাঠের পুতুল', en:'Wooden dolls', wbn:'সোনারগাঁ, নারায়ণগঞ্জ', wen:'Sonargaon, Narayanganj', lon:90.61, lat:23.64, dbn:'রঙিন হাতে কাটা পুতুল আর ঘোড়া।', den:'Hand-carved painted dolls and horses.'},
  {bn:'জামদানি', en:'Jamdani', wbn:'রূপগঞ্জ, নারায়ণগঞ্জ', wen:'Rupganj, Narayanganj', lon:90.52, lat:23.79, dbn:'তাঁতে বোনা সূক্ষ্ম নকশার শাড়ি।', den:'Fine figured muslin saris woven on the loom.'},
  {bn:'মাটির টেপা পুতুল', en:'Clay pinch dolls', wbn:'টাঙ্গাইল', wen:'Tangail', lon:89.92, lat:24.25, dbn:'আঙুলে টিপে গড়া মাটির পুতুল।', den:'Clay dolls shaped by pinching.'},
  {bn:'শোলার পুতুল', en:'Shola pith dolls', wbn:'নওগাঁ', wen:'Naogaon', lon:88.93, lat:24.8, dbn:'হালকা শোলা কেটে গড়া পুতুল ও সাজ।', den:'Dolls and decorations cut from light shola pith.'},
  {bn:'নকশিকাঁথা', en:'Nakshi kantha', wbn:'যশোর ও জামালপুর', wen:'Jashore and Jamalpur', lon:89.21, lat:23.17, dbn:'পুরোনো কাপড়ে সুঁইয়ের ফোঁড়ে গল্প।', den:'Stories stitched into layered old cloth.'},
  {bn:'পটচিত্র', en:'Scroll painting', wbn:'মুন্সীগঞ্জ', wen:'Munshiganj', lon:90.53, lat:23.54, dbn:'গাজীর পটের মতো গল্প বলা ছবি।', den:'Painted scrolls that tell a story, like the Gazir pot.'},
  {bn:'শঙ্খশিল্প', en:'Conch shell craft', wbn:'শাঁখারীবাজার, পুরান ঢাকা', wen:'Shankharibazar, Old Dhaka', lon:90.41, lat:23.71, dbn:'শাঁখ কেটে বানানো চুড়ি ও অলংকার।', den:'Bangles and ornaments cut from conch shell.'},
  {bn:'কোমর তাঁত', en:'Backstrap loom', wbn:'পার্বত্য চট্টগ্রাম', wen:'Chittagong Hill Tracts', lon:92.18, lat:22.65, dbn:'কোমরে বাঁধা তাঁতে বোনা কাপড়।', den:'Cloth woven on a loom tied at the waist.'},
  {bn:'বায়োস্কোপ', en:'Bioscope', wbn:'বাগমারা, রাজশাহী', wen:'Bagmara, Rajshahi', lon:88.82, lat:24.57, dbn:'জলিল মণ্ডল তিন যুগের বেশি ধরে বায়োস্কোপ দেখান।', den:'Jalil Mondol has shown his bioscope for over three decades.'}
];
const home = {bn:'চারুকলা, ঢাকা', en:'Charukala, Dhaka', lon:90.395, lat:23.735};

const outline = [[88.45,26.63],[88.9,26.3],[89.4,26.0],[89.85,25.95],[89.88,25.3],[90.6,25.2],[91.5,25.15],[92.05,25.1],[92.45,24.9],[92.25,24.3],[91.9,24.15],[91.6,24.1],[91.35,23.75],[91.2,23.3],[91.35,23.0],[91.6,22.95],[91.85,23.4],[92.25,23.7],[92.6,23.4],[92.68,22.6],[92.6,22.0],[92.4,21.3],[92.3,20.75],[91.98,21.4],[91.85,22.25],[91.55,22.55],[91.1,22.65],[90.85,22.3],[90.6,21.9],[90.2,21.85],[89.6,21.75],[89.1,21.7],[89.0,22.1],[88.95,22.6],[88.8,23.2],[88.6,23.6],[88.75,24.1],[88.15,24.45],[88.05,24.75],[88.4,25.2],[88.75,25.5],[88.15,25.85],[88.25,26.3]];
const river = [[89.7,25.9],[89.75,24.9],[89.75,23.9],[90.25,23.55],[90.6,23.25],[90.65,22.75],[90.75,22.35]];

const steps = [
  {y:1948, bn:'সরকারি আর্ট ইনস্টিটিউট, পুরান ঢাকায়', en:'Government Art Institute, in Old Dhaka', c:'var(--orange)'},
  {y:1956, bn:'শাহবাগে মাজহারুল ইসলামের নকশার ভবন', en:"Shahbag, in Muzharul Islam's building", c:'var(--teal)'},
  {y:1963, bn:'পূর্ব পাকিস্তান চারু ও কারুকলা মহাবিদ্যালয়', en:'East Pakistan College of Arts and Crafts', c:'var(--plum)'},
  {y:1972, bn:'বাংলাদেশ সরকারি চারু ও কারুকলা মহাবিদ্যালয়', en:'Bangladesh Govt College of Arts and Crafts', c:'var(--yellow)'},
  {y:1983, bn:'ঢাকা বিশ্ববিদ্যালয়ের চারুকলা ইনস্টিটিউট', en:'Institute of Fine Arts, University of Dhaka', c:'var(--teal)'},
  {y:2008, bn:'চারুকলা অনুষদ', en:'Faculty of Fine Arts', c:'var(--orange)'},
  {y:2023, bn:'৭৫ বছর পূর্তি', en:'75 years', c:'var(--ink)'}
];
const depts = [
  ['অঙ্কন ও চিত্রায়ণ','Drawing and Painting'], ['গ্রাফিক ডিজাইন','Graphic Design',1], ['প্রাচ্যকলা','Oriental Art'], ['ভাস্কর্য','Sculpture'],
  ['মৃৎশিল্প','Ceramics'], ['কারুশিল্প','Crafts'], ['ছাপচিত্র','Printmaking'], ['শিল্পকলার ইতিহাস','History of Art']
];
const photos = [
  {f:'pots.jpg', w:1200, h:900, bn:'রঙিন মাটির হাঁড়ি আর সরা, স্টলে সাজানো', en:'Painted clay pots laid out at a stall', cbn:'রং করা মাটির হাঁড়ি', cen:'Painted clay pots', wide:1},
  {f:'masks.jpg', w:1000, h:1250, bn:'দেয়ালে কাঠের মুখোশ, পুঁতির মালা আর আলপনা আঁকা পট', en:'Wooden masks, bead necklaces and an alpana panel on a stall wall', cbn:'মুখোশ, মালা আর আলপনা', cen:'Masks, beads and alpana'},
  {f:'animals.jpg', w:1200, h:900, bn:'টেরাকোটা আর কালো মাটির ঘোড়া, হাতি ও অন্য খেলনা পশু', en:'Terracotta and black clay horses, elephants and other toy animals', cbn:'টেরাকোটা ও কালো মাটির পশু', cen:'Terracotta and black clay animals', wide:1},
  {f:'ceramics.jpg', w:900, h:740, bn:'সিরামিকের স্টলে নকশা করা ফুলদানি আর পাত্র', en:'Patterned vases and bowls at the ceramics stall', cbn:'সিরামিকের ফুলদানি', cen:'Ceramic vases'},
  {f:'sculpture.jpg', w:1000, h:1250, bn:'টেরাকোটার বসা নারীমূর্তি', en:'Seated terracotta figure', cbn:'টেরাকোটার মূর্তি', cen:'Terracotta figure'},
  {f:'gate-2026.jpg', w:1200, h:1500, bn:'২০২৬ সালের জয়নুল উৎসবে চারুকলার সাজানো গেট', en:'The decorated Charukala gate, Jainul Utsab 2026', cbn:'চারুকলার গেট', cen:'The Charukala gate'}
];
const motifs = [
  {k:'tree', src:'book', bn:'ফুলগাছ', en:'Flower tree', dbn:'প্রচ্ছদের লম্বা ফুলের গাছ, প্রতিটি ফুল এখন একটি রোসেট। এটিই মঞ্চ আর গেটের খুঁটি।', den:'The tall flowering tree of the cover, each flower now a rosette. It became the poles of the stage and gate.'},
  {k:'bird', src:'book', bn:'পাখি', en:'Bird', dbn:'প্রচ্ছদের ঠোঁটে ফুল নেওয়া পাখি, রেখা ভারী আর রং সমতল করে আঁকা।', den:'The bird with a flower in its beak, redrawn with heavy lines and flat colour.'},
  {k:'fish', src:'book', bn:'মাছ', en:'Fish', dbn:'প্রচ্ছদের মাছ, শরীরে কাঁথার ফোঁড়ের মতো ডোরা।', den:'The fish of the cover, its body striped like kantha stitches.'},
  {k:'sprig', src:'book', bn:'শাখা', en:'Sprig', dbn:'পাতার শাখা, কমলা আর সবুজ পাতায় পালাক্রমে।', den:'A leafy sprig, with leaves in turn orange and teal.'},
  {k:'brow', src:'paint', bn:'ভ্রু', en:'Brow', dbn:'জয়নুলের ছবির মুখের বাঁকা ভ্রু আর নাক, একটি সরল মুখোশে।', den:"The arched brow and nose of a face in Zainul's painting, made into a simple mask."},
  {k:'pair', src:'paint', bn:'জোড়া মূর্তি', en:'Paired figures', dbn:'পাশাপাশি দুটি নারীমূর্তি, পাখির মতো সরল রূপে।', den:'Two women side by side, simplified into bird-like forms.'},
  {k:'folds', src:'paint', bn:'কাপড়ের ভাঁজ', en:'Fabric folds', dbn:'শাড়ির ভাঁজের ত্রিভুজ, যা থেকে এসেছে ত্রিভুজের পাড়।', den:'The triangles of a sari fold, which became the triangle border.'},
  {k:'bangles', src:'paint', bn:'চুড়ি', en:'Bangles', dbn:'হাতের চুড়ি তিনটি বাঁকা রেখায়, যা থেকে এসেছে ঢেউয়ের পাড়।', den:'Bangles on a wrist as three curves, the source of the wave border.'}
];
const srcName = {book:['বইয়ের প্রচ্ছদ থেকে · জসীমউদ্‌দীনের নকশী কাঁথার মাঠ','From a book cover · Jasimuddin\'s Nakshi Kanthar Math'], paint:['জয়নুলের চিত্রকর্ম থেকে','From Zainul\'s paintings']};
const palette = [
  ['বেগুনি-খয়েরি','Plum','#3f0224','0 70 0 90'], ['কমলা','Orange','#f16322','0 76 100 0'], ['সবুজাভ নীল','Teal','#2b938c','80 25 50 0'],
  ['লাল-গোলাপি','Raspberry','#ae2d53','25 95 55 10'], ['হলুদ','Yellow','#f1bd36','5 25 90 0'], ['ঘিয়ে','Cream','#f0ead7','5 5 15 0']
];

/* ---------- static text ---------- */
function applyStatic() {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.bn === undefined) el.dataset.bn = el.textContent;
    el.textContent = lang === 'en' ? el.dataset.en : el.dataset.bn;
  });
  document.querySelectorAll('[data-en-alt]').forEach(el => {
    if (el.dataset.bnAlt === undefined) el.dataset.bnAlt = el.alt;
    el.alt = lang === 'en' ? el.dataset.enAlt : el.dataset.bnAlt;
  });
  $('langBtn').textContent = lang === 'en' ? 'বাংলা' : 'English';
  $('markYear').textContent = N(YEAR);
  $('heroYear').textContent = N(YEAR);
  document.title = lang === 'en' ? 'Jainul Utsab ' + YEAR : 'জয়নুল উৎসব ' + bnNum(YEAR);
}

/* ---------- time ---------- */
const dhakaDate = t => new Date(t + 6 * 3600e3).toISOString().slice(0, 10);
const at = (d, hm) => Date.parse(d + 'T' + hm + ':00+06:00');
function fmtTime(hm) {
  let [h, m] = hm.split(':').map(Number);
  if (lang === 'en') {
    const ap = h >= 12 ? 'pm' : 'am'; const hh = h % 12 || 12;
    return hh + (m ? ':' + String(m).padStart(2, '0') : '') + ' ' + ap;
  }
  const part = h < 12 ? 'সকাল' : h < 15 ? 'দুপুর' : h < 18 ? 'বিকেল' : 'সন্ধ্যা';
  const hh = h % 12 || 12;
  return part + ' ' + bnNum(hh) + (m ? ':' + bnNum(String(m).padStart(2, '0')) : 'টা');
}
function span(ms) {
  const m = Math.max(0, Math.round(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), mm = m % 60;
  if (lang === 'en') return d ? d + ' d ' + h + ' h' : h ? h + ' h ' + mm + ' min' : mm + ' min';
  return d ? bnNum(d) + ' দিন ' + bnNum(h) + ' ঘণ্টা' : h ? bnNum(h) + ' ঘণ্টা ' + bnNum(mm) + ' মিনিট' : bnNum(mm) + ' মিনিট';
}

let dayIdx = 0, userPicked = false;
function todayIdx(now) { return days.findIndex(d => d.d === dhakaDate(now)); }

function renderStatus() {
  const now = Date.now(), el = $('status');
  el.className = 'status';
  let txt;
  if (now < FEST_START) txt = (lang === 'en' ? 'Starts in ' : 'শুরু হতে বাকি ') + span(FEST_START - now);
  else if (now <= FEST_END) {
    const i = todayIdx(now);
    el.classList.add('live');
    txt = lang === 'en' ? 'On now' + (i >= 0 ? ' · day ' + (i + 1) : '') : 'উৎসব চলছে' + (i >= 0 ? ' · আজ দিন ' + bnNum(i + 1) : '');
  } else txt = lang === 'en' ? 'The ' + YEAR + ' festival is over · see you in ' + (YEAR + 1) : bnNum(YEAR) + ' এর উৎসব শেষ · আবার দেখা হবে ' + bnNum(YEAR + 1) + ' এ';
  el.innerHTML = '<i></i><span></span>';
  el.lastChild.textContent = txt;

  let next = null;
  days.forEach(d => d.ev.forEach(e => { const s = at(d.d, e.s); if (s > now && e !== stalls && (!next || s < next.s)) next = {s, e, d}; }));
  $('nextUp').textContent = next
    ? (lang === 'en' ? 'Next: ' + next.e.en + ', in ' + span(next.s - now) : 'পরের আয়োজন: ' + next.e.bn + ', ' + span(next.s - now) + ' পরে')
    : (lang === 'en' ? 'All events of ' + YEAR + ' are done.' : bnNum(YEAR) + ' সালের সব আয়োজন শেষ।');
}

function renderTabs() {
  const ti = todayIdx(Date.now());
  $('dayTabs').innerHTML = days.map((d, i) =>
    `<button type="button" role="tab" aria-selected="${i === dayIdx}" data-i="${i}"><span class="dn">${N(d.n)}</span>${T(d)}${i === ti ? `<span class="today">${lang === 'en' ? 'today' : 'আজ'}</span>` : ''}<small>${lang === 'en' ? 'Day ' + (i + 1) : 'দিন ' + bnNum(i + 1)}</small></button>`).join('');
}
function renderEvents() {
  const now = Date.now(), d = days[dayIdx];
  $('events').innerHTML = d.ev.map(e => {
    const s = at(d.d, e.s), en = at(d.d, e.e);
    const cls = now >= en ? 'done' : now >= s ? 'now' : '';
    const ppl = e.ppl ? `<div class="ppl">${e.ppl.map(p => `<div><em>${lang === 'en' ? p.ren : p.rbn}</em>${T(p)}${(lang === 'en' ? p.ten : p.tbn) ? `<small>${lang === 'en' ? p.ten : p.tbn}</small>` : ''}</div>`).join('')}</div>` : '';
    return `<li class="${cls}"><span class="t">${fmtTime(e.s)}</span><span class="n" data-now="${lang === 'en' ? 'now' : 'এখন চলছে'}">${T(e)}</span><span class="p">${lang === 'en' ? e.pen : e.pbn}</span>${ppl}</li>`;
  }).join('');
}
$('dayTabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  dayIdx = +b.dataset.i; userPicked = true; renderTabs(); renderEvents();
});

/* ---------- rituals, life, quotes ---------- */
function renderRituals() {
  $('rituals').innerHTML = rituals.map(r => `<li style="--c:${r.c}"><b>${T(r)}</b><span>${lang === 'en' ? r.den : r.dbn}</span></li>`).join('');
}
function renderLife() {
  $('lifeTrack').innerHTML = life.map(([y, b, e]) => `<div class="lifecard"><div class="y">${N(y)}</div><div class="rule"></div><p>${lang === 'en' ? e : b}</p></div>`).join('');
}
const track = $('lifeTrack');
const stepBy = dir => { const c = track.querySelector('.lifecard'); track.scrollBy({left: dir * (c ? c.offsetWidth : 300), behavior: 'smooth'}); };
$('lifePrev').addEventListener('click', () => stepBy(-1));
$('lifeNext').addEventListener('click', () => stepBy(1));
track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); stepBy(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); stepBy(-1); } });

let qi = 0, qTimer = null;
function renderQuote() {
  const q = quotes[qi];
  $('quote').innerHTML = `“${T(q)}”<cite>${lang === 'en' ? q.cen : q.cbn}</cite>`;
  $('quoteDots').innerHTML = quotes.map((_, i) => `<button type="button" aria-label="${i + 1}" aria-current="${i === qi}" data-i="${i}"></button>`).join('');
}
$('quoteDots').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; qi = +b.dataset.i; renderQuote(); restartQuotes(); });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function restartQuotes() { clearInterval(qTimer); if (!reduce) qTimer = setInterval(() => { qi = (qi + 1) % quotes.length; renderQuote(); }, 7000); }

/* ---------- years ---------- */
let yearSel = YEAR;
function renderYears() {
  const ys = []; for (let y = 2009; y <= YEAR; y++) ys.push(y);
  $('yearBar').innerHTML = ys.map(y => `<button type="button" role="tab" class="${years[y] && years[y].aw.length ? 'has' : ''}" aria-selected="${y === yearSel}" data-y="${y}">${N(y)}</button>`).join('');
  const d = years[yearSel], n = yearSel - 1914;
  const ann = lang === 'en' ? ord(n) + ' birth anniversary' : ord(n) + ' জন্মবার্ষিকী';
  let body;
  if (d) {
    body = (d.aw.length ? `<p><b>${lang === 'en' ? 'Zainul Award' : 'জয়নুল সম্মাননা'}</b></p><div class="who">${d.aw.map(p => `<span class="${p.abroad ? 'abroad' : 'home'}">${T(p)}</span>`).join('')}</div>` : '') + `<p>${lang === 'en' ? d.nen : d.nbn}</p>`;
  } else {
    body = `<p class="ask">${lang === 'en' ? 'We have not yet gathered this year. If you have photos or a souvenir booklet from it, please get in touch.' : 'এই বছরের তথ্য এখনো জোগাড় হয়নি। আপনার কাছে সে বছরের ছবি বা স্মরণিকা থাকলে জানাবেন।'}</p>`;
  }
  $('yearCard').innerHTML = `<div><div class="big">${N(yearSel)}</div><div class="ann">${ann}</div></div><div>${body}</div>`;
  const bar = $('yearBar'), sel = bar.querySelector('[aria-selected=true]');
  if (sel) bar.scrollLeft = sel.offsetLeft - bar.offsetLeft - bar.clientWidth / 2 + sel.offsetWidth / 2;
}
$('yearBar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; yearSel = +b.dataset.y; renderYears(); });
function renderWall() {
  const list = [];
  Object.keys(years).sort((a, b) => b - a).forEach(y => years[y].aw.forEach(p => list.push([y, p])));
  $('wall').innerHTML = list.map(([y, p]) => `<span class="${p.abroad ? 'abroad' : 'home'}">${T(p)}<small>${N(y)}</small></span>`).join('');
}

/* ---------- crafts map ---------- */
const PX = lon => (lon - 87.9) * 91, PY = lat => (26.75 - lat) * 100;
let craftSel = 0;
function renderMap() {
  const svg = $('map');
  svg.setAttribute('viewBox', '0 0 450 620');
  const pts = outline.map(([x, y]) => PX(x).toFixed(1) + ',' + PY(y).toFixed(1)).join(' ');
  const rv = river.map(([x, y]) => PX(x).toFixed(1) + ',' + PY(y).toFixed(1)).join(' ');
  const pin = (c, i, cls) => {
    const x = PX(c.lon), y = PY(c.lat), left = c.lon > 91.5;
    return `<g class="pin ${cls}" data-i="${i}" tabindex="0" role="button" aria-label="${T(c)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8"/><text x="${(x + (left ? -13 : 13)).toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${left ? 'end' : 'start'}">${T(c)}</text></g>`;
  };
  svg.innerHTML = `<polygon class="land" points="${pts}"/><polyline class="river" points="${rv}"/>` +
    crafts.map((c, i) => pin(c, i, i === craftSel ? 'on' : '')).join('') + pin(home, -1, 'home');
}
function renderCraft() {
  const c = crafts[craftSel];
  $('craftCard').innerHTML = `<b>${T(c)}</b><span class="where">${lang === 'en' ? c.wen : c.wbn}</span><p>${lang === 'en' ? c.den : c.dbn}</p>`;
  $('craftList').innerHTML = crafts.map((k, i) => `<button type="button" aria-pressed="${i === craftSel}" data-i="${i}">${T(k)}</button>`).join('');
  document.querySelectorAll('#map .pin').forEach(g => g.classList.toggle('on', +g.dataset.i === craftSel));
}
function pickCraft(i) { if (i >= 0 && i < crafts.length) { craftSel = i; renderCraft(); } }
$('map').addEventListener('click', e => { const g = e.target.closest('.pin'); if (g) pickCraft(+g.dataset.i); });
$('map').addEventListener('keydown', e => { const g = e.target.closest('.pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pickCraft(+g.dataset.i); } });
$('craftList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickCraft(+b.dataset.i); });

/* ---------- charukala, gallery ---------- */
function renderCharukala() {
  $('steps').innerHTML = steps.map(s => `<li style="--c:${s.c}"><b>${N(s.y)}</b><span>${T(s)}</span></li>`).join('');
  $('depts').innerHTML = depts.map(([b, e, g]) => `<span class="${g ? 'gdx' : ''}">${lang === 'en' ? e : b}</span>`).join('');
}
function renderTiles() {
  $('tiles').innerHTML = photos.map((p, i) => `<button type="button" class="tile${p.wide ? ' wide' : ''}" data-i="${i}"><img src="assets/${p.f}" width="${p.w}" height="${p.h}" loading="lazy" alt="${lang === 'en' ? p.en : p.bn}"><span>${lang === 'en' ? p.cen : p.cbn}</span></button>`).join('');
}
let lbIdx = 0;
const lb = $('lightbox');
function showLb(i) {
  lbIdx = (i + photos.length) % photos.length;
  const p = photos[lbIdx];
  $('lbImg').src = 'assets/' + p.f; $('lbImg').alt = lang === 'en' ? p.en : p.bn;
  $('lbCap').textContent = lang === 'en' ? p.en : p.bn;
  if (!lb.open) lb.showModal ? lb.showModal() : lb.setAttribute('open', '');
}
$('tiles').addEventListener('click', e => { const b = e.target.closest('.tile'); if (b) showLb(+b.dataset.i); });
$('lbClose').addEventListener('click', () => lb.close ? lb.close() : lb.removeAttribute('open'));
$('lbPrev').addEventListener('click', () => showLb(lbIdx - 1));
$('lbNext').addEventListener('click', () => showLb(lbIdx + 1));
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showLb(lbIdx - 1); if (e.key === 'ArrowRight') showLb(lbIdx + 1); });

/* ---------- design story ---------- */
let motifSel = 0;
function renderMotifs() {
  $('motifs').innerHTML = motifs.map((m, i) => `<button type="button" role="tab" aria-selected="${i === motifSel}" data-i="${i}" class="${m.src}"><img src="assets/motifs/${m.k}.png" alt="" loading="lazy"><span>${lang === 'en' ? m.en : m.bn}</span></button>`).join('');
  const m = motifs[motifSel];
  $('motifCard').innerHTML = `<img src="assets/motifs/${m.k}.png" alt="${lang === 'en' ? m.en : m.bn}"><div><small>${srcName[m.src][lang === 'en' ? 1 : 0]}</small><h3>${lang === 'en' ? m.en : m.bn}</h3><p>${lang === 'en' ? m.den : m.dbn}</p></div>`;
}
$('motifs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { motifSel = +b.dataset.i; renderMotifs(); } });
function renderPalette() {
  $('palette').innerHTML = palette.map(([b, e, hex, cmyk]) => `<button type="button" data-hex="${hex}" style="--sw:${hex}"><i></i><b>${lang === 'en' ? e : b}</b><code>${hex}</code><small>CMYK ${lang === 'en' ? cmyk : bnNum(cmyk)}</small></button>`).join('');
}
$('palette').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const done = () => { const c = b.querySelector('code'); c.textContent = lang === 'en' ? 'Copied' : 'কপি হয়েছে'; setTimeout(() => c.textContent = b.dataset.hex, 1400); };
  (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.hex) : Promise.reject()).then(done, done);
});

/* ---------- hero ink trail ---------- */
const ink = $('ink'), ictx = ink.getContext('2d');
let drops = [], raf = 0;
function sizeInk() { const r = ink.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); ink.width = r.width * dpr; ink.height = r.height * dpr; ictx.setTransform(dpr, 0, 0, dpr, 0, 0); }
const ro = new ResizeObserver(sizeInk); ro.observe(ink);
let last = null;
function inkColor() { return getComputedStyle(document.body).color; }
let inkCol = inkColor();
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { inkCol = inkColor(); });
new MutationObserver(() => { inkCol = inkColor(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
ink.parentElement.addEventListener('pointermove', e => {
  if (reduce || e.pointerType === 'touch') return;
  const r = ink.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const sp = last ? Math.hypot(x - last.x, y - last.y) : 0;
  drops.push({x, y, px: last ? last.x : x, py: last ? last.y : y, w: Math.max(1.5, 9 - sp * 0.15), t: performance.now(), red: Math.random() < 0.04});
  last = {x, y};
  if (drops.length > 260) drops.shift();
  if (!raf) raf = requestAnimationFrame(drawInk);
});
ink.parentElement.addEventListener('pointerleave', () => { last = null; });
function drawInk(now) {
  ictx.clearRect(0, 0, ink.width, ink.height);
  drops = drops.filter(d => now - d.t < 1800);
  ictx.lineCap = 'round';
  for (const d of drops) {
    const a = 1 - (now - d.t) / 1800;
    ictx.globalAlpha = a * 0.55;
    ictx.strokeStyle = d.red ? '#ec6a24' : inkCol;
    ictx.lineWidth = d.w;
    ictx.beginPath(); ictx.moveTo(d.px, d.py); ictx.lineTo(d.x, d.y); ictx.stroke();
  }
  ictx.globalAlpha = 1;
  raf = drops.length ? requestAnimationFrame(drawInk) : 0;
}

/* ---------- campus map ---------- */
const places = [
  {k:'gate', x:400, y:466, bn:'প্রধান ফটক', en:'Main gate', dbn:'উৎসবের সাজানো গেট দিয়েই মেলায় ঢোকা। এ বছর গেটের মাথায় জয়নুলের প্রতিকৃতি আর লোগো।', den:"Everyone enters the fair through the decorated gate. This year Zainul's portrait and the logo sit on top.", ph:'gate-2026.jpg'},
  {k:'bust', x:400, y:408, bn:'জয়নুলের আবক্ষ মূর্তি', en:"Zainul's bust", dbn:'উৎসবের দিনগুলোতে মূর্তির পাদদেশ ফুলে ঢেকে যায়।', den:'During the festival the base is covered in flowers.', ph:'bust.jpg'},
  {k:'pond', x:230, y:395, bn:'গোল পুকুর', en:'The round pond', dbn:'মাজহারুল ইসলামের নকশার অংশ এই গোল পুকুর; চারপাশে বসার জায়গা।', den:"The round pond is part of Muzharul Islam's design, with places to sit around it."},
  {k:'bakul', x:320, y:290, bn:'বকুলতলা', en:'Bakultala', dbn:'চারুকলার প্রাণকেন্দ্র। এ বছরের উৎসব-মঞ্চের নকশা বকুলগাছ ঘিরেই।', den:"The heart of Charukala. This year's festival stage is designed around the bakul tree.", ph:'stage-night.jpg'},
  {k:'main', x:570, y:294, bn:'মূল ভবন ও উঠান', en:'Main building and courtyard', dbn:'উঠান ঘিরে জোড়া লাগানো ভবন, স্টুডিও আর ক্লাসঘর। স্থপতি মাজহারুল ইসলাম।', den:'Linked blocks around a courtyard, with studios and classrooms. Architect: Muzharul Islam.'},
  {k:'gallery', x:190, y:223, bn:'জয়নুল গ্যালারি', en:'Zainul Gallery', dbn:'শিক্ষকবৃন্দের শিল্পকর্ম ও গবেষণা পোস্টার প্রদর্শনী এখানে।', den:"The teachers' artwork and research poster exhibition is here.", ph:'exhibition.jpg', m:'জয়নুল গ্যালারি'},
  {k:'aud', x:640, y:115, bn:'ওসমান জামাল মিলনায়তন', en:'Osman Jamal Auditorium', dbn:'স্মারক বক্তৃতা হয় এখানে।', den:'The memorial lecture is held here.', m:'ওসমান জামাল'},
  {k:'lichu', x:185, y:108, bn:'লিচুতলা', en:'Lichutola', dbn:'লিচুগাছের ছায়ায় মেলার উদ্বোধন।', den:'The fair opens in the shade of the lychee trees.', m:'লিচুতলা'},
  {k:'stalls', x:620, y:457, bn:'কারুশিল্পের স্টল', en:'Craft stalls', dbn:'মাটির হাঁড়ি, পুতুল, মুখোশ, সিরামিক আর আরও অনেক কিছু।', den:'Clay pots, toys, masks, ceramics and much more.', ph:'pots.jpg', m:'চারুকলা প্রাঙ্গণ'},
  {k:'mosque', x:760, y:42, bn:'শিল্পাচার্যের সমাধি', en:"The Shilpacharya's grave", dbn:'মানচিত্রের বাইরে, ঢাকা বিশ্ববিদ্যালয় কেন্দ্রীয় মসজিদের পাশে। শেষ দিন সকালে পুষ্পস্তবক।', den:'Off the map, beside the Dhaka University Central Mosque. Wreaths on the last morning.', m:'কেন্দ্রীয় মসজিদ'}
];
let placeSel = 0;
function placeEvents(m) {
  if (!m) return [];
  const out = [];
  days.forEach((d, i) => d.ev.forEach(e => { if ((e.pbn || '').includes(m)) out.push({d, i, e}); }));
  return out;
}
function renderCampus() {
  $('roadLbl').textContent = lang === 'en' ? 'Shahbag to TSC road' : 'শাহবাগ–টিএসসি সড়ক';
  $('mmPins').innerHTML = places.map((p, i) => `<g class="mm-pin${i === placeSel ? ' on' : ''}" data-i="${i}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${T(p)}"><circle class="pulse" r="16"/><circle r="11"/><text y="4" text-anchor="middle">${N(i + 1)}</text></g>`).join('');
  const p = places[placeSel], evs = placeEvents(p.m);
  const evHtml = p.k === 'stalls' ? `<li>${lang === 'en' ? 'Every day, 10 am to 7 pm' : 'প্রতিদিন সকাল ১০টা থেকে সন্ধ্যা ৭টা'}</li>`
    : evs.filter(x => x.e !== stalls).map(x => `<li><b>${lang === 'en' ? x.d.n + ' Dec' : bnNum(x.d.n) + ' ডিসেম্বর'}, ${fmtTime(x.e.s)}</b> ${T(x.e)}</li>`).join('');
  $('mmCard').innerHTML = `${p.ph ? `<img src="assets/${p.ph}" alt="" loading="lazy">` : ''}<div><small>${N(placeSel + 1)}</small><h3>${T(p)}</h3><p>${lang === 'en' ? p.den : p.dbn}</p>${evHtml ? `<ul>${evHtml}</ul>` : ''}</div>`;
  $('mmList').innerHTML = places.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${i === placeSel}">${N(i + 1)}. ${T(p)}</button>`).join('');
}
function pickPlace(i) { placeSel = i; renderCampus(); }
$('mmPins').addEventListener('click', e => { const g = e.target.closest('.mm-pin'); if (g) pickPlace(+g.dataset.i); });
$('mmPins').addEventListener('keydown', e => { const g = e.target.closest('.mm-pin'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pickPlace(+g.dataset.i); } });
$('mmList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickPlace(+b.dataset.i); });

/* ---------- bioscope ---------- */
const calls = [
  ['দেখো দেখো, রং-বেরঙের হাঁড়ি দেখো!', 'Look, look, pots of every colour!'],
  ['এই দেখো মুখোশ, মালা আর আলপনা!', 'Here come masks, beads and alpana!'],
  ['দেখো দেখো, মাটির ঘোড়া, মাটির হাতি!', 'Look, look, clay horses and clay elephants!'],
  ['এই দেখো সিরামিকের ফুলদানি সারি সারি!', 'Here are ceramic vases in rows and rows!'],
  ['দেখো দেখো, টেরাকোটার ধ্যানী মূর্তি!', 'Look, look, a terracotta figure lost in thought!'],
  ['আর এই দেখো, চারুকলার সাজানো গেট!', 'And here, the decorated Charukala gate!']
];
let bioIdx = 0;
function renderBio() {
  $('bioReel').innerHTML = photos.map(p => `<img src="assets/${p.f}" alt="${lang === 'en' ? p.en : p.bn}" loading="lazy">`).join('');
  bioShow();
}
function bioShow() {
  $('bioReel').style.transform = `translateX(${-bioIdx * 100}%)`;
  $('bioCall').textContent = calls[bioIdx][lang === 'en' ? 1 : 0];
  $('bioCount').textContent = N(bioIdx + 1) + ' / ' + N(photos.length);
}
function bioGo(d) { bioIdx = (bioIdx + d + photos.length) % photos.length; bioShow(); }
$('bioPrev').addEventListener('click', () => bioGo(-1));
$('bioNext').addEventListener('click', () => bioGo(1));
(function crank() {
  const c = $('bioCrank'); let ang = 0, acc = 0, last = null, moved = false;
  const centre = () => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); const [x, y] = centre(); last = Math.atan2(e.clientY - y, e.clientX - x); moved = false; });
  c.addEventListener('pointermove', e => {
    if (last === null) return;
    const [x, y] = centre(), a = Math.atan2(e.clientY - y, e.clientX - x);
    let d = a - last; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
    last = a; ang += d; acc += d; if (Math.abs(d) > .02) moved = true;
    c.style.setProperty('--a', ang + 'rad');
    if (acc > Math.PI * 1.4) { acc = 0; bioGo(1); } else if (acc < -Math.PI * 1.4) { acc = 0; bioGo(-1); }
  });
  const end = () => { if (last !== null && !moved) { ang += Math.PI * 2; c.style.setProperty('--a', ang + 'rad'); bioGo(1); } last = null; acc = 0; };
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', () => { last = null; });
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); ang += Math.PI * 2; c.style.setProperty('--a', ang + 'rad'); bioGo(1); } if (e.key === 'ArrowLeft') bioGo(-1); });
})();

/* ---------- colour a motif ---------- */
const PAL = ['#3f0224', '#f16322', '#2b938c', '#ae2d53', '#f1bd36', '#f0ead7', '#ffffff'];
function petals(n, r1, r2, w) { let s = ''; for (let i = 0; i < n; i++) { const a = i * 360 / n; s += `<path class="r" d="M150 ${150 - r1} Q${150 + w} ${150 - (r1 + r2) / 2} 150 ${150 - r2} Q${150 - w} ${150 - (r1 + r2) / 2} 150 ${150 - r1}Z" transform="rotate(${a} 150 150)"/>`; } return s; }
const arts = [
  {bn:'রোসেট', en:'Rosette', svg: () => `<circle class="r" cx="150" cy="150" r="140"/><circle class="r" cx="150" cy="150" r="118"/>${petals(16, 80, 116, 16)}<circle class="r" cx="150" cy="150" r="80"/><circle class="r" cx="150" cy="150" r="58"/><path class="r" d="M150 102 L196 150 L150 198 L104 150Z"/><path class="r" d="M150 126 L174 150 L150 174 L126 150Z"/><circle class="r" cx="150" cy="150" r="9"/>`},
  {bn:'মাছ', en:'Fish', svg: () => `<path class="r" d="M40 150 C80 80 190 70 240 150 C190 230 80 220 40 150Z"/><path class="r" d="M236 150 L290 102 L276 150 L290 198Z"/><path class="r" d="M120 96 C130 70 160 64 180 84 Z"/><path class="r" d="M120 204 C130 230 160 236 180 216 Z"/><path class="r" d="M100 92 C112 130 112 170 100 208 L130 214 C140 172 140 128 130 88Z"/><path class="r" d="M160 86 C172 128 172 172 160 214 L186 206 C196 170 196 130 186 94Z"/><circle class="r" cx="76" cy="140" r="14"/><circle class="r" cx="76" cy="140" r="6"/>`},
  {bn:'পাখি', en:'Bird', svg: () => `<path class="r" d="M70 170 C70 110 130 90 180 120 C220 145 250 150 290 120 C270 190 220 220 160 222 C110 224 70 210 70 170Z"/><path class="r" d="M120 150 C150 120 210 130 230 160 C200 190 150 190 120 150Z"/><circle class="r" cx="80" cy="110" r="36"/><circle class="r" cx="72" cy="104" r="10"/><path class="r" d="M46 112 L18 120 L46 126Z"/><path class="r" d="M140 222 L132 262 M170 220 L176 262" fill="none"/><circle class="r" cx="30" cy="70" r="12"/>`}
];
let artSel = 0, paint = 1, fills = {};
function renderColour() {
  $('clPick').innerHTML = arts.map((a, i) => `<button type="button" role="tab" aria-selected="${i === artSel}" data-i="${i}">${T(a)}</button>`).join('');
  $('clSw').innerHTML = PAL.map((c, i) => `<button type="button" style="--sw:${c}" data-i="${i}" aria-pressed="${i === paint}" aria-label="${c}"></button>`).join('');
  drawArt();
}
function drawArt() {
  const art = $('clArt'); art.innerHTML = arts[artSel].svg();
  const f = fills[artSel] || {};
  art.querySelectorAll('.r').forEach((el, i) => { el.dataset.i = i; el.setAttribute('fill', el.getAttribute('fill') === 'none' ? 'none' : (f[i] || '#ffffff')); el.setAttribute('stroke', '#3d1730'); el.setAttribute('stroke-width', '3'); el.setAttribute('stroke-linejoin', 'round'); el.setAttribute('stroke-linecap', 'round'); });
}
$('clPick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { artSel = +b.dataset.i; renderColour(); } });
$('clSw').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { paint = +b.dataset.i; renderColour(); } });
$('clArt').addEventListener('click', e => {
  const el = e.target.closest('.r'); if (!el || el.getAttribute('fill') === 'none') return;
  (fills[artSel] = fills[artSel] || {})[el.dataset.i] = PAL[paint]; el.setAttribute('fill', PAL[paint]);
});
$('clReset').addEventListener('click', () => { fills[artSel] = {}; drawArt(); });
$('clRandom').addEventListener('click', () => {
  const f = fills[artSel] = {}, n = $('clArt').querySelectorAll('.r').length;
  for (let i = 0; i < n; i++) f[i] = PAL[(i * 3 + artSel + Math.floor(Math.random() * 2)) % 6];
  drawArt();
});
$('clSave').addEventListener('click', () => {
  const svg = new XMLSerializer().serializeToString($('clArt')).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" ');
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = c.height = 1000; const x = c.getContext('2d');
    x.fillStyle = '#faf5ea'; x.fillRect(0, 0, 1000, 1000); x.drawImage(img, 50, 50, 900, 900);
    const a = document.createElement('a'); a.download = 'joynul-utshab-motif.png'; a.href = c.toDataURL('image/png'); a.click();
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
});

/* ---------- quiz ---------- */
const quiz = [
  {q:['জয়নুল আবেদিনের জন্মদিন কবে?', "When is Zainul Abedin's birthday?"], o:[['২৯ ডিসেম্বর','29 December'],['২১ ফেব্রুয়ারি','21 February'],['১৪ এপ্রিল','14 April'],['২৮ মে','28 May']], a:0, x:['এই দিন ঘিরেই প্রতি বছর জয়নুল উৎসব হয়।','The festival is held around this day every year.']},
  {q:['কোন উপাধিতে তিনি পরিচিত?', 'By what title is he known?'], o:[['শিল্পাচার্য','Shilpacharya'],['পটুয়া','Patua'],['কবিগুরু','Kobiguru'],['জাতীয় কবি','National Poet']], a:0, x:['শিল্পাচার্য মানে শিল্পের গুরু। পটুয়া উপাধি কামরুল হাসানের।','Shilpacharya means master of art. Patua was Quamrul Hassan.']},
  {q:['কোন বছরের দুর্ভিক্ষের স্কেচ তাঁকে খ্যাতি এনে দেয়?', 'Sketches of which year\'s famine made him famous?'], o:[['১৯৪৩','1943'],['১৯৪৭','1947'],['১৯৭৪','1974'],['১৯৫২','1952']], a:0, x:['সস্তা প্যাকিং কাগজে চীনা কালি আর তুলিতে আঁকা।','Drawn in Chinese ink and brush on cheap packing paper.']},
  {q:['আজকের চারুকলার যাত্রা শুরু কোন সালে?', 'In which year did today\'s Charukala begin?'], o:[['১৯৪৮','1948'],['১৯৫৬','1956'],['১৯৭১','1971'],['১৯৮৩','1983']], a:0, x:['পুরান ঢাকায় সরকারি আর্ট ইনস্টিটিউট হিসেবে, জয়নুলের হাতে।','As the Government Art Institute in Old Dhaka, under Zainul.']},
  {q:['১৯৬৯ সালে আঁকা প্রায় ৬৫ ফুটের স্ক্রলের নাম কী?', 'What is the roughly 65-foot scroll he painted in 1969?'], o:[['নবান্ন','Nabanna'],['মনপুরা','Monpura'],['সংগ্রাম','The Struggle'],['পাইন্যার মা',"Painna's Mother"]], a:0, x:['মনপুরা ১৯৭০-এর ঘূর্ণিঝড় নিয়ে, প্রায় ৩০ ফুট।','Monpura is about the 1970 cyclone, about 30 feet.']},
  {q:['সোনারগাঁয়ে তিনি কী গড়ে তোলেন?', 'What did he set up at Sonargaon?'], o:[['লোকশিল্প জাদুঘর','A folk art museum'],['আর্ট কলেজ','An art college'],['ছাপাখানা','A printing press'],['চিড়িয়াখানা','A zoo']], a:0, x:['১৯৭৫ সালে; লোকশিল্পকে তিনি আমাদের শিল্পের শিকড় মনে করতেন।','In 1975; he saw folk art as the root of our art.']},
  {q:['চারুকলার মূল ভবনের স্থপতি কে?', 'Who was the architect of the Charukala main building?'], o:[['মাজহারুল ইসলাম','Muzharul Islam'],['লুই কান','Louis Kahn'],['ফজলুর রহমান খান','Fazlur Rahman Khan'],['হামিদুর রহমান','Hamidur Rahman']], a:0, x:['উঠান, বারান্দা আর গোল পুকুরের এই ভবন শেষ হয় পঞ্চাশের দশকে।','The building with courtyards, verandahs and a round pond was finished in the 1950s.']},
  {q:['প্রথম জয়নুল উৎসব হয় কোন সালে?', 'When was the first Jainul Utsab?'], o:[['২০০৯','2009'],['১৯৯৮','1998'],['২০১৪','2014'],['২০২০','2020']], a:0, x:['সেই থেকে প্রায় প্রতি বছর, এবার ১১২তম জন্মবার্ষিকী।','Almost every year since; this year is the 112th birthday.']}
];
let qOrder = [], qzI = 0, qScore = 0, qPicked = null, qOpts = [];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function quizStart() { qOrder = shuffle(quiz.map((_, i) => i)); qzI = 0; qScore = 0; quizNext(); }
function quizNext() { qPicked = null; if (qzI < qOrder.length) qOpts = shuffle([0, 1, 2, 3]); renderQuiz(); }
function renderQuiz() {
  const L = lang === 'en' ? 1 : 0, el = $('quiz');
  if (qzI >= qOrder.length) {
    const n = qOrder.length, t = qScore === n ? ['শিল্পাচার্যের যোগ্য শিষ্য!', "A worthy pupil of the Shilpacharya!"] : qScore >= n / 2 ? ['চারুকলার আঙিনা আপনার চেনা।', 'You know the Charukala grounds well.'] : ['মেলায় একবার ঘুরে আসুন, আবার খেলুন।', 'Take a walk round the fair and play again.'];
    el.innerHTML = `<h3>${lang === 'en' ? 'Zainul quiz' : 'জয়নুল কুইজ'}</h3><p class="qz-score">${N(qScore)} / ${N(n)}</p><p>${t[L]}</p><button type="button" class="btn" id="qzAgain">${lang === 'en' ? 'Play again' : 'আবার খেলুন'}</button>`;
    $('qzAgain').onclick = quizStart; return;
  }
  const q = quiz[qOrder[qzI]];
  el.innerHTML = `<h3>${lang === 'en' ? 'Zainul quiz' : 'জয়নুল কুইজ'}</h3><div class="qz-bar"><i style="width:${qzI / qOrder.length * 100}%"></i></div><p class="qz-n">${lang === 'en' ? 'Question ' + (qzI + 1) + ' of ' + qOrder.length : 'প্রশ্ন ' + bnNum(qzI + 1) + ' / ' + bnNum(qOrder.length)}</p><p class="qz-q">${q.q[L]}</p><div class="qz-o">${qOpts.map(k => `<button type="button" data-k="${k}" class="${qPicked === null ? '' : k === q.a ? 'ok' : k === qPicked ? 'no' : ''}" ${qPicked === null ? '' : 'disabled'}>${q.o[k][L]}</button>`).join('')}</div>${qPicked === null ? '' : `<p class="qz-x">${qPicked === q.a ? (lang === 'en' ? 'Right! ' : 'ঠিক! ') : (lang === 'en' ? 'Not quite. ' : 'হলো না। ')}${q.x[L]}</p><button type="button" class="btn" id="qzNext">${qzI + 1 < qOrder.length ? (lang === 'en' ? 'Next' : 'পরের প্রশ্ন') : (lang === 'en' ? 'See score' : 'ফল দেখুন')}</button>`}`;
  el.querySelectorAll('.qz-o button').forEach(b => b.onclick = () => { qPicked = +b.dataset.k; if (qPicked === q.a) qScore++; renderQuiz(); });
  if ($('qzNext')) $('qzNext').onclick = () => { qzI++; quizNext(); };
}
quizStart();

/* ---------- bakultala footer ---------- */
(function bakul() {
  const box = $('bakul'), cv = $('petals'), cx = cv.getContext('2d');
  // flowers on the canopy
  const g = $('bkDots'); let dots = '';
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
    const x = 600 + Math.cos(a) * r * 290, y = 120 + Math.sin(a) * r * 95;
    dots += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="4.2" fill="#faf5ea"/><circle r="1.6" fill="#f2c230"/></g>`;
  }
  g.innerHTML = dots;
  let W = 0, H = 0, fl = [], running = false, visible = false;
  function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  new ResizeObserver(size).observe(cv);
  function treeBox() { const s = Math.min(W / 1200, H / 360); const w = 1200 * s; return {x0: (W - w) / 2 + 310 * s, x1: (W - w) / 2 + 890 * s, y0: H - 360 * s + 30 * s, y1: H - 360 * s + 210 * s, floor: H - 22 * s}; }
  function add(x, y) {
    const t = treeBox();
    if (x === undefined) { x = t.x0 + Math.random() * (t.x1 - t.x0); y = t.y0 + Math.random() * (t.y1 - t.y0); }
    fl.push({x, y, vx: (Math.random() - .5) * .4, vy: .25 + Math.random() * .5, r: 3 + Math.random() * 2.5, rot: Math.random() * 6, vr: (Math.random() - .5) * .08, ph: Math.random() * 6, floor: t.floor - Math.random() * 14, rest: 0});
    if (fl.length > 220) fl.shift();
    if (!running) { running = true; requestAnimationFrame(step); }
  }
  function flower(f) {
    cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot);
    cx.fillStyle = '#faf5ea'; cx.strokeStyle = 'rgba(61,23,48,.35)'; cx.lineWidth = .6;
    for (let k = 0; k < 8; k++) { cx.rotate(Math.PI / 4); cx.beginPath(); cx.ellipse(f.r * .9, 0, f.r * .75, f.r * .28, 0, 0, 7); cx.fill(); cx.stroke(); }
    cx.fillStyle = '#e0a020'; cx.beginPath(); cx.arc(0, 0, f.r * .38, 0, 7); cx.fill();
    cx.restore();
  }
  let lastAuto = 0;
  function step(now) {
    cx.clearRect(0, 0, W, H);
    if (visible && !reduce && now - lastAuto > 650) { lastAuto = now; add(); }
    for (const f of fl) {
      if (f.y < f.floor) { f.ph += .03; f.x += f.vx + Math.sin(f.ph) * .45; f.y += f.vy; f.rot += f.vr; }
      else f.rest++;
      flower(f);
    }
    fl = fl.filter(f => f.rest < 600);
    running = fl.length > 0 || visible;
    if (running) requestAnimationFrame(step);
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting && !reduce; if (visible && !running) { running = true; requestAnimationFrame(step); } }).observe(box);
  box.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, n = reduce ? 8 : 24;
    for (let i = 0; i < n; i++) add(x + (Math.random() - .5) * 140, Math.max(0, y - 60 + (Math.random() - .5) * 80));
    box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
    chime();
  });

  /* ambient sound, made in the browser (wind in leaves + birds), off by default */
  let ac = null, master = null, birdT = 0, on = false;
  function start() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    if (!ac) {
      ac = new AC(); master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination);
      const len = ac.sampleRate * 4, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); let l = 0;
      for (let i = 0; i < len; i++) { l = (l + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = l * 3.2; }
      const src = ac.createBufferSource(); src.buffer = buf; src.loop = true;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = .6;
      const wg = ac.createGain(); wg.gain.value = .35;
      const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .09; lg.gain.value = .22; lfo.connect(lg); lg.connect(wg.gain); lfo.start();
      src.connect(bp); bp.connect(wg); wg.connect(master); src.start();
    }
    ac.resume(); master.gain.setTargetAtTime(.5, ac.currentTime, .6);
    const bird = () => { if (!on) return; chirp(); birdT = setTimeout(bird, 1500 + Math.random() * 4500); };
    birdT = setTimeout(bird, 800);
    return true;
  }
  function chirp() {
    const t = ac.currentTime, n = 2 + Math.floor(Math.random() * 4), base = 2300 + Math.random() * 1500;
    for (let i = 0; i < n; i++) {
      const o = ac.createOscillator(), gg = ac.createGain(), s = t + i * (.09 + Math.random() * .05);
      o.type = 'sine'; o.frequency.setValueAtTime(base, s); o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * .4), s + .06);
      gg.gain.setValueAtTime(0, s); gg.gain.linearRampToValueAtTime(.05, s + .01); gg.gain.exponentialRampToValueAtTime(.0008, s + .08);
      o.connect(gg); gg.connect(master); o.start(s); o.stop(s + .1);
    }
  }
  function chime() {
    if (!on || !ac) return;
    const t = ac.currentTime;
    [1318, 1760, 2093].forEach((f, i) => { const o = ac.createOscillator(), gg = ac.createGain(), s = t + i * .07; o.frequency.value = f; gg.gain.setValueAtTime(0, s); gg.gain.linearRampToValueAtTime(.04, s + .01); gg.gain.exponentialRampToValueAtTime(.0005, s + .9); o.connect(gg); gg.connect(master); o.start(s); o.stop(s + 1); });
  }
  function stop() { clearTimeout(birdT); if (ac) master.gain.setTargetAtTime(0, ac.currentTime, .3); }
  const btn = $('bkSound');
  function label() {
    btn.dataset.bn = on ? 'শব্দ: চালু' : 'শব্দ: বন্ধ'; btn.dataset.en = on ? 'Sound: on' : 'Sound: off';
    btn.textContent = lang === 'en' ? btn.dataset.en : btn.dataset.bn; btn.setAttribute('aria-pressed', on);
  }
  btn.addEventListener('click', () => { on = !on; if (on) { if (!start()) on = false; } else stop(); label(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && on) { on = false; stop(); label(); } });
})();

/* ---------- sketch pad ---------- */
const pad = $('pad'), pctx = pad.getContext('2d');
let strokes = [], cur = null, red = false;
function sizePad() {
  const r = pad.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  pad.width = r.width * dpr; pad.height = r.height * dpr; pctx.setTransform(dpr, 0, 0, dpr, 0, 0); redrawPad();
}
const padRo = new ResizeObserver(sizePad); padRo.observe(pad);
function seg(a, b, col) {
  pctx.strokeStyle = col; pctx.lineCap = 'round'; pctx.lineJoin = 'round';
  pctx.lineWidth = b.w; pctx.beginPath(); pctx.moveTo(a.x, a.y); pctx.lineTo(b.x, b.y); pctx.stroke();
}
function redrawPad() {
  pctx.fillStyle = '#fbf6ea'; pctx.fillRect(0, 0, pad.width, pad.height);
  for (const s of strokes) for (let i = 1; i < s.p.length; i++) seg(s.p[i - 1], s.p[i], s.c);
}
pad.addEventListener('pointerdown', e => {
  pad.setPointerCapture && pad.setPointerCapture(e.pointerId);
  const r = pad.getBoundingClientRect();
  cur = {c: red ? '#ec6a24' : '#3d1730', p: [{x: e.clientX - r.left, y: e.clientY - r.top, w: 6, t: e.timeStamp}]};
  strokes.push(cur);
});
pad.addEventListener('pointermove', e => {
  if (!cur) return;
  const r = pad.getBoundingClientRect(), p = cur.p[cur.p.length - 1];
  const x = e.clientX - r.left, y = e.clientY - r.top, dist = Math.hypot(x - p.x, y - p.y);
  if (dist < 1.5) return;
  const v = dist / Math.max(1, e.timeStamp - p.t);
  const pr = e.pressure && e.pointerType === 'pen' ? e.pressure : 0.5;
  const w = Math.max(1.2, Math.min(16, (14 - v * 7) * (0.5 + pr)));
  const n = {x, y, w: p.w * 0.6 + w * 0.4, t: e.timeStamp};
  cur.p.push(n); seg(p, n, cur.c);
});
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => pad.addEventListener(ev, () => { cur = null; }));
$('padClear').addEventListener('click', () => { strokes = []; redrawPad(); $('padMsg').textContent = ''; });
$('padRed').addEventListener('click', () => {
  red = !red;
  $('padRed').style.background = red ? '#ec6a24' : '';
  $('padRed').style.color = red ? '#fff' : '';
});
$('padSave').addEventListener('click', () => {
  try {
    const a = document.createElement('a');
    a.href = pad.toDataURL('image/png'); a.download = 'jainul-utsab-sketch.png';
    document.body.appendChild(a); a.click(); a.remove();
    $('padMsg').textContent = lang === 'en' ? 'If nothing downloaded, take a screenshot instead.' : 'ডাউনলোড না হলে স্ক্রিনশট নিয়ে রাখুন।';
  } catch (err) {
    $('padMsg').textContent = lang === 'en' ? 'Saving is not available here; take a screenshot.' : 'এখানে সংরক্ষণ হচ্ছে না, স্ক্রিনশট নিন।';
  }
});

/* ---------- language ---------- */
function renderAll() {
  applyStatic(); renderStatus(); renderTabs(); renderEvents(); renderRituals(); renderLife(); renderQuote();
  renderYears(); renderWall(); renderMap(); renderCraft(); renderCharukala(); renderTiles(); renderMotifs(); renderPalette(); renderCampus(); renderBio(); renderColour(); renderQuiz();
}
$('langBtn').addEventListener('click', () => {
  lang = lang === 'en' ? 'bn' : 'en';
  try { localStorage.setItem('zu-lang', lang); } catch (e) {}
  renderAll();
});

/* ---------- boot ---------- */
{
  const now = Date.now(), ti = todayIdx(now);
  dayIdx = ti >= 0 ? ti : now > FEST_END ? days.length - 1 : 0;
}
renderAll();
restartQuotes();
setInterval(() => {
  renderStatus();
  const ti = todayIdx(Date.now());
  if (!userPicked && ti >= 0 && ti !== dayIdx) { dayIdx = ti; renderTabs(); }
  renderEvents();
}, 30000);
}
