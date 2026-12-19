// Yuqori skroll progress chizig'i va navbar soya/aktiv bo'lim effekti
const scrollProgress = document.getElementById('scrollProgress');
const navbarEl = document.getElementById('navbar');
const navItems = document.querySelectorAll('#navLinks a[href^="#"]');
const trackedSections = Array.from(navItems)
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

window.addEventListener('scroll', () => {
  if (scrollProgress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrolled}%`;
  }

  if (navbarEl) {
    navbarEl.classList.toggle('scrolled', window.scrollY > 16);
  }

  const scrollPos = window.scrollY + 140;
  let activeId = '';
  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollPos) {
      activeId = `#${sec.id}`;
    }
  });
  navItems.forEach((link) => {
    if (!link.classList.contains('nav-cta')) {
      link.classList.toggle('active', link.getAttribute('href') === activeId);
    }
  });
});

// Skroll paytida elementlarni ravon ko'rsatish
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Kartochkalarda kursor yorug'ligi effekti (spotlight)
document.addEventListener('mousemove', (e) => {
  const card = e.target.closest('.card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  card.style.setProperty('--my', `${e.clientY - rect.top}px`);
});

// Minimalist ko'k SVG stikerlar
const svgIcons = {
  droplet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
  waves: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>',
  sprout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-9"/><path d="M15.14 8.86a4 4 0 0 1 5.66 0l-5.66 5.66a4 4 0 0 1 0-5.66z"/><path d="M8.86 8.86a4 4 0 0 0-5.66 0l5.66 5.66a4 4 0 0 0 0-5.66z"/></svg>',
  leaf: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
  feather: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/><line x1="16" y1="8" x2="2" y2="22"/><line x1="17.5" y1="15" x2="9" y2="15"/></svg>',
  book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'
};

// Hero interaktiv orbital ekotizim modeli
const orbitData = {
  suv: {
    title: 'Suv madaniyati va tejamkorlik',
    text: 'Miroblik an\'anasi, ariq-buloqlarni pok saqlash va suvni uvol qilmaslik orqali o\'quvchilarda gidroekologik mas\'uliyatni tarbiyalash.'
  },
  tuproq: {
    title: 'Tuproq va dehqonchilik etikasi',
    text: 'Yerni "ona tuproq" sifatida e\'zozlash, almashlab ekish va tuproq unumdorligini asrashga asoslangan xalq tajribasi.'
  },
  bio: {
    title: 'O\'simlik va hayvonot olamiga mehr',
    text: '"Birni kessang, o\'nni ek", qushlar va jonivorlarga ozor bermaslik tamoyillari orqali bioetika va amaliy ekologik faollikni rivojlantirish.'
  },
  havo: {
    title: 'Toza havo va yashil muhit',
    text: 'Ibn Sino ta\'limotidagi toza havo va bog\'-rog\'larning salomatlikdagi o\'rnini zamonaviy ekologik ta\'lim bilan bog\'lash.'
  }
};

const orbitNodes = document.querySelectorAll('.orbit-node');
const orbitInfo = document.getElementById('orbitInfo');

function renderOrbit(key) {
  if (!orbitInfo || !orbitData[key]) return;
  const item = orbitData[key];
  orbitInfo.innerHTML = `
    <div class="fade-in">
      <h4>${item.title}</h4>
      <p>${item.text}</p>
    </div>
  `;
}

if (orbitNodes.length) {
  orbitNodes.forEach((node) => {
    node.addEventListener('click', () => {
      orbitNodes.forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      renderOrbit(node.dataset.orbit);
    });
  });
  renderOrbit('suv');
}

// Hikmatlar almashtirgichi
const wisdomList = [
  {
    quote: '«Tabiatni sevish va uni asrash — bu nafaqat ekologik talab, balki xalqimizning ma\'naviy madaniyati va milliy o\'zligining ajralmas qismidir.»',
    cite: '— Etnoekologik pedagogika konsepsiyasidan'
  },
  {
    quote: '«Birni kessang, o\'nni ek; yer bilan do\'st bo\'lsang, el bilan boy bo\'lasan.»',
    cite: '— O\'zbek xalq maqoli'
  },
  {
    quote: '«Suv — hayot manbai. Kimki oqar suvni iflos qilsa, o\'z kelajagini bulg\'agan bo\'ladi.»',
    cite: '— "Avesto" ekologik o\'gitlaridan'
  },
  {
    quote: '«Agar chang va tutun bo\'lmasa edi, inson ming yil umr ko\'rgan bo\'lur edi.»',
    cite: '— Abu Ali ibn Sino'
  }
];

let wisdomIndex = 0;
const nextWisdomBtn = document.getElementById('nextWisdomBtn');
const wisdomQuote = document.getElementById('wisdomQuote');
const wisdomCite = document.getElementById('wisdomCite');

if (nextWisdomBtn && wisdomQuote && wisdomCite) {
  nextWisdomBtn.addEventListener('click', () => {
    wisdomIndex = (wisdomIndex + 1) % wisdomList.length;
    wisdomQuote.textContent = wisdomList[wisdomIndex].quote;
    wisdomCite.textContent = wisdomList[wisdomIndex].cite;
  });
}

// Mobil menyu
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// 1. Etnoekologik an'analar ma'lumotlari
const traditionsData = [
  {
    category: 'suv',
    categoryLabel: 'Suv madaniyati',
    icon: svgIcons.droplet,
    title: 'Miroblik va ariq tozalash an\'anasi',
    desc: 'Xalqimizda suv taqsimotini adolatli boshqarish ("miroblik") hamda bahorgi ariq-zovurlarni jamoaviy tozalash muqaddas burch hisoblangan.',
    edu: 'Pedagogik ahamiyati: Suv resurslarini tejash va gidroekologik mas\'uliyatni shakllantirish.'
  },
  {
    category: 'suv',
    categoryLabel: 'Suv madaniyati',
    icon: svgIcons.waves,
    title: '"Suvga tupurma" va chashma e\'zozi',
    desc: 'Oqar suv va buloqlarni pok saqlash xalq axloqining asosiy qoidalaridan biri bo\'lib, sanitariya-ekologik madaniyatni ifodalaydi.',
    edu: 'Pedagogik ahamiyati: Boshlang\'ich sinflarda gigiyena va tabiatni ifloslantirmaslik odatini singdirish.'
  },
  {
    category: 'tuproq',
    categoryLabel: 'Tuproq va bog\'dorchilik',
    icon: svgIcons.sprout,
    title: 'Ko\'chat ekish va "Hashar" marosimi',
    desc: 'Yangi oila qurilganda, farzand tug\'ilganda yoki Navro\'z arafasida daraxt ekish va mahalla bo\'lib obodonlashtirish an\'anasi.',
    edu: 'Pedagogik ahamiyati: Jamoaviy ekologik faoliyat va amaliy mehnat tarbiyasi.'
  },
  {
    category: 'tuproq',
    categoryLabel: 'Tuproq va bog\'dorchilik',
    icon: svgIcons.leaf,
    title: 'Almashlab ekish va yerning dam olishi',
    desc: 'Dehqonchilikda yerni haddan tashqari charchatmaslik, tabiiy o\'g\'itlardan foydalanish va tuproq unumdorligini asrash tajribasi.',
    edu: 'Pedagogik ahamiyati: Barqaror qishloq xo\'jaligi va tuproq ekologiyasi bo\'yicha ko\'nikmalar.'
  },
  {
    category: 'tabiat',
    categoryLabel: 'Hayvonot va o\'simliklar',
    icon: svgIcons.feather,
    title: 'Qushlar va jonivorlarga rahm-shafqat',
    desc: 'Bahorda qush uyalarini buzmaslik, qishda ularga don sepish, laylak va qaldirg\'ochlarni xonadon barakasi deb bilish.',
    edu: 'Pedagogik ahamiyati: Bioetika, empatiya va biologik xilma-xillikni asrash tarbiyasi.'
  },
  {
    category: 'hikmat',
    categoryLabel: 'Xalq hikmatlari',
    icon: svgIcons.book,
    title: '"Birni kessang, o\'nni ek" tamoyili',
    desc: 'Xalq maqollari va rivoyatlarida o\'rmonlarni tiklash, tabiatdan olgan ne\'mat o\'rnini o\'n barobar to\'ldirish g\'oyasi mujassam.',
    edu: 'Pedagogik ahamiyati: Adabiyot va tarbiya darslarida ekologik tafakkurni rivojlantirish.'
  }
];

const traditionsGrid = document.getElementById('traditionsGrid');
const filterBtns = document.querySelectorAll('#traditionFilters .filter-btn');

function renderTraditions(filter = 'all') {
  const items = filter === 'all'
    ? traditionsData
    : traditionsData.filter((item) => item.category === filter);

  traditionsGrid.innerHTML = items.map((item) => `
    <article class="card tradition-card fade-in">
      <div>
        <div class="tradition-meta">
          <span class="badge ${item.category === 'hikmat' || item.category === 'tuproq' ? 'sky' : ''}">${item.categoryLabel}</span>
          <span class="sticker-pill">${item.icon}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <div class="tradition-edu">${item.edu}</div>
    </article>
  `).join('');
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderTraditions(btn.dataset.filter);
  });
});

