// Static site generator: `node build.mjs` writes the whole site to dist/. No dependencies.
import { mkdirSync, writeFileSync, rmSync, cpSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { BIZ, ORIGINAL as O, SERVICES, PENDING, LOCATIONS, CATEGORIES, ARTICLES, ARTICLES_APPROVED, GENERAL_FAQS } from './src/content.mjs';

const OUT = 'dist';
const testimonials = JSON.parse(readFileSync('src/testimonials.json', 'utf8'));
const sizes = { 'keys': null, 'handshake': null, 'hero': [1200, 800], 'home-loan': [600, 600], 'personal-loan': [600, 600], 'car-loan': [600, 600], 'equipment-loan': [600, 600], 'business-loan': [600, 600], 'commercial-loan': [600, 600] };
// Real pixel sizes, so images never cause layout shift.
const jpegSize = (f) => {
  const b = readFileSync(f);
  for (let i = 2; i < b.length;) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xc2) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
};
for (const k of Object.keys(sizes)) sizes[k] = jpegSize(`static/img/${k}.jpg`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (name, alt, { eager = false, cls = '' } = {}) =>
  `<img src="/img/${name}.jpg" alt="${esc(alt)}" width="${sizes[name][0]}" height="${sizes[name][1]}"${cls ? ` class="${cls}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const svc = (slug) => SERVICES.find((s) => s.slug === slug);
const locUrl = (l) => `/locations/mortgage-broker-${l.slug}/`;
const required = (what) => `<div class="required"><strong>Content Required</strong><p>${what}</p></div>`;
const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}"/></svg>`;

// ---------- layout ----------
const NAV = [
  ['Home', '/'], ['About Us', '/about-us/'],
  ['Home Loans', '/home-loans/', ['home-loans', 'first-home-buyer-loans', 'investment-property-loans']],
  ['Refinancing', '/home-loan-refinancing/'],
  ['Business & Commercial', '/commercial-loans/', ['commercial-loans', 'business-loans']],
  ['Other Loans', '/services/', ['vehicle-equipment-finance', 'personal-loans']],
  ['Locations', '/locations/', 'locations'],
  ['Resources', '/resources/', 'resources'],
  ['Contact Us', '/contact-us/'],
];
const subLinks = (sub) => sub === 'locations' ? LOCATIONS.map((l) => [l.name, locUrl(l)])
  : sub === 'resources' ? [['Guides & Blog', '/resources/blog/'], ['FAQs', '/resources/faqs/'], ['Calculators', '/calculators/']]
  : sub.map((s) => [svc(s).nav, `/${s}/`]);

