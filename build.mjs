// Sayfaları üretir: index.html (tr), en/index.html, so/index.html, sitemap.xml.
// Metinler i18n.js dosyasında. Çalıştır: node build.mjs
// İçerik HTML'e gömülür; böylece arama motorları JavaScript çalıştırmadan okur.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = {};
vm.runInNewContext(`${fs.readFileSync('i18n.js', 'utf8')}\nthis.I18N = I18N;`, ctx);
const I18N = ctx.I18N;

const ORIGIN = 'https://afmcoding.com';
const LANGS = ['tr', 'en', 'so'];
const PATHS = { tr: '/', en: '/en/', so: '/so/' };
const LOCALE = { tr: 'tr_TR', en: 'en_US', so: 'so_SO' };
const LANG_NAME = { tr: 'Türkçe', en: 'English', so: 'Soomaali' };
const TODAY = new Date().toISOString().slice(0, 10);
// Dosyaların içeriğinden üretilir; aynı gün ikinci yayında da tarayıcı yenisini alır
const VERSION = createHash('md5').update(['app.js', 'i18n.js', 'styles.css'].map((f) => fs.readFileSync(f, 'utf8').replace(/\r/g, '')).join('')).digest('hex').slice(0, 10);
const ASSETS = '/assets/';
const NBSP = '&nbsp;'; // telefon numarası satır sonunda bölünmesin

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const SITES = {
  martisoor: { img: 'sites/martisoor-hotel.webp', url: 'https://martisoorhotel.com/', link: 'martisoorhotel.com' },
  hotel: { img: 'hotel-app.webp', url: 'https://github.com/AHMETfarah22/PMS-Y-NETIM-', code: true },
  faro: { img: 'sites/faro-perform.webp', url: 'https://ahmetfarah22.github.io/faroperfom/', link: 'ahmetfarah22.github.io/faroperfom' },
  sirac: { img: 'sites/sirac-koleji.webp', url: 'https://18martsirackoleji.k12.tr/', link: '18martsirackoleji.k12.tr' },
  marifet: { img: 'sites/marifet-menu.webp', url: 'https://ahmetfarah22.github.io/Yamek-listy/', link: 'ahmetfarah22.github.io/Yamek-listy' },
  sark: { img: 'sites/sark-kosesi.webp', url: 'https://sarkkosesi.online/', link: 'sarkkosesi.online' },
  mode: { img: 'sites/mode-academy.jpg', url: 'https://modeacademy.tr/', link: 'modeacademy.tr' },
};
const STOPS = ['garowe', 'road', 'kirsehir', 'canakkale', 'istanbul'];
const COORD = {
  garowe: '8.40° N, 48.48° E',
  road: '20.00° N, 38.60° E',
  kirsehir: '39.14° N, 34.17° E',
  canakkale: '40.15° N, 26.41° E',
  istanbul: '41.01° N, 28.98° E',
};
const PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const DIG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 2h9a10 10 0 0 1 0 20H3zm5 4v9l3.200 3.500 3.200-3.500V6z"/></svg>';
const DIG_URL = 'https://xn--dg-hpa.com/'; // dıg.com
const INSTAGRAM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>';
const GITHUB_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>';
const OPEN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7"/></svg>';
const CAP_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.8V16c1.5 1.4 3.4 2 5.5 2s4-.6 5.5-2v-4.2M21.5 9.5V15"/></svg>';
const STACK = ['Python', 'C#', 'C++', 'PHP', 'Dart', 'JavaScript', 'Go', 'Flutter', '.NET'];

// DIG logosu: I harfi matkap gibi yere iner (hareketi styles.css içinde)
const DIG_LOGO = '<svg class="dig-logo" viewBox="0 0 267 134" role="img" aria-label="DIG"><path fill="#F4F1EA" fill-rule="evenodd" d="M0 0H52A50 50 0 0 1 52 100H0ZM29 27V73H50A23 23 0 0 0 50 27ZM267 0H213A50 50 0 0 0 213 100H267V43H217V66H239V73H215A23 23 0 0 1 215 27H251Z"/><g class="dig-i"><path fill="#C9C5BB" d="M118 0H132.500V134L118 112Z"/><path fill="#96938B" d="M132.500 0H147V112L132.500 134Z"/></g></svg>';