renderTraditions();

// 2. Pedagogik model bloklari
const modelBlocks = {
  mazmun: {
    title: '1-blok: Maqsad va mazmun bloki',
    desc: 'Davlat ta\'lim standartlari va o\'quv dasturlariga etnoekologik bilimlarni tizimli kiritish orqali o\'quvchilarda milliy va global ekologik dunyoqarashni uyg\'unlashtirish.',
    points: [
      { title: 'Fanlararo integratsiya', text: 'Biologiya, geografiya, tarix va tarbiya fanlarida etnoekologik mavzularni bog\'lash.' },
      { title: 'Hududiy komponent', text: 'O\'quvchilarga o\'z viloyati ekotizimi, mahalliy o\'simliklari va suv manbalari haqida bilim berish.' },
      { title: 'Qadriyatli yo\'nalish', text: 'Ekologik bilimlarni faqat fakt sifatida emas, balki ma\'naviy-axloqiy burch sifatida o\'qitish.' },
      { title: 'Me\'yoriy asos', text: 'Uzluksiz ekologik ta\'lim konsepsiyasini milliy qadriyatlar bilan boyitish.' }
    ]
  },
  metodika: {
    title: '2-blok: Metodik-texnologik blok',
    desc: 'Zamonaviy interfaol ta\'lim metodlarini xalq pedagogikasi usullari bilan birlashtirib, o\'quv jarayonini jonlantirish va amaliyotga yo\'naltirish.',
    points: [
      { title: 'Loyiha va tadqiqot metodi', text: 'O\'quvchilarning mahalliy ekologik muammolar va xalq tajribasi bo\'yicha kichik tadqiqotlari.' },
      { title: 'Ekologik ekskursiyalar', text: 'Tabiat qo\'yniga, bog\'larga va tarixiy suv inshootlariga o\'quv sayohatlari tashkil etish.' },
      { title: 'Keys-stadi va debatlar', text: '"Suv tejamkorligi", "Chiqindisiz hayot" mavzularida muammoli vaziyatlarni tahlil qilish.' },
      { title: 'Raqamli vizualizatsiya', text: 'Etnoekologik xaritalar, video-lavhalar va interaktiv testlardan foydalanish.' }
    ]
  },
  amaliyot: {
    title: '3-blok: Tarbiyaviy-amaliy blok',
    desc: 'Nazariy bilimni kundalik xulq-atvorga aylantirish uchun maktab, oila va mahalla muhitida doimiy amaliy ekologik harakatlarni yo\'lga qo\'yish.',
    points: [
      { title: '"Yashil maktab" va bog\'lar', text: 'Har bir sinfning o\'z daraxt maydoni va dorivor o\'simliklar burchagini parvarish qilishi.' },
      { title: 'Oila va mahalla hamkorligi', text: 'Ota-onalar va nuroniylar ishtirokida "Ustoz-shogird" ekologik uchrashuvlari.' },
      { title: 'Mavsumiy eko-aksiyalar', text: 'Navro\'z hasharlari, qushlarga in yasash va plastik chiqindilarni saralash oyliklari.' },
      { title: 'Tejamkorlik madaniyati', text: 'Maktabda suv va elektr energiyasidan oqilona foydalanish monitoringini o\'quvchilar bilan yuritish.' }
    ]
  },
  baholash: {
    title: '4-blok: Natijadorlik va baholash bloki',
    desc: 'O\'quvchilarda shakllangan ekologik madaniyat darajasini faqat nazariy test bilan emas, balki amaliy xulq-atvor mezonlari asosida baholash.',
    points: [
      { title: 'Kognitiv mezon', text: 'Etnoekologik tushunchalar, tarixiy manbalar va zamonaviy ekologiya qonuniyatlarini bilish.' },
      { title: 'Aksiologik mezon', text: 'Tabiatga nisbatan mehr-muhabbat, isrofgarchilikka murosasizlik va qadriyatli munosabat.' },
      { title: 'Faoliyatli mezon', text: 'Ekologik aksiyalar, ko\'kalamzorlashtirish va tabiatni muhofaza qilishdagi shaxsiy ishtirok.' },
      { title: 'Refleksiv tahlil', text: 'O\'quvchining o\'z ekologik izi va kundalik odatlarini mustaqil tahlil qila olishi.' }
    ]
  }
};