const header = (path) => `<header class="top">
<a class="brand" href="/"><img src="/img/logo.png" alt="Hardee Mortgage Solutions" width="400" height="100"></a>
<button class="burger" aria-expanded="false" aria-controls="menu"><span></span><span class="sr">Menu</span></button>
<nav id="menu" aria-label="Main"><ul>
${NAV.map(([label, href, sub]) => {
  const subs = sub ? subLinks(sub) : null;
  const current = href === path || (subs && subs.some((x) => x[1] === path));
  const link = `<a href="${href}"${href === path ? ' aria-current="page"' : current ? ' class="active"' : ''}>${esc(label)}</a>`;
  return subs ? `<li class="has-sub">${link}<button class="sub-toggle" aria-expanded="false" aria-label="Show ${esc(label)} menu"></button><ul class="sub">${subs.map(([t, h]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul></li>` : `<li>${link}</li>`;
}).join('\n')}
</ul></nav></header>`;

const footer = () => `<footer class="foot">
<div class="foot-grid">
<div><img src="/img/logo-light.png" alt="Hardee Mortgage Solutions" width="400" height="100" loading="lazy"><p>${O.strap}</p>
<p>${BIZ.locality}, ${BIZ.region} ${BIZ.postcode}<br><a href="tel:${BIZ.tel}">${BIZ.phone}</a><br><a href="mailto:${BIZ.email}">${BIZ.email}</a></p></div>
<div><h2>Loans</h2><ul>${SERVICES.map((s) => `<li><a href="/${s.slug}/">${esc(s.nav)}</a></li>`).join('')}</ul></div>
<div><h2>Service areas</h2><ul>${LOCATIONS.map((l) => `<li><a href="${locUrl(l)}">Mortgage broker ${l.name}</a></li>`).join('')}</ul></div>
<div><h2>Explore</h2><ul><li><a href="/about-us/">About Us</a></li><li><a href="/calculators/">Calculators</a></li><li><a href="/resources/">Resources</a></li><li><a href="/contact-us/">Contact Us</a></li></ul>
<h2>Follow us</h2><ul>${Object.entries(BIZ.social).map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}<li><a href="https://api.whatsapp.com/send?phone=${BIZ.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>
</div>
<p class="legal">Copyright © <span data-year>2026</span> www.hardee.com.au | All rights reserved. | <a href="/disclaimer/">Disclaimer</a> | <a href="/privacy-policy/">Privacy Policy</a></p>
</footer>`;

const business = {
  '@type': 'FinancialService', '@id': `${BIZ.url}/#business`, name: BIZ.name, url: `${BIZ.url}/`, telephone: BIZ.tel, email: BIZ.email,
  image: `${BIZ.url}/img/og.jpg`, logo: `${BIZ.url}/img/logo.png`, founder: { '@type': 'Person', name: BIZ.broker },
  address: { '@type': 'PostalAddress', addressLocality: BIZ.locality, addressRegion: BIZ.region, postalCode: BIZ.postcode, addressCountry: 'AU' },
  sameAs: Object.values(BIZ.social),
};

const pages = [];
function page({ path, title, desc, body, crumbs = [], schema = [], index = true, scripts = [], file }) {
  const url = BIZ.url + path;
  const trail = path === '/' ? [] : [['Home', '/'], ...crumbs];
  const graph = [business, ...schema];
  if (trail.length > 1) graph.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: BIZ.url + p })) });
  const crumbHtml = trail.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([n, p], i) => i === trail.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${p}">${esc(n)}</a></li>`).join('')}</ol></nav>` : '';
  const html = `<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${index ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex, follow">'}
<meta property="og:type" content="website"><meta property="og:locale" content="en_AU"><meta property="og:site_name" content="${BIZ.name}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${BIZ.url}/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icon.png"><link rel="apple-touch-icon" href="/img/icon.png">
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
${BIZ.ga4Id ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${BIZ.ga4Id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${BIZ.ga4Id}')</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="progress" aria-hidden="true"></div>
<div class="sheet">
${header(path)}
<main id="main">
${crumbHtml}
${body}
</main>
${footer()}
</div>
<div class="callbar"><a href="tel:${BIZ.tel}">Call now</a><a href="/contact-us/#enquire">Enquire Now</a></div>
<div class="toasts" role="status" aria-live="polite"></div>
<script src="/main.js" defer></script>
${scripts.map((s) => `<script src="${s}" defer></script>`).join('')}
</body>
</html>`;
  const out = join(OUT, file || join(path, 'index.html'));
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  pages.push({ path, index, title, desc });
}

// ---------- shared blocks ----------
const hero = ({ h1, text, image, alt, cta = 'Book a Consultation', home = false, h1Sub }) => `<section class="hero${home ? ' home' : ''}">
<div class="hero-media">${img(image, alt, { eager: true })}<div class="hero-copy"><h1>${h1}</h1>${h1Sub ? `<p class="hero-sub">${h1Sub}</p>` : ''}${text ? `<p>${text}</p>` : ''}</div>
<div class="notch"><a class="btn" href="/contact-us/#enquire">${cta}</a></div></div></section>`;

const banner = ({ h1, text, image, alt, cta = 'Speak to a Mortgage Broker' }) => `<section class="banner${image ? '' : ' solo'}">
<div class="banner-copy"><h1>${h1}</h1>${text ? `<p>${text}</p>` : ''}<div class="actions"><a class="btn light" href="/contact-us/#enquire">${cta}</a><a class="btn ghost" href="tel:${BIZ.tel}">${BIZ.phone}</a></div></div>
${image ? `<div class="banner-media">${img(image, alt, { eager: true })}</div>` : ''}</section>`;

const cards = (list, title, intro) => `<section class="block" data-slider>
<div class="block-head"><div><h2>${title}</h2>${intro ? `<p>${intro}</p>` : ''}</div><div class="arrows"><button type="button" data-prev aria-label="Previous services">${arrow('l')}</button><button type="button" data-next aria-label="Next services">${arrow('r')}</button></div></div>
<ul class="slider">${list.map((s, i) => `<li><a href="/${s.slug}/"><span class="shot"><span class="num">${String(i + 1).padStart(2, '0')}</span>${img(s.img, s.alt)}</span><h3>${s.card}</h3><p>${s.blurb}</p></a></li>`).join('')}</ul></section>`;

const faqs = (list, title = 'Frequently asked questions') => `<section class="block faqs"><h2>${title}</h2><div>${list.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>`;

const steps = () => `<section class="block"><h2>How it works</h2><ol class="steps">
<li><h3>Enquire</h3><p>Call, email or send the enquiry form and tell us what you want to achieve.</p></li>
<li><h3>Discuss</h3><p>We talk through your objectives and financial situation.</p></li>
<li><h3>Compare</h3><p>We search for options suited to your needs from our lending network.</p></li>
<li><h3>Apply</h3><p>We help you prepare and lodge the application with your chosen lender.</p></li></ol></section>`;