function body(lang) {
  const x = I18N[lang];
  const card = (id) => {
    const s = SITES[id];
    const c = x.cards[id];
    return `<article class="card rv">
        <div class="shot"><img src="${ASSETS}${s.img}" alt="${esc(`${c.title} ${x.shot}`)}" loading="lazy" decoding="async" width="1280" height="800"></div>
        <div class="card-body">
          <p class="tag">${esc(c.tag)}</p><h3>${esc(c.title)}</h3><p class="desc">${esc(c.desc)}</p>
          <a class="go" href="${s.url}" target="_blank" rel="noopener"><span>${esc(s.code ? x.code : s.link)}</span>${OPEN_ICON}</a>
        </div>
      </article>`;
  };
  const tscan = `<article class="card tscan rv">
        <div class="phones">
          <img src="${ASSETS}tscan/focus.jpg" alt="TScan Focus Timer" loading="lazy" decoding="async" width="782" height="1600">
          <img src="${ASSETS}tscan/quest.jpg" alt="TScan AI Quest" loading="lazy" decoding="async" width="785" height="1600">
        </div>
        <div class="card-body">
          <p class="tag">${esc(x.cards.tscan.tag)}</p><h3>${esc(x.cards.tscan.title)}</h3><p class="desc">${esc(x.cards.tscan.desc)}</p>
          <a class="go" href="https://github.com/AHMETfarah22/qr_cd" target="_blank" rel="noopener"><span>${esc(x.code)}</span>${OPEN_ICON}</a>
        </div>
      </article>`;
  const stop = (key, cards, wide) => {
    const s = x[key];
    const n = STOPS.indexOf(key);
    const coord = lang === 'tr' ? COORD[key].replace('N', 'K').replace('E', 'D') : COORD[key];
    return `<section class="stop${n % 2 ? ' right' : ''}" id="${key}" data-stop="${key}" data-place="${esc(s.place)}">
    <div class="panel${wide ? ' wide' : ''}">
      <p class="meta rv"><span class="step">${n + 1} / ${STOPS.length}</span>${coord}</p>
      <h2 class="city rv">${esc(s.title || s.place)}</h2>
      <p class="lede rv">${esc(s.lede)}</p>${s.note ? `
      <p class="note rv">${esc(s.note)}</p>` : ''}
      <div class="cards${wide ? ' bento' : ''}">
      ${cards}
      </div>
    </div>
  </section>`;
  };
  const i = x.intern;
  const L = x.lead;
  return `<section class="hero" id="top" data-stop="hero" data-place="${esc(x.start)}">
    <p class="chip"><img src="${ASSETS}ahmed-farah-mohamed-afm-coding.jpg" alt="" width="896" height="1195" decoding="async"><span class="chip-text">Ahmed Farah Mohamed <i>${esc(x.open)}</i></span></p>
    <h1>${esc(x.tagline)}</h1>
    <p class="role">${esc(x.role)}</p>
    <form class="ask" id="ask">
      <label for="ask-text">${esc(x.askLabel)}</label>
      <div class="ask-row">
        <textarea id="ask-text" rows="2" placeholder="${esc(x.examples[0])}"></textarea>
        <button class="ask-send" type="submit" aria-label="${esc(x.askAria)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
      </div>
    </form>
    <div class="chips">${x.askChips.map(([label], n) => `<button type="button" data-chip="${n}">${esc(label)}</button>`).join('')}</div>
  </section>
  ${stop('garowe', card('martisoor'))}
  ${stop('road', [tscan, card('hotel'), card('faro'), card('sirac'), card('marifet')].join('\n      '), true)}
  ${stop('kirsehir', card('sark'))}
  ${stop('canakkale', `<article class="card plain rv"><span class="badge">${CAP_ICON}</span><div class="card-body"><p class="tag">${esc(i.tag)}</p><h3>${esc(i.title)}</h3><p class="desc">${esc(i.desc)}</p></div></article>`)}
  ${stop('istanbul', card('mode'))}
  <section class="stop final right" data-stop="today" data-place="${esc(x.today.place)}" id="iletisim">
    <div class="panel">
      <h2 class="city rv">${esc(x.today.title)}</h2>
      <p class="lede rv">${esc(x.today.lede)}</p>
      <div class="cards">
        <article class="card rv">
          <div class="me"><img src="${ASSETS}ahmed-farah-mohamed-afm-coding.jpg" alt="${esc(x.portrait)}" loading="lazy" decoding="async" width="896" height="1195"><h3>Ahmed Farah Mohamed</h3></div>
          <div class="card-body">
            <dl class="facts">${x.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
          </div>
        </article>
        <article class="card rv"><div class="card-body"><h3>${esc(x.skills.title)}</h3><p class="desc">${esc(x.skills.desc)}</p><ul class="stack">${STACK.map((s) => `<li>${s}</li>`).join('')}</ul></div></article>
        <article class="card dig-card rv">
          <div class="dig-mark">${DIG_LOGO}</div>
          <div class="card-body">
            <p class="tag">${esc(x.dig.tag)}</p><h3>${esc(x.dig.title)}</h3><p class="desc">${esc(x.dig.desc)}</p>
            <a class="go" href="${DIG_URL}${lang === 'tr' ? '' : `${lang}/`}" target="_blank" rel="noopener"><span>${esc(x.dig.link)}</span>${OPEN_ICON}</a>
          </div>
        </article>
        <article class="card faq-card rv" id="sss">
          <div class="card-body">
            <h3>${esc(x.faq.title)}</h3>
            <div class="faq">${x.faq.items.map(([q, a]) => `
              <details name="faq"><summary>${esc(q)}</summary><p>${esc(a).replace(/\+(\d+) (\d+) (\d+) (\d+)/g, `+$1${NBSP}$2${NBSP}$3${NBSP}$4`)}</p></details>`).join('')}
            </div>
          </div>
        </article>
        <article class="card contact-card rv">
          <div class="card-body">
            <h3>${esc(x.contactTitle)}</h3>
            <p class="desc">${esc(x.contactDesc)}</p>
            <form class="lead" id="lead" novalidate>
              <p class="lead-title">${esc(L.title)}</p>
              <div class="lead-grid">
                <label>${esc(L.name)}<input name="name" required maxlength="80" autocomplete="name"></label>
                <label>${esc(L.phone)}<input name="phone" type="tel" required maxlength="20" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx"></label>
                <label>${esc(L.email)}<input name="email" type="email" maxlength="120" autocomplete="email"></label>
                <label>${esc(L.type)}<select name="type">${Object.entries(L.types).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
                <label class="full">${esc(L.msg)}<textarea name="message" rows="2" maxlength="1000"></textarea></label>
                <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
              </div>
              <button class="wa lead-send" type="submit">${esc(L.send)}</button>
              <div class="lead-status" id="lead-status" role="status" aria-live="polite"></div>
            </form>
            <ul class="links icon-links">
              <li><a href="tel:+905416264074">${PHONE_ICON}<span>+90 541 626 4074</span></a></li>
              <li><a href="tel:+252907554481">${PHONE_ICON}<span>+252 90 755 4481</span></a></li>
              <li><a href="${DIG_URL}${lang === 'tr' ? '' : `${lang}/`}" target="_blank" rel="noopener">${DIG_ICON}<span>${esc(x.firm)}</span></a></li>
              <li><a href="https://www.instagram.com/ahmett_kr12/" target="_blank" rel="noopener">${INSTAGRAM_ICON}<span>Instagram</span></a></li>
              <li><a href="https://github.com/AHMETfarah22" target="_blank" rel="noopener">${GITHUB_ICON}<span>GitHub</span></a></li>
            </ul>
          </div>
        </article>
      </div>
      <footer class="fine">
        <p>${esc(x.areas)}</p>
        <p>© 2026 Ahmed Farah Mohamed, AFM-CODING</p>
      </footer>
    </div>
  </section>`;
}