const modelTabs = document.querySelectorAll('#modelTabs .model-tab');
const modelPanel = document.getElementById('modelPanel');

function renderModelBlock(key) {
  const block = modelBlocks[key];
  modelPanel.innerHTML = `
    <div class="fade-in">
      <h3>${block.title}</h3>
      <p class="model-panel-desc">${block.desc}</p>
      <div class="model-points">
        ${block.points.map((p) => `
          <div class="model-point">
            <h4>${p.title}</h4>
            <p>${p.text}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

modelTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    modelTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderModelBlock(tab.dataset.block);
  });
});

renderModelBlock('mazmun');

// Taqqoslash rejimi
const compareData = {
  improved: [
    { label: 'Ta\'lim mazmuni', text: 'Ilmiy ekologiya milliy etnoekologik meros, xalq hikmatlari va hududiy tajriba bilan boyitilgan.' },
    { label: 'O\'qitish usuli', text: 'Amaliy loyihalar, tabiat qo\'ynida darslar, oila-mahalla hamkorligi va interfaol tahlil.' },
    { label: 'Kutilayotgan natija', text: 'Bilim bilan birga mustahkam axloqiy e\'tiqod, tejamkorlik va shaxsiy ekologik mas\'uliyat.' }
  ],
  traditional: [
    { label: 'Ta\'lim mazmuni', text: 'Asosan umumiy nazariy faktlar, formulalar va global muammolarni quruq bayon qilish.' },
    { label: 'O\'qitish usuli', text: 'Sinf xonasi doirasidagi ma\'ruza, darslik o\'qish va yodlashga asoslangan yondashuv.' },
    { label: 'Kutilayotgan natija', text: 'Nazariy bilim mavjud bo\'lsa-da, kundalik hayotda ekologik xulq-atvor sust shakllanadi.' }
  ]
};