const quotes = () => `<section class="block" data-slider><div class="block-head"><div><h2>What our clients say</h2><p>${O.reviewsIntro}</p></div><div class="arrows"><button type="button" data-prev aria-label="Previous reviews">${arrow('l')}</button><button type="button" data-next aria-label="Next reviews">${arrow('r')}</button></div></div>
<ul class="slider quotes">${testimonials.map((t) => `<li><figure><blockquote>${esc(t.quote)}</blockquote><figcaption>${t.photo ? `<img src="/img/${t.photo}.jpg" alt="${t.name}" width="112" height="112" loading="lazy">` : `<span class="avatar" aria-hidden="true">${t.name[0]}</span>`}${t.name}</figcaption></figure></li>`).join('')}</ul></section>`;

const cta = (h = 'Discuss your loan requirements') => `<section class="cta"><div><h2>${h}</h2><p>${O.contactIntro}</p></div><div class="actions"><a class="btn light" href="/contact-us/#enquire">Enquire Now</a><a class="btn ghost" href="tel:${BIZ.tel}">Call ${BIZ.phone}</a></div></section>`;

const LOAN_TYPES = [...SERVICES.map((s) => s.nav), 'Other'];
const form = (preset = '') => `<form class="enquiry" action="/contact.php" method="post" novalidate id="enquire">
<div class="row"><label>Full name *<input name="name" autocomplete="name" placeholder="e.g. Alex Taylor" required maxlength="80"></label>
<label>Phone *<input name="phone" type="tel" autocomplete="tel" placeholder="e.g. 0400 000 000" required maxlength="20"></label></div>
<div class="row"><label>Email *<input name="email" type="email" autocomplete="email" placeholder="e.g. name@example.com" required maxlength="120"></label>
<label>Subject *<select name="subject" required><option value="">Select a loan type</option>${LOAN_TYPES.map((t) => `<option${t === preset ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label></div>
<label>Message<textarea name="message" rows="4" placeholder="Tell us briefly what you need, e.g. amount, purpose and timing. Please do not include account or tax file numbers." maxlength="2000"></textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" placeholder="Leave blank"></label>
<label class="check"><input type="checkbox" name="consent" value="yes" required><span>I agree to Hardee Mortgage Solutions using these details to respond to my enquiry, as described in the <a href="/privacy-policy/">Privacy Policy</a>. *</span></label>
<button class="btn" type="submit">Consult today</button></form>`;

const aside = (preset) => `<aside class="side"><h2>Request a finance consultation</h2><p>${BIZ.broker}<br><a href="tel:${BIZ.tel}">${BIZ.phone}</a><br><a href="mailto:${BIZ.email}">${BIZ.email}</a></p>
<a class="btn" href="/contact-us/?subject=${encodeURIComponent(preset || '')}#enquire">Enquire Now</a><p class="small">Normal lending criteria apply. <a href="/disclaimer/">Disclaimer</a></p></aside>`;

const prose = (sections) => sections.map(([h, ps]) => `<h2>${h}</h2>${ps ? ps.map((p) => `<p>${p}</p>`).join('') : required('Current government first home buyer schemes, eligibility rules and the ones Hardee assists with.')}`).join('\n');

// ---------- pages ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('static', OUT, { recursive: true });
cpSync('src/styles.css', join(OUT, 'styles.css'));
cpSync('src/main.js', join(OUT, 'main.js'));
cpSync('src/calc.js', join(OUT, 'calc.js'));
cpSync('src/server', OUT, { recursive: true });

// Home
const tiles = [
  ['first-home-buyer-loans', 'home-loan', 'First Home Buyers'], ['home-loan-refinancing', 'personal-loan', 'Refinancing'],
  ['commercial-loans', 'commercial-loan', 'Commercial Finance'], ['vehicle-equipment-finance', 'equipment-loan', 'Equipment Finance'],
];
page({
  path: '/', title: 'Mortgage Broker South West Sydney | Hardee Mortgage Solutions',
  desc: 'Looking for a mortgage broker in South West Sydney? Explore home loans, refinancing and finance solutions with Hardee Mortgage Solutions.',
  schema: [{ '@type': 'WebSite', url: `${BIZ.url}/`, name: BIZ.name }],
  body: `${hero({ home: true, h1: O.tagline.replace(' to ', '<br>to '), h1Sub: 'Mortgage broker in South West Sydney', text: O.strap, image: 'hero', alt: 'Handing over the keys to a new home with a handshake', cta: 'Book a Free Consultation' })}
<section class="block about"><div><h2>About Hardee Mortgage Solutions</h2><p>${O.about[0]}</p><p>${O.about[1]}</p><a class="text-link" href="/about-us/">More about us</a></div>
<dl class="stats"><div><dt>30+</dt><dd>Lending institutions in our network</dd></div><div><dt>${SERVICES.length}</dt><dd>Finance services</dd></div><div><dt>4</dt><dd>Loan calculators</dd></div><div><dt>${testimonials.length}</dt><dd>Client reviews to read</dd></div></dl></section>
${cards(SERVICES, 'Services we provide', O.servicesIntro)}
<section class="block bento">
<div class="bento-text"><h2>Loan solutions for<br>every goal</h2><p>${O.about[2]}</p></div>
${tiles.map(([slug, image, label], i) => `<a class="tile t${i + 1}" href="/${slug}/">${img(image, svc(slug).alt)}<span>${label}</span></a>`).join('')}
<a class="btn outline more" href="/services/">See All Services</a></section>
<section class="block split"><div><h2>Why choose Hardee</h2><p>${O.about[3]}</p></div><ul class="ticks"><li>A network of 30+ trustworthy lending institutions</li><li>Guidance that is ethical and suits your objectives and financial situation</li><li>Offers searched for around your needs and circumstances</li><li>A lifelong client relationship, with future needs taken into account</li></ul></section>
${steps()}
${quotes()}
<section class="block"><h2>Where we help</h2><p>Based in ${BIZ.locality}, serving South-West Sydney and wider Sydney.</p><ul class="chips">${LOCATIONS.map((l) => `<li><a href="${locUrl(l)}">${l.name}</a></li>`).join('')}</ul></section>
${faqs(GENERAL_FAQS)}
${cta()}`,
});

// About
page({
  path: '/about-us/', crumbs: [['About Us', '/about-us/']], title: 'About Hardee Mortgage Solutions | Denham Court NSW',
  desc: 'Meet Hardee Mortgage Solutions, a Sydney finance company founded by Jay Arumugam, serving Denham Court and South-West Sydney.',
  body: `${banner({ h1: 'About us', text: `${BIZ.name}, mortgage broker in ${BIZ.locality}`, image: 'commercial-loan', alt: 'Discussing loan documents with a client' })}
<div class="columns"><article class="prose"><h2>${BIZ.name}</h2>${O.about.map((p) => `<p>${p}</p>`).join('')}
<h2>Meet your mortgage broker</h2><p><strong>${BIZ.broker}</strong>, founder.</p>
${required('Approved biography, qualifications, industry memberships, Australian Credit Licence / Credit Representative number and a photograph of Jay Arumugam.')}
<h2>Our lending approach</h2><p>We start with your objectives and financial situation, search for options suited to them, and help you through the application.</p></article>${aside()}</div>
${steps()}${quotes()}${cta('Book a consultation')}`,
});

// Services index
page({
  path: '/services/', crumbs: [['Services', '/services/']], title: 'Loan and Finance Services | Hardee Mortgage Solutions',
  desc: 'Home, first home buyer, refinancing, investment, commercial, business, vehicle, equipment and personal loan services from Hardee Mortgage Solutions.',
  body: `${banner({ h1: 'Services', text: O.servicesIntro, image: 'business-loan', alt: 'Finance services' })}
<section class="block"><h2>Choose a loan type</h2><ul class="grid">${SERVICES.map((s, i) => `<li><a href="/${s.slug}/"><span class="shot"><span class="num">${String(i + 1).padStart(2, '0')}</span>${img(s.img, s.alt)}</span><h3>${s.card}</h3><p>${s.blurb}</p></a></li>`).join('')}</ul></section>${cta()}`,
});

// Service pages
for (const s of SERVICES) {
  page({
    path: `/${s.slug}/`, crumbs: [['Services', '/services/'], [s.nav, `/${s.slug}/`]], title: s.title, desc: s.desc,
    schema: [{ '@type': 'Service', name: s.nav, serviceType: s.card, provider: { '@id': `${BIZ.url}/#business` }, areaServed: 'New South Wales', url: `${BIZ.url}/${s.slug}/` }],
    body: `${banner({ h1: s.h1, text: s.lead, image: s.img, alt: s.alt })}
<div class="columns"><article class="prose">${prose([...s.original, ...s.added])}
${s.img2 ? img(s.img2, 'Business equipment finance', { cls: 'inline' }) : ''}
<p>Ready to talk? <a href="/contact-us/?subject=${encodeURIComponent(s.nav)}#enquire">Discuss your loan requirements</a> or see our <a href="/calculators/">loan calculators</a>.</p></article>${aside(s.nav)}</div>
${faqs(s.faqs)}
<section class="block"><h2>Related services</h2><ul class="grid three">${s.related.map(svc).map((r) => `<li><a href="/${r.slug}/"><span class="shot">${img(r.img, r.alt)}</span><h3>${r.card}</h3><p>${r.blurb}</p></a></li>`).join('')}</ul></section>
${cta()}`,
  });
}

