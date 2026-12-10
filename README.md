# Hardee Mortgage Solutions website

    node build.mjs         # build into dist/
    node scripts/serve.mjs # preview at http://localhost:4173 (form does not send email locally)
    node scripts/check.mjs # links, SEO basics, placeholders, original-wording check

Copy: `src/content.mjs`. Templates: `build.mjs`. Style: `src/styles.css`. Images: `scripts/images.ps1`.

## Going live
1. Back up the existing WordPress site.
2. Upload the contents of `dist/` (including `.htaccess`) to the web root. Needs Apache with PHP.
3. **Send a real test enquiry** and confirm it reaches jay@hardee.com.au (check spam). `contact.php` sends from
   website@hardee.com.au; SPF/DKIM must allow the server, or switch to SMTP.
4. Add the GA4 ID (`BIZ.ga4Id`) and rebuild. Events: phone_click, email_click, whatsapp_click, generate_lead.
   Update the privacy wording if analytics is enabled.
5. Submit sitemap.xml in Search Console; update the Google Business Profile.

No online booking tool exists yet, so "Book a Consultation" opens the enquiry form.
Resolve the items in CONTENT-MAP.md before launch.