const compareBtns = document.querySelectorAll('.compare-btn');
const compareGrid = document.getElementById('compareGrid');

function renderCompare(mode) {
  compareGrid.innerHTML = compareData[mode].map((item) => `
    <div class="compare-item fade-in">
      <strong>${item.label}</strong>
      <span>${item.text}</span>
    </div>
  `).join('');
}

compareBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    compareBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCompare(btn.dataset.mode);
  });
});

renderCompare('improved');

// 3. Ta'lim bosqichlari
const levelsData = {
  maktabgacha: {
    title: 'Maktabgacha ta\'lim bosqichi (3–7 yosh)',
    subtitle: 'Tabiatga mehr va ilk ekologik tasavvurlarni o\'yin va ertaklar orqali shakllantirish.',
    items: [
      'Xalq ertaklari va topishmoqlari asosida jonivorlar hamda o\'simliklarni tanishtirish.',
      'Guruhlarda "Jonli tabiat burchagi" tashkil etib, bolalarga nihol parvarishini o\'rgatish.',
      'Suvni bekorga oqizmaslik va non-ovqatni uvol qilmaslik bo\'yicha kundalik odatlarni singdirish.'
    ],
    outcomeTitle: 'Kutilayotgan natija',
    outcomeText: 'Bolada tabiatga nisbatan emotsional iliqlik, hayvonot va o\'simliklarga ozor bermaslik ko\'nikmasi shakllanadi.'
  },
  maktab: {
    title: 'Umumiy o\'rta ta\'lim bosqichi (1–11-sinflar)',
    subtitle: 'Fanlararo integratsiya va amaliy ekologik loyihalar orqali tizimli bilim berish.',
    items: [
      'Tabiiy fanlar, biologiya va geografiya darslarida "Boburnoma", Beruniy va Ibn Sino merosidan foydalanish.',
      'Sinfdan tashqari mashg\'ulotlarda "Yosh etnoekologlar" to\'garaklari va maktab bog\'larini yuritish.',
      'Mahalliy suv manbalari, chiqindilarni kamaytirish va ko\'kalamzorlashtirish bo\'yicha loyihalar tayyorlash.'
    ],
    outcomeTitle: 'Kutilayotgan natija',
    outcomeText: 'O\'quvchi ekologik muammolarning sabab-oqibatlarini tahlil qila oladi va milliy qadriyatlar asosida amaliy yechim taklif etadi.'
  },
  oliy: {
    title: 'Oliy ta\'lim va kadrlar tayyorlash',
    subtitle: 'Bo\'lajak pedagoglar va ekolog mutaxassislarni etnoekologik metodika bilan qurollantirish.',
    items: [
      'Pedagogika yo\'nalishlarida "Etnoekologiya va ekologik ta\'lim metodikasi" tanlov fanini joriy etish.',
      'Talabalarning hududiy xalq ekologik an\'analarini o\'rganishga qaratilgan dala va ilmiy amaliyotlari.',
      'Dissertatsiya va bitiruv malakaviy ishlarida etnoekologik ta\'lim texnologiyalarini tadqiq etish.'
    ],
    outcomeTitle: 'Kutilayotgan natija',
    outcomeText: 'Zamonaviy texnologiyalar va milliy tarbiya usullarini uyg\'unlashtira oladigan raqobatbardosh pedagoglar yetishib chiqadi.'
  },
  mahalla: {
    title: 'Oila va mahalla muhiti (Uzluksiz tarbiya)',
    subtitle: 'Ta\'lim muassasalarida berilgan bilimni real hayotiy muhitda mustahkamlash.',
    items: [
      'Oila davrasida kattalarning shaxsiy namunasi: hovli va ko\'chani ozoda saqlash, suvni tejash.',
      'Mahalla fuqarolar yig\'inlarida nuroniylar boshchiligida mavsumiy ko\'chat ekish va hasharlar.',
      'Ekologik madaniyatni targ\'ib qiluvchi mahalliy ko\'rik-tanlovlar ("Eng obod ko\'cha", "Yashil xonadon").'
    ],
    outcomeTitle: 'Kutilayotgan natija',
    outcomeText: 'Ekologik ta\'lim faqat dars bilan cheklanib qolmay, jamiyatning kundalik hayot tarziga aylanadi.'
  }
};

const levelTabs = document.querySelectorAll('#levelTabs .level-tab');
const levelCard = document.getElementById('levelCard');