// Unverified services
for (const p of PENDING) {
  page({
    path: `/${p.slug}/`, index: false, crumbs: [[p.name, `/${p.slug}/`]], title: `${p.name} | ${BIZ.name}`, desc: `${p.name}: contact ${BIZ.name} to ask whether we can assist.`,
    body: `${banner({ h1: p.name, text: 'Please contact us to ask whether we can assist with this type of finance.' })}
<div class="columns"><article class="prose">${required(p.needs)}<p>Nothing on this page is financial, tax or legal advice, and no eligibility or approval is implied.</p></article>${aside('Other')}</div>`,
  });
}

// Locations
page({
  path: '/locations/', crumbs: [['Locations', '/locations/']], title: 'Service Areas in South-West Sydney | Hardee Mortgage Solutions',
  desc: 'Mortgage broker service areas: Denham Court, Liverpool, Campbelltown, Leppington, Ingleburn, Edmondson Park, Camden and Sydney.',
  body: `${banner({ h1: 'Locations we serve', text: `Based in ${BIZ.locality}, helping borrowers across South-West Sydney.` })}
<section class="block"><h2>Find your area</h2><ul class="boxes">${LOCATIONS.map((l) => `<li><a href="${locUrl(l)}"><h3>Mortgage broker ${l.name}</h3><p>${l.intro[0]}</p></a></li>`).join('')}</ul></section>${cta()}`,
});
for (const l of LOCATIONS) {
  const path = locUrl(l);
  const title = `Mortgage Broker ${l.name} | Hardee Mortgage Solutions`;
  page({
    path, crumbs: [['Locations', '/locations/'], [l.name, path]], title,
    desc: `Mortgage broker for ${l.name}: ${l.focus.map((f) => svc(f).nav.toLowerCase()).join(', ')}. Enquire with Hardee Mortgage Solutions.`,
    body: `${banner({ h1: `Mortgage Broker ${l.name}`, text: l.slug === 'denham-court' ? 'Your local mortgage and finance broker.' : `Mortgage and finance assistance for ${l.name} borrowers.` })}
<div class="columns"><article class="prose"><h2>Home and finance loans in ${l.name}</h2>${l.intro.map((p) => `<p>${p}</p>`).join('')}
<h2>Loans often discussed here</h2><ul>${l.focus.map((f) => `<li><a href="/${f}/">${svc(f).nav}</a> — ${svc(f).blurb}</li>`).join('')}</ul>
<h2>How to work with us from ${l.name}</h2><p>Start with a call to ${BIZ.broker} on <a href="tel:${BIZ.tel}">${BIZ.phone}</a>, an email or the enquiry form. Our address is in ${BIZ.locality}${l.slug === 'denham-court' ? '' : `; we do not have an office in ${l.name}`}.</p>
${required(`Local detail for ${l.name}: meeting options, local client examples (with permission) and local questions you are often asked.`)}
<h2>Nearby areas</h2><p>${l.near.map((n) => { const m = LOCATIONS.find((x) => x.name === n); return m ? `<a href="${locUrl(m)}">${n}</a>` : n; }).join(', ')}</p></article>${aside()}</div>${cta(`Speak to a broker about your ${l.name} plans`)}`,
  });
}