function schema(lang) {
  const x = I18N[lang];
  const url = ORIGIN + PATHS[lang];
  const image = (file, width, height, caption) => ({ '@type': 'ImageObject', url: `${ORIGIN}/assets/${file}`, width, height, caption });
  const place = (name, country) => ({ '@type': 'City', name, containedInPlace: { '@type': 'Country', name: country } });
  const areas = [
    place('Garowe', 'Somalia'), place('Çanakkale', 'Türkiye'), place('İstanbul', 'Türkiye'), place('Kırşehir', 'Türkiye'),
    { '@type': 'Country', name: 'Türkiye' }, { '@type': 'Country', name: 'Somalia' },
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'AFM-CODING',
        alternateName: ['AFM Coding', 'AFMCODING', 'afmcoding.com'], inLanguage: LANGS,
        publisher: { '@id': `${ORIGIN}/#org` },
      },
      {
        '@type': 'ProfilePage', '@id': `${url}#webpage`, url, name: x.title, description: x.desc, inLanguage: lang,
        dateModified: TODAY,
        isPartOf: { '@id': `${ORIGIN}/#website` }, mainEntity: { '@id': `${ORIGIN}/#person` },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}/brand/og-image.jpg`, width: 1200, height: 630 },
      },
      {
        '@type': 'Organization', '@id': `${ORIGIN}/#org`, name: 'AFM-CODING', alternateName: ['AFM Coding', 'AFMCODING'],
        url: `${ORIGIN}/`, description: x.desc,
        logo: { '@type': 'ImageObject', url: `${ORIGIN}/brand/logo-512.png`, width: 512, height: 512 },
        founder: { '@id': `${ORIGIN}/#person` },
        areaServed: areas,
        knowsLanguage: ['so', 'tr', 'en'],
        contactPoint: [
          { '@type': 'ContactPoint', telephone: '+90-541-626-4074', contactType: 'sales', areaServed: 'TR', availableLanguage: ['Turkish', 'English', 'Somali'] },
          { '@type': 'ContactPoint', telephone: '+252-90-755-4481', contactType: 'sales', areaServed: 'SO', availableLanguage: ['Somali', 'English'] },
        ],
        sameAs: ['https://github.com/AFM-Coding'],
      },
      {
        '@type': 'Person', '@id': `${ORIGIN}/#person`, name: 'Ahmed Farah Mohamed', alternateName: ['AFM', 'Ahmet Farah Mohamed'],
        url: `${ORIGIN}/`, description: x.desc,
        image: [
          image('ahmed-farah-mohamed-afm-coding.jpg', 896, 1195, 'Ahmed Farah Mohamed, AFM-CODING'),
          image('gallery/afm-coding-ahmed-farah-mohamed.webp', 1000, 1000, 'AFM-CODING, Ahmed Farah Mohamed'),
          image('gallery/ahmed-farah-mohamed-mode-academy.webp', 800, 1422, 'Ahmed Farah Mohamed, Mode Academy'),
          image('gallery/ahmed-farah-mohamed-kod-yazarken.webp', 900, 1200, 'Ahmed Farah Mohamed'),
          image('gallery/ahmed-farah-mohamed-yazilim-gelistirici.webp', 900, 1200, 'Ahmed Farah Mohamed'),
        ],
        jobTitle: 'Full-Stack Developer & Founder',
        nationality: { '@type': 'Country', name: 'Somalia' },
        knowsLanguage: ['so', 'tr', 'en'],
        worksFor: [{ '@id': `${ORIGIN}/#org` }, { '@type': 'Organization', '@id': `${DIG_URL}#org`, name: 'DIG Yazılım', url: DIG_URL, founder: { '@id': `${ORIGIN}/#person` } }, { '@type': 'Organization', name: 'Mode Academy', url: 'https://modeacademy.tr/' }],
        knowsAbout: ['Full-Stack Development', 'Web Design', 'Software Architecture', 'UI/UX Design', 'AI Integration', 'Hotel Management Systems', 'Flutter'],
        sameAs: ['https://github.com/AHMETfarah22', 'https://www.instagram.com/ahmett_kr12/'],
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang,
        mainEntity: x.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}