function renderLevel(key) {
  const data = levelsData[key];
  levelCard.innerHTML = `
    <div class="fade-in">
      <h3>${data.title}</h3>
      <p style="color: var(--text-muted); margin-top: 6px;">${data.subtitle}</p>
      <ul class="level-list">
        ${data.items.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </div>
    <div class="level-outcome fade-in">
      <h4>${data.outcomeTitle}</h4>
      <p style="font-size: 0.95rem; color: var(--text-main);">${data.outcomeText}</p>
    </div>
  `;
}

levelTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    levelTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderLevel(tab.dataset.level);
  });
});

renderLevel('maktabgacha');

// 4. Dars ishlanmalari va Modal
const lessonsData = [
  {
    id: 1,
    title: '"Suv — hayot manbai" (5–6-sinflar uchun integratsiyalashgan dars)',
    meta: 'Tarbiya va Geografiya • 45 daqiqa',
    details: {
      goal: 'O\'quvchilarda suv resurslarining ahamiyati va o\'zbek xalqining suvni e\'zozlash an\'analari haqida tushuncha hosil qilish.',
      steps: [
        'Kirish (5 daq): "Suv — zar, suv — hayot" maqollari asosida aqliy hujum.',
        'Asosiy qism (20 daq): Miroblik an\'anasi, Avestoda suvning qadrlanishi va Orolbo\'yi ekologik saboqlari tahlili.',
        'Amaliy mashg\'ulot (15 daq): Guruhlarda "Bir kunda oilamizda qancha suv tejashimiz mumkin?" mini-loyihasi.',
        'Xulosa (5 daq): Refleksiya va uyga vazifa (oila a\'zolari bilan suv tejamkorligi rejasini tuzish).'
      ]
    }
  },
  {
    id: 2,
    title: '"Boburnoma"da tabiat va ekologik madaniyat (7–8-sinflar)',
    meta: 'Biologiya va Adabiyot • 45 daqiqa',
    details: {
      goal: 'Zahiriddin Muhammad Bobur asaridagi o\'simlik va hayvonot olami tavsiflari orqali tabiatni ilmiy va estetik idrok etishni o\'rgatish.',
      steps: [
        'Kirish (7 daq): "Boburnoma"dan Farg\'ona va Samarqand bog\'lari haqidagi parchalarni o\'qish.',
        'Tahlil (18 daq): Asarda tilga olingan mevali daraxtlar, qushlar va iqlim xususiyatlarini zamonaviy biologiya bilan solishtirish.',
        'Ijodiy ish (15 daq): O\'z hududidagi kamyob o\'simlik yoki bog\' haqida qisqa etnoekologik esse yozish.',
        'Baholash (5 daq): Eng yaxshi kuzatuvlarni taqdimot qilish.'
      ]
    }
  },
  {
    id: 3,
    title: '"Hashar — ekologik tarbiya maktabi" (Sinfdan tashqari tadbir)',
    meta: 'Barcha sinflar • Amaliy loyiha',
    details: {
      goal: 'Jamoaviy mehnat va milliy qadriyatlar orqali maktab hududini ko\'kalamzorlashtirish hamda ekologik mas\'uliyatni oshirish.',
      steps: [
        'Tayyorgarlik: O\'quvchilar bilan hududning ko\'kalamzorlashtirish xaritasini chizish.',
        'Amaliy bosqich: Mahalla nuroniylari ishtirokida iqlimga mos ko\'chatlar (chinor, tut, mevali daraxtlar) ekish.',
        'Kuzatuv: Har bir sinfga ekilgan daraxtlarni yil davomida parvarishlash mas\'uliyatini biriktirish.'
      ]
    }
  }
];

const lessonList = document.getElementById('lessonList');
const lessonModal = document.getElementById('lessonModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

lessonList.innerHTML = lessonsData.map((lesson) => `
  <div class="lesson-card">
    <div>
      <h4>${lesson.title}</h4>
      <p>${lesson.meta}</p>
    </div>
    <button class="btn btn-outline" style="padding: 8px 16px; font-size: 0.85rem; flex-shrink: 0;" data-lesson-id="${lesson.id}">
      Ko'rish
    </button>
  </div>
`).join('');

lessonList.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lesson-id]');
  if (!btn) return;
  const lesson = lessonsData.find((l) => l.id === Number(btn.dataset.lessonId));
  if (!lesson) return;

  modalBody.innerHTML = `
    <span class="badge" style="margin-bottom: 10px; display: inline-block;">${lesson.meta}</span>
    <h3 id="modalTitle">${lesson.title}</h3>
    <p style="margin-bottom: 14px;"><strong>Dars maqsadi:</strong> ${lesson.details.goal}</p>
    <p><strong>Dars bosqichlari:</strong></p>
    <ul>
      ${lesson.details.steps.map((s) => `<li>${s}</li>`).join('')}
    </ul>
  `;
  lessonModal.classList.add('open');
});

modalClose.addEventListener('click', () => lessonModal.classList.remove('open'));
lessonModal.addEventListener('click', (e) => {
  if (e.target === lessonModal) lessonModal.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lessonModal.classList.contains('open')) {
    lessonModal.classList.remove('open');
  }
});