// Calculators
const num = (name, label, value, min, max, step, hint) => `<label>${label}<input type="number" inputmode="decimal" name="${name}" value="${value}" min="${min}" max="${max}" step="${step}" placeholder="${hint}" required></label>`;
const rateField = num('rate', 'Interest rate (% p.a.)', '6', 0, 30, 0.01, 'e.g. 6.00');
const CALCS = [
  ['loan-repayment-calculator', 'Loan Repayment Calculator', 'repayment', 'Estimate repayments and view the amortisation schedule.',
    num('amount', 'Loan amount ($)', '500000', 1000, 20000000, 1000, 'e.g. 500000') + rateField + num('years', 'Loan term (years)', '30', 1, 40, 1, 'e.g. 30') + '<label>Repayment frequency<select name="freq"><option value="12">Monthly</option><option value="26">Fortnightly</option><option value="52">Weekly</option></select></label>'],
  ['extra-repayment-calculator', 'Extra Repayment Calculator', 'extra', 'See how paying extra could change your term and interest.',
    num('amount', 'Loan amount ($)', '500000', 1000, 20000000, 1000, 'e.g. 500000') + rateField + num('years', 'Loan term (years)', '30', 1, 40, 1, 'e.g. 30') + num('extra', 'Extra per month ($)', '200', 0, 100000, 10, 'e.g. 200')],
  ['borrowing-capacity', 'How much can I borrow? Borrowing Capacity', 'borrow', 'A rough illustration based on your income and commitments.',
    num('income', 'Monthly take-home income ($)', '8000', 0, 1000000, 100, 'e.g. 8000') + num('expenses', 'Monthly living expenses ($)', '3500', 0, 1000000, 100, 'e.g. 3500') + num('debts', 'Other monthly debt repayments ($)', '0', 0, 1000000, 50, 'e.g. 400') + rateField + num('years', 'Loan term (years)', '30', 1, 40, 1, 'e.g. 30')],
  ['reverse-mortgage-calculator', 'Reverse Mortgage Calculator', 'reverse', 'Illustrates how a balance grows when interest is added and no repayments are made.',
    num('amount', 'Amount borrowed ($)', '100000', 1000, 5000000, 1000, 'e.g. 100000') + num('value', 'Property value today ($)', '900000', 10000, 50000000, 10000, 'e.g. 900000') + rateField + num('growth', 'Property value change (% p.a.)', '3', -10, 15, 0.1, 'e.g. 3') + num('years', 'Years', '10', 1, 40, 1, 'e.g. 10')],
];
const calcCards = () => `<ul class="boxes">${CALCS.map(([slug, name, , blurb]) => `<li><a href="/calculators/${slug}/"><h3>${name}</h3><p>${blurb}</p></a></li>`).join('')}</ul>`;
page({
  path: '/calculators/', crumbs: [['Calculators', '/calculators/']], title: 'Home Loan Calculators | Hardee Mortgage Solutions',
  desc: 'Loan repayment, extra repayment, borrowing capacity and reverse mortgage calculators. Estimates only.',
  body: `${banner({ h1: 'Calculators', text: 'Quick, illustrative estimates before you talk to us.' })}<section class="block"><h2>Choose a calculator</h2>${calcCards()}</section>${cta()}`,
});
for (const [slug, name, kind, blurb, fields] of CALCS) {
  const path = `/calculators/${slug}/`;
  page({
    path, crumbs: [['Calculators', '/calculators/'], [name, path]], title: `${name} | Hardee`, desc: `${name} from Hardee Mortgage Solutions. ${blurb} Estimates only.`, scripts: ['/calc.js'],
    body: `${banner({ h1: name, text: blurb })}
<section class="block calc" data-calc="${kind}"><form class="enquiry" novalidate>${fields}<button class="btn" type="submit">Calculate</button></form>
<div class="result" aria-live="polite"><div class="skeleton"></div></div></section>
${kind === 'repayment' ? `<section class="block schedule"><h2>Loan amortisation schedule</h2>
<div class="filters"><label>View<select data-f="view"><option value="year">Yearly</option><option value="month">Monthly</option></select></label>
<label>From year<input type="number" data-f="from" min="1" placeholder="e.g. 1"></label><label>To year<input type="number" data-f="to" min="1" placeholder="e.g. 10"></label>
<label>Rows per page<select data-f="size"><option>10</option><option>25</option><option>50</option></select></label></div>
<div class="table-wrap"><table><thead><tr><th>Period</th><th>Repaid</th><th>Principal</th><th>Interest</th><th>Balance</th></tr></thead><tbody></tbody></table></div>
<div class="pager"><button type="button" class="btn outline" data-page="-1">Previous</button><span></span><button type="button" class="btn outline" data-page="1">Next</button></div></section>` : ''}
<section class="block prose"><h2>Calculator Disclaimer</h2><p>The repayment amount shown using this calculator is an estimate, based on information you have provided. It is provided for illustrative purposes only and actual repayment amounts may vary. To find out actual repayment amounts, contact us. This calculation does not constitute a quote, loan approval, agreement or advice by ${BIZ.name}. It does not take into account your personal or financial circumstances.</p></section>
<section class="block"><h2>More calculators</h2>${calcCards()}</section>${cta('Contact us now for a quote')}`,
  });
}