function page(lang) {
  const x = I18N[lang];
  const url = ORIGIN + PATHS[lang];
  const alternates = [...LANGS.map((l) => [l, ORIGIN + PATHS[l]]), ['x-default', `${ORIGIN}/`]]
    .map(([l, href]) => `<link rel="alternate" hreflang="${l}" href="${href}">`).join('\n');
  return `<!doctype html>
<!-- Bu dosya build.mjs tarafından üretilir. Metni i18n.js içinde değiştirin, sonra "node build.mjs" çalıştırın. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(x.title)}</title>
<meta name="description" content="${esc(x.desc)}">
<meta name="author" content="Ahmed Farah Mohamed">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="google-site-verification" content="Gztli1sgKsof-LMKxJvAuh5WpLEWIP4DH27d_hDxGhc">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:type" content="profile">
<meta property="og:site_name" content="AFM-CODING">
<meta property="og:locale" content="${LOCALE[lang]}">
${LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${LOCALE[l]}">`).join('\n')}
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(x.title)}">
<meta property="og:description" content="${esc(x.desc)}">
<meta property="og:image" content="${ORIGIN}/brand/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Ahmed Farah Mohamed, AFM-CODING">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(x.title)}">
<meta name="twitter:description" content="${esc(x.desc)}">
<meta name="twitter:image" content="${ORIGIN}/brand/og-image.jpg">
<meta name="theme-color" content="#CFE6FA">
<script type="application/ld+json">${JSON.stringify(schema(lang)).replace(/</g, '\\u003c')}</script>
<link rel="icon" type="image/svg+xml" href="/brand/favicon.svg?v=2">
<link rel="icon" type="image/png" sizes="192x192" href="/brand/icon-192.png?v=2">
<link rel="apple-touch-icon" href="/brand/apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css?v=${VERSION}">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')</script>
<noscript><style>.anim .rv:not(.in){opacity:1;transform:none}</style></noscript>
</head>
<body>
<a class="skip" href="#stops">${esc(x.skip)}</a>
<canvas id="map" aria-hidden="true"></canvas>