// 5. Etnoekologik lug'at
const glossaryData = [
  { term: 'Etnoekologiya', def: 'Turli xalqlar va etnik guruhlarning tabiiy muhit bilan o\'zaro munosabati, an\'anaviy ekologik bilimlari va tabiatdan foydalanish madaniyatini o\'rganuvchi fan sohasi.' },
  { term: 'Etnoekologik madaniyat', def: 'Ajdodlardan meros bo\'lib o\'tgan tabiatni asrash qoidalari, urf-odatlar, axloqiy me\'yorlar va amaliy ko\'nikmalar majmui.' },
  { term: 'Ekologik ta\'lim', def: 'Insonlarda tabiat haqidagi ilmiy bilimlar, ekologik ong va tabiatga oqilona munosabat ko\'nikmalarini shakllantirishga qaratilgan uzluksiz pedagogik jarayon.' },
  { term: 'Miroblik', def: 'Markaziy Osiyo xalqlarida suv resurslarini adolatli taqsimlash, ariq va kanallarni nazorat qilish hamda suv isrofgarchiligining oldini olish instituti.' },
  { term: 'Ekologik imperativ', def: 'Insoniyatning tabiat qonunlari bilan hisoblashishi shart bo\'lgan, buzilishi mumkin emas deb qaraladigan qat\'iy ekologik talablar tizimi.' },
  { term: 'Hashar', def: 'Jamoa bo\'lib beg\'araz yordamlashish, ariq tozalash, daraxt ekish va atrof-muhitni obodonlashtirishga qaratilgan milliy an\'ana.' },
  { term: 'Biosfera', def: 'Yer sharining tirik organizmlar tarqalgan va ularning faoliyati ta\'sirida bo\'lgan barcha qobiqlari majmui.' }
];

const glossaryList = document.getElementById('glossaryList');
const glossarySearch = document.getElementById('glossarySearch');

function renderGlossary(query = '') {
  const q = query.trim().toLowerCase();
  const filtered = glossaryData.filter(
    (item) => item.term.toLowerCase().includes(q) || item.def.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    glossaryList.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">So'rovingiz bo'yicha atama topilmadi.</p>`;
    return;
  }

  glossaryList.innerHTML = filtered.map((item) => `
    <div class="glossary-item">
      <strong>${item.term}</strong>
      <span>${item.def}</span>
    </div>
  `).join('');
}

glossarySearch.addEventListener('input', (e) => renderGlossary(e.target.value));
renderGlossary();

// 6. Interaktiv test
const quizQuestions = [
  {
    q: 'Etnoekologiya fani nimani o\'rganadi?',
    options: [
      'Faqat sanoat korxonalarining atmosferaga ta\'sirini',
      'Xalqlarning tabiiy muhit bilan o\'zaro munosabati va an\'anaviy ekologik bilimlarini',
      'Faqat o\'simliklarning genetik tuzilishini'
    ],
    correct: 1,
    explain: 'Etnoekologiya turli xalqlarning tarixan shakllangan tabiatni asrash tajribasi va ekologik madaniyatini tadqiq etadi.'
  },
  {
    q: 'Qaysi qadimgi yozma manbada suv, tuproq, havo va olovni ifloslantirmaslik muqaddas burch sifatida belgilangan?',
    options: ['Avesto', 'Devonu lug\'otit turk', 'Qutadg\'u bilig'],
    correct: 0,
    explain: '"Avesto"da tabiatning to\'rt unsuri muqaddas sanalib, ularni pok saqlash qat\'iy talab qilingan.'
  },
  {
    q: 'Markaziy Osiyo va O\'zbekiston hududining flora hamda faunasini ilmiy aniqlikda tasvirlagan tarixiy asar qaysi?',
    options: ['Shohnoma', 'Boburnoma', 'Xamsa'],
    correct: 1,
    explain: 'Zahiriddin Muhammad Bobur "Boburnoma"da o\'simliklar, qushlar, hayvonlar va iqlim xususiyatlarini batafsil yoritgan.'
  },
  {
    q: 'Xalq an\'analarida suv taqsimoti va ariqlarni adolatli boshqaruvchi shaxs kim deb atalgan?',
    options: ['Mirob', 'Bozorchi', 'Muhandis'],
    correct: 0,
    explain: 'Miroblar suv resurslarini oqilona taqsimlash va isrofning oldini olishga mas\'ul bo\'lganlar.'
  },
  {
    q: 'Etnoekologik ta\'lim modelining qaysi bloki maktab, oila va mahalla hamkorligidagi amaliy aksiyalarni qamrab oladi?',
    options: [
      'Maqsad va mazmun bloki',
      'Tarbiyaviy-amaliy blok',
      'Natijadorlik va baholash bloki'
    ],
    correct: 1,
    explain: 'Tarbiyaviy-amaliy blok nazariy bilimni hashar, bog\' yaratish va tejamkorlik kabi amaliy faoliyatga aylantiradi.'
  },
  {
    q: '"Birni kessang, o\'nni ek" xalq maqoli qaysi ekologik tamoyilga mos keladi?',
    options: [
      'Tabiiy resurslarni qayta tiklash va ko\'paytirish',
      'Foydali qazilmalarni ko\'proq qazib olish',
      'Shaharlarni kengaytirish'
    ],
    correct: 0,
    explain: 'Bu maqol o\'rmon va yashil hududlarni qayta tiklash hamda tabiatga yetkazilgan zararni o\'n barobar qoplash g\'oyasini beradi.'
  },
  {
    q: 'Takomillashtirilgan ekologik ta\'limda o\'quvchi natijadorligi qanday mezonlar asosida baholanadi?',
    options: [
      'Faqat yod olingan ta\'riflar soni bilan',
      'Kognitiv bilim, qadriyatli munosabat va amaliy ekologik faollik uyg\'unligida',
      'Faqat yozma nazorat ishi orqali'
    ],
    correct: 1,
    explain: 'Zamonaviy etnoekologik yondashuvda bilim bilan birga axloqiy munosabat va amaliy ishtirok ham baholanadi.'
  },
  {
    q: 'Uzluksiz ekologik ta\'lim zanjiri qaysi bosqichlarni qamrab olishi lozim?',
    options: [
      'Faqat oliy ta\'lim muassasalarini',
      'Faqat boshlang\'ich sinflarni',
      'Maktabgacha ta\'lim, maktab, oliy ta\'lim hamda oila-mahalla muhitini'
    ],
    correct: 2,
    explain: 'Ekologik madaniyat bolalikdan boshlab barcha ta\'lim bosqichlari va ijtimoiy muhitda uzluksiz shakllanadi.'
  }
];