// Resources
const draftNote = ARTICLES_APPROVED ? '' : '<p class="draft">Draft guide pending review. General information only, not personal advice.</p>';
const catName = (c) => CATEGORIES.find((x) => x[0] === c)[1];
const articleList = (list) => `<ul class="boxes posts">${list.map((p) => `<li data-cat="${p.cat}" data-service="${p.service}"><a href="/resources/blog/${p.slug}/"><span class="tag">${catName(p.cat)}</span><h3>${p.title}</h3><p>${p.sections[0][1]}</p></a></li>`).join('')}</ul>`;
page({
  path: '/resources/', crumbs: [['Resources', '/resources/']], title: 'Home Loan and Finance Resources | Hardee Mortgage Solutions',
  desc: 'Guides, FAQs and calculators for home loans, first home buyers, refinancing, investment, business and equipment finance.',
  body: `${banner({ h1: 'Resources', text: 'Plain-English guides to help you prepare.' })}
<section class="block"><h2>Browse by topic</h2><ul class="boxes">${CATEGORIES.map(([slug, name]) => `<li><a href="/resources/${slug}/"><h3>${name}</h3><p>${ARTICLES.filter((p) => p.cat === slug).length} guides</p></a></li>`).join('')}
<li><a href="/resources/faqs/"><h3>FAQs and Loan Guides</h3><p>Answers to common questions</p></a></li><li><a href="/resources/blog/"><h3>Blog</h3><p>All ${ARTICLES.length} articles</p></a></li><li><a href="/calculators/"><h3>Calculators</h3><p>Four loan calculators</p></a></li></ul></section>${cta()}`,
});
for (const [slug, name] of CATEGORIES) {
  const list = ARTICLES.filter((p) => p.cat === slug);
  const path = `/resources/${slug}/`;
  page({
    path, index: ARTICLES_APPROVED, crumbs: [['Resources', '/resources/'], [name, path]], title: `${name} | Hardee Mortgage Solutions`, desc: `${name}: articles from Hardee Mortgage Solutions.`,
    body: `${banner({ h1: name })}<section class="block"><h2>Articles</h2>${articleList(list)}</section>${cta()}`,
  });
}
page({
  path: '/resources/blog/', crumbs: [['Resources', '/resources/'], ['Blog', '/resources/blog/']], title: 'Mortgage and Finance Blog | Hardee Mortgage Solutions',
  desc: 'Articles on home loans, pre-approval, refinancing, equity, investment and business finance in Australia.',
  body: `${banner({ h1: 'Blog', text: 'Guides to home, investment and business finance.' })}
<section class="block" data-blog><h2>All articles</h2><div class="filters">
<label>Search<input type="search" data-b="q" placeholder="e.g. deposit, refinance"></label>
<label>Topic<select data-b="cat"><option value="">All topics</option>${CATEGORIES.map(([s, n]) => `<option value="${s}">${n}</option>`).join('')}</select></label>
<label>Loan type<select data-b="service"><option value="">All loan types</option>${SERVICES.filter((s) => ARTICLES.some((p) => p.service === s.slug)).map((s) => `<option value="${s.slug}">${s.nav}</option>`).join('')}</select></label>
<label>Sort<select data-b="sort"><option value="">Recommended</option><option value="az">Title A–Z</option><option value="za">Title Z–A</option></select></label></div>
${articleList(ARTICLES)}<p class="empty" hidden>No articles match those filters.</p>
<div class="pager"><button type="button" class="btn outline" data-page="-1">Previous</button><span></span><button type="button" class="btn outline" data-page="1">Next</button></div></section>${cta()}`,
});
for (const p of ARTICLES) {
  const path = `/resources/blog/${p.slug}/`;
  page({
    path, index: ARTICLES_APPROVED, crumbs: [['Resources', '/resources/'], ['Blog', '/resources/blog/'], [p.title, path]],
    title: `${p.title} | Hardee`, desc: p.sections[0][1].slice(0, 155),
    schema: [{ '@type': 'Article', headline: p.title, publisher: { '@id': `${BIZ.url}/#business` }, mainEntityOfPage: BIZ.url + path }],
    body: `${banner({ h1: p.title, text: catName(p.cat) })}
<div class="columns"><article class="prose">${draftNote}${p.sections.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('')}
<p>Read more about <a href="/${p.service}/">${svc(p.service).nav}</a> or <a href="/contact-us/#enquire">speak to a mortgage broker</a>.</p></article>${aside(svc(p.service).nav)}</div>
<section class="block"><h2>More reading</h2>${articleList(ARTICLES.filter((x) => x !== p).sort((x, y) => (y.cat === p.cat) - (x.cat === p.cat)).slice(0, 3))}</section>`,
  });
}
page({
  path: '/resources/faqs/', crumbs: [['Resources', '/resources/'], ['FAQs', '/resources/faqs/']], title: 'Loan FAQs | Hardee Mortgage Solutions',
  desc: 'Answers to common questions about mortgage brokers, home loans, refinancing, investment, business and personal finance.',
  body: `${banner({ h1: 'FAQs and loan guides' })}${faqs(GENERAL_FAQS, 'Getting started')}${SERVICES.map((s) => faqs(s.faqs, s.nav)).join('')}${cta()}`,
});