<header class="bar">
  <a class="logo" href="#top" aria-label="AFM-CODING">AFM</a>
  <nav class="route-nav" id="route-nav" aria-label="${esc(lang === 'tr' ? 'Rota' : lang === 'en' ? 'Route' : 'Waddada')}">${[...STOPS, 'today'].map((k) => `<button type="button" data-go="${k}">${esc(x[k].place)}</button>`).join('')}</nav>
  <p class="here" id="here" aria-live="polite"></p>
  <nav class="lang" id="lang" aria-label="Dil, Language, Luqad" style="--at:${LANGS.indexOf(lang)}">
    ${LANGS.map((l) => `<a href="${PATHS[l]}" hreflang="${l}" lang="${l}" aria-label="${LANG_NAME[l]}"${l === lang ? ' aria-current="page"' : ''}>${l.toUpperCase()}</a>`).join('\n    ')}
  </nav>
  <a class="bar-cta" id="bar-cta" href="#iletisim">${esc(x.cta)}</a>
</header>

<main id="stops">
  ${body(lang)}
</main>

<script defer src="https://cdn.jsdelivr.net/npm/d3-array@3.2.4/dist/d3-array.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/d3-geo@3.1.1/dist/d3-geo.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/topojson-client@3.1.0/dist/topojson-client.min.js"></script>
<script defer src="/i18n.js?v=${VERSION}"></script>
<script defer src="/app.js?v=${VERSION}"></script>
</body>
</html>
`;
}

for (const lang of LANGS) {
  const file = lang === 'tr' ? 'index.html' : `${lang}/index.html`;
  if (lang !== 'tr') fs.mkdirSync(lang, { recursive: true });
  fs.writeFileSync(file, page(lang));
  console.log(file, I18N[lang].title.length, I18N[lang].desc.length);
}

const IMAGES = [
  'assets/ahmed-farah-mohamed-afm-coding.jpg', 'assets/gallery/afm-coding-ahmed-farah-mohamed.webp',
  'assets/gallery/ahmed-farah-mohamed-mode-academy.webp', 'assets/gallery/ahmed-farah-mohamed-kod-yazarken.webp',
  'assets/gallery/ahmed-farah-mohamed-yazilim-gelistirici.webp', 'brand/og-image.jpg', 'brand/logo-512.png',
  'assets/sites/martisoor-hotel.webp', 'assets/sites/sirac-koleji.webp', 'assets/sites/sark-kosesi.webp',
  'assets/hotel-app.webp', 'assets/tscan.webp',
];
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${LANGS.map((lang) => `  <url>
    <loc>${ORIGIN}${PATHS[lang]}</loc>
    <lastmod>${TODAY}</lastmod>
${[...LANGS.map((l) => [l, ORIGIN + PATHS[l]]), ['x-default', `${ORIGIN}/`]].map(([l, href]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${href}"/>`).join('\n')}
${lang === 'tr' ? IMAGES.map((f) => `    <image:image><image:loc>${ORIGIN}/${f}</image:loc></image:image>`).join('\n') + '\n' : ''}  </url>`).join('\n')}
</urlset>
`);
console.log('sitemap.xml');