const quizContainer = document.getElementById('quizContainer');
let currentQ = 0;
let score = 0;
let answered = false;

function renderQuiz() {
  if (currentQ >= quizQuestions.length) {
    const percent = Math.round((score / quizQuestions.length) * 100);
    let levelMsg = 'Yaxshi natija! Bilimlaringizni yanada boyitishingiz mumkin.';
    if (percent >= 85) levelMsg = 'Ajoyib! Siz etnoekologik madaniyat va ta\'lim metodikasini chuqur bilasiz.';
    else if (percent < 50) levelMsg = 'Bo\'limlarni yana bir bor ko\'zdan kechirib, testni qayta topshirib ko\'ring.';

    quizContainer.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-score-circle">${score}/${quizQuestions.length}</div>
        <h3>Test yakunlandi (${percent}%)</h3>
        <p style="color: var(--text-muted); margin: 10px 0 24px;">${levelMsg}</p>
        <button class="btn btn-primary" id="restartQuiz">Testni qayta boshlash</button>
      </div>
    `;
    document.getElementById('restartQuiz').addEventListener('click', () => {
      currentQ = 0;
      score = 0;
      answered = false;
      renderQuiz();
    });
    return;
  }

  const item = quizQuestions[currentQ];
  const progress = ((currentQ + 1) / quizQuestions.length) * 100;

  quizContainer.innerHTML = `
    <div class="quiz-top">
      <span>Savol ${currentQ + 1} / ${quizQuestions.length}</span>
      <span>To'g'ri javoblar: ${score}</span>
    </div>
    <div class="progress-bar">
      <div class="progress-fill" style="width: ${progress}%"></div>
    </div>
    <h3 class="quiz-question">${item.q}</h3>
    <div class="quiz-options">
      ${item.options.map((opt, idx) => `
        <button class="quiz-option" data-idx="${idx}">${opt}</button>
      `).join('')}
    </div>
    <div id="quizFeedbackArea"></div>
    <div class="quiz-footer">
      <button class="btn btn-primary" id="nextQuestionBtn" style="display: none;">
        ${currentQ === quizQuestions.length - 1 ? 'Natijani ko\'rish' : 'Keyingi savol →'}
      </button>
    </div>
  `;

  answered = false;
  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  const feedbackArea = document.getElementById('quizFeedbackArea');
  const nextBtn = document.getElementById('nextQuestionBtn');

  optionBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      const chosen = Number(btn.dataset.idx);

      optionBtns.forEach((b, i) => {
        b.disabled = true;
        if (i === item.correct) b.classList.add('correct');
        else if (i === chosen) b.classList.add('wrong');
      });

      if (chosen === item.correct) score++;

      feedbackArea.innerHTML = `
        <div class="quiz-feedback">
          <strong>${chosen === item.correct ? 'To\'g\'ri!' : 'Izoh:'}</strong> ${item.explain}
        </div>
      `;
      nextBtn.style.display = 'inline-flex';
    });
  });

  nextBtn.addEventListener('click', () => {
    currentQ++;
    renderQuiz();
  });
}

renderQuiz();

// 7. Pedagoglar va tadqiqotchilar takliflari (localStorage bilan)
const defaultIdeas = [
  {
    author: 'Prof. M. Abdullayeva, TDPU',
    region: 'Toshkent',
    text: 'Biologiya darslarida "O\'zbekiston Qizil kitobi"dagi o\'simliklarni mahalliy xalq rivoyatlari bilan bog\'lab o\'tish o\'quvchilarning qiziqishini 2 barobar oshiradi.'
  },
  {
    author: 'S. Rahimov, 22-maktab o\'qituvchisi',
    region: 'Samarqand',
    text: 'Har chorakda "Ariq va buloqlarni asraylik" nomli amaliy ekskursiya o\'tkazamiz. O\'quvchilar suv tozaligi bo\'yicha kichik kuzatuv kundaligi yuritishadi.'
  }
];

const STORAGE_KEY = 'etnoekologiya_ideas_v1';
const TG_CHAT_KEY = 'etnoekologiya_tg_chat_id';
const TELEGRAM_BOT_TOKEN = '9288449188:AAFM3OSESOeTVy759jyfjkfzA4o010kl5H0';
const TELEGRAM_CHAT_ID = '7411855322'; // Barcha takliflar ushbu Telegram ID ga yuboriladi

const ideaForm = document.getElementById('ideaForm');
const ideaList = document.getElementById('ideaList');
const formStatus = document.getElementById('formStatus');
const submitIdeaBtn = document.getElementById('submitIdeaBtn');

function showFormStatus(message, type = 'success') {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = `form-status show ${type}`;
}

async function resolveTelegramChatId() {
  if (TELEGRAM_CHAT_ID) return TELEGRAM_CHAT_ID;
  try {
    const cached = localStorage.getItem(TG_CHAT_KEY);
    if (cached) return cached;
  } catch {
    // ignore storage errors
  }

  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`);
  if (!res.ok) throw new Error('Telegram API javob bermadi');
  const data = await res.json();
  if (!data.ok || !Array.isArray(data.result) || data.result.length === 0) {
    return null;
  }

  for (let i = data.result.length - 1; i >= 0; i--) {
    const upd = data.result[i];
    const chatId = upd.message?.chat?.id || upd.channel_post?.chat?.id || upd.my_chat_member?.chat?.id;
    if (chatId) {
      try {
        localStorage.setItem(TG_CHAT_KEY, String(chatId));
      } catch {
        // ignore storage errors
      }
      return String(chatId);
    }
  }
  return null;
}