// Contact
page({
  path: '/contact-us/', crumbs: [['Contact Us', '/contact-us/']], title: 'Contact Mortgage Broker Denham Court | Hardee',
  desc: `Contact Jay Arumugam at Hardee Mortgage Solutions, Denham Court NSW 2565. Call ${BIZ.phone}, email or send an enquiry.`,
  body: `${banner({ h1: 'Contact', text: O.contactIntro, cta: 'Send an enquiry' })}
<div class="columns contact"><section><h2>Send an enquiry</h2>${form()}</section>
<aside class="side"><h2>Head office address</h2><p>${BIZ.locality}, ${BIZ.region} ${BIZ.postcode}, Australia.</p>
<h2>Contact us</h2><p>${BIZ.broker}<br><a href="tel:${BIZ.tel}">${BIZ.phone}</a></p>
<h2>Mail for information</h2><p><a href="mailto:${BIZ.email}">${BIZ.email}</a></p>
<h2>Business hours</h2>${required('Confirmed opening hours (the current site shows conflicting hours).')}
<p><a class="btn outline" href="https://api.whatsapp.com/send?phone=${BIZ.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></p></aside></div>
<section class="block"><h2>Map and directions</h2><div class="map" data-map="https://www.google.com/maps?q=${encodeURIComponent(`${BIZ.locality} ${BIZ.region} ${BIZ.postcode}`)}&output=embed"><button type="button" class="btn outline">Load map of ${BIZ.locality}</button></div>
<p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${BIZ.locality} ${BIZ.region} ${BIZ.postcode}`)}" target="_blank" rel="noopener">Open in Google Maps</a></p></section>`,
});

