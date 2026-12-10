# Content map and items for client approval

Source: https://www.hardee.com.au/ captured 10 Dec 2026 (see `source/`).

## 1. Old URL to new page (301 redirects are in `dist/.htaccess`)

| Existing page | New page |
|---|---|
| / | / |
| /about/ | /about-us/ |
| /services/ | /services/ |
| /contact/ | /contact-us/ |
| /disclaimer/ | /disclaimer/ |
| Privacy Policy PDF | /privacy-policy/ (same PDF) |
| /service/home-loan/, construction-loan/, bridging-loan/ | /home-loans/ |
| /service/personal-loan/, fixed-rate-personal-loan/ | /personal-loans/ |
| /service/car-loan/, standard-loan/, equipment-loan/, asset-lease/ | /vehicle-equipment-finance/ |
| /service/business-loan/, business-term-loans/, business-line-of-credit/ | /business-loans/ |
| /service/commercial-loan/, how-do-i-get-…, reason-for-getting-… | /commercial-loans/ |
| /calculators/ and /service/*-calculator/, borrowing-capacity/ | /calculators/… |
| /shop/, /product/, /portfolio/, /author/ | removed (410) |

New pages: first home buyers, refinancing, investment loans, 8 locations, resources, 12 articles, FAQs, 3 holding pages.

## 2. Original wording kept word for word
About text (4 paragraphs), tagline, strap line, service lists and descriptions, 10 testimonials, disclaimer,
privacy policy, contact details. These live in `ORIGINAL` in `src/content.mjs` and `src/testimonials.json`;
`node scripts/check.mjs` verifies them.

Typos preserved on purpose. Approve fixing them:
- "solve your prolems" (contact line, shown in every call-to-action panel)
- "To get commercial loan you will need to have a good reason and financial to back it"
- Several testimonials (e.g. "herdee", "legent", "morgage", "great full"). These are client quotes.

## 3. Left out: theme demo content on the live site (please remove it there too)
- Awards ("Best Business Award '19" etc.), team members (Gwen Johnson, Thomas Olsen, Manny Maceda, James Allen)
- Statistics ("105 team members", "215", "310", "50%", "75%"), partner logos, portfolio "case studies"
- "20 years' senior experience… government…", "global stakeholder relations consultancy", "25 years… retailer"
- Lorem ipsum FAQs, "380 St Kilda Road, Melbourne", "(210) 123-451", clothing/tool shop

## 4. New copy that needs approval
Everything outside `ORIGINAL`: headings, meta titles/descriptions, "How it works", service supporting sections,
all FAQs, location page text, the 12 draft articles, form consent wording.
Articles are noindex with a "draft" notice until `ARTICLES_APPROVED = true` in `src/content.mjs`.

## 5. Content Required (visible dashed boxes on the site)
- About: Jay's biography, qualifications, memberships, ACL / Credit Representative number, photo
- **Credit licence details and Credit Guide** (confirm legal requirements before launch)
- Business hours (live site shows both "Mon–Sat 8am–5pm" and a demo "10am–5pm")
- First home buyer page: current government schemes
- 8 location pages: genuine local detail
- NDIS, SMSF, expat pages: confirm the service exists (currently noindex, not in navigation or sitemap)

## 6. Please confirm
- WhatsApp uses 61469028212 but the phone is +61 402 034 287. Which is right?
- Street address, if one should be public (only suburb/state/postcode is published today)
- Testimonial and photo permission
- The old "reverse mortgage calculator" only calculated repayments with preset rates. It now shows balance growth.
  Is reverse mortgage a service you offer? If not, remove the page.
- Calculators no longer use preset "credit rating" interest rates; the visitor enters the rate.
- More photography: the current set is small, so some images repeat.