async function sendToTelegram(author, region, text) {
  const chatId = await resolveTelegramChatId();
  if (!chatId) {
    return { sent: false, reason: 'no_chat_id' };
  }

  const messageText = [
    'Yangi etnoekologik taklif!',
    '',
    `Muallif: ${author}`,
    `Hudud: ${region}`,
    `Taklif: ${text}`,
    `Vaqt: ${new Date().toLocaleString('uz-UZ')}`
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: messageText
    })
  });

  const data = await res.json();
  return { sent: Boolean(res.ok && data.ok), reason: data.description || '' };
}

function getIdeas() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultIdeas;
  } catch {
    return defaultIdeas;
  }
}

function renderIdeas() {
  const ideas = getIdeas();
  ideaList.innerHTML = ideas.map((item) => `
    <article class="idea-item fade-in">
      <div class="idea-head">
        <strong>${item.author}</strong>
        <span style="display: inline-flex; align-items: center; gap: 4px;">${svgIcons.pin} ${item.region}</span>
      </div>
      <p style="font-size: 0.92rem; color: var(--text-main);">${item.text}</p>
    </article>
  `).join('');
}

ideaForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const author = document.getElementById('authorName').value.trim();
  const region = document.getElementById('regionName').value;
  const text = document.getElementById('ideaText').value.trim();

  if (!author || !text) return;

  if (submitIdeaBtn) {
    submitIdeaBtn.disabled = true;
    submitIdeaBtn.textContent = 'Yuborilmoqda...';
  }

  const ideas = getIdeas();
  ideas.unshift({ author, region, text });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
  } catch {
    // localStorage cheklangan bo'lsa ham UI yangilanadi
  }
  renderIdeas();

  try {
    const tgResult = await sendToTelegram(author, region, text);
    if (tgResult.sent) {
      showFormStatus('Taklifingiz muvaffaqiyatli saqlandi va Telegram botga yuborildi!', 'success');
      ideaForm.reset();
    } else if (tgResult.reason === 'no_chat_id') {
      showFormStatus('Taklif sahifaga saqlandi. Telegramga borishi uchun botga kirib /start tugmasini bir marta bosing va qayta yuboring.', 'warn');
    } else {
      showFormStatus('Taklif sahifaga saqlandi, lekin Telegramga yuborishda xatolik yuz berdi.', 'warn');
    }
  } catch {
    showFormStatus('Taklif sahifaga saqlandi. Internet yoki Telegram API aloqasini tekshiring.', 'warn');
  } finally {
    if (submitIdeaBtn) {
      submitIdeaBtn.disabled = false;
      submitIdeaBtn.textContent = 'Taklifni yuborish';
    }
  }
});

renderIdeas();