page({
  path: '/disclaimer/', crumbs: [['Disclaimer', '/disclaimer/']], title: 'Disclaimer | Hardee Mortgage Solutions', desc: 'Website disclaimer for Hardee Mortgage Solutions.',
  body: `${banner({ h1: 'Disclaimer' })}<section class="block prose"><p>${O.disclaimer}</p></section>`,
});
page({
  path: '/privacy-policy/', crumbs: [['Privacy Policy', '/privacy-policy/']], title: 'Privacy Policy | Hardee Mortgage Solutions', desc: 'How Hardee Mortgage Solutions handles personal information.',
  body: `${banner({ h1: 'Privacy Policy', text: 'Effective date: August 2021' })}<section class="block"><p><a class="btn outline" href="/HARDEE-Privacy-Policy.pdf">Download the PDF</a></p>
<object class="pdf" data="/HARDEE-Privacy-Policy.pdf" type="application/pdf" aria-label="Privacy Policy document"><p>Your browser cannot show the document here. <a href="/HARDEE-Privacy-Policy.pdf">Open the Privacy Policy (PDF)</a>.</p></object></section>`,
});
page({
  path: '/404.html', file: '404.html', index: false, title: 'Page not found | Hardee Mortgage Solutions', desc: 'The page you were looking for could not be found.',
  body: `${banner({ h1: 'Page not found', text: 'That page has moved or no longer exists.' })}<section class="block"><ul class="chips"><li><a href="/">Home</a></li><li><a href="/services/">Services</a></li><li><a href="/contact-us/">Contact</a></li></ul></section>`,
});

// ---------- SEO files ----------
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => p.index).map((p) => `<url><loc>${BIZ.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${BIZ.url}/sitemap.xml\n`);

// Old URL -> new URL (Apache).
export const REDIRECTS = {
  'about': '/about-us/', 'contact': '/contact-us/', 'service': '/services/',
  'service/home-loan': '/home-loans/', 'service/construction-loan': '/home-loans/', 'service/bridging-loan': '/home-loans/',
  'service/personal-loan': '/personal-loans/', 'service/fixed-rate-personal-loan': '/personal-loans/',
  'service/car-loan': '/vehicle-equipment-finance/', 'service/standard-loan': '/vehicle-equipment-finance/',
  'service/equipment-loan': '/vehicle-equipment-finance/', 'service/asset-lease': '/vehicle-equipment-finance/',
  'service/business-loan': '/business-loans/', 'service/business-term-loans': '/business-loans/', 'service/business-line-of-credit': '/business-loans/',
  'service/commercial-loan': '/commercial-loans/', 'service/how-do-i-get-a-commercial-loan': '/commercial-loans/', 'service/reason-for-getting-a-commercial-loan': '/commercial-loans/',
  'service/loan-repayment-calculator': '/calculators/loan-repayment-calculator/', 'service/extra-repayment-calculator': '/calculators/extra-repayment-calculator/',
  'service/borrowing-capacity': '/calculators/borrowing-capacity/', 'service/reverse-mortgage-calculator': '/calculators/reverse-mortgage-calculator/',
  'wp-content/uploads/2025/07/HARDEE-Privacy-Policy.pdf': '/HARDEE-Privacy-Policy.pdf',
};
writeFileSync(join(OUT, '.htaccess'), `ErrorDocument 404 /404.html
Options -Indexes
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
${Object.entries(REDIRECTS).map(([from, to]) => `RewriteRule ^${from.replace(/\./g, '\\.')}/?$ ${to} [L,R=301]`).join('\n')}
# Theme demo content that is intentionally gone
RewriteRule ^(shop|product|product-category|portfolio|portfolio-category|author|services-v-1|team-details)(/|$) - [G,L]
`);
console.log(`Built ${pages.length} pages (${pages.filter((p) => p.index).length} indexable) into ${OUT}/`);
