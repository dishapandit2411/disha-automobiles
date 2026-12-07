# Disha Automobiles – Authorised Atul Dealer website

Pure HTML5 + CSS3 + vanilla JavaScript. No frameworks, no build step.

```
disha-automobiles/
├── index.html        page content (hero, contact strip, vehicles, why Disha, offers)
├── css/style.css     all styles + responsive breakpoints (1100 / 960 / 640 / 480 px)
├── js/script.js      SITE_CONFIG + common header/footer + all behaviour
└── assets/images/    optional: put local images here if you prefer not to hotlink
```

## 1. Run it locally

**Option A – just open it:** double-click `index.html`. Everything works from `file://`.

**Option B – local server (recommended, closest to a real host):**

```bash
cd disha-automobiles
python3 -m http.server 8080        # or: npx serve .
```
Then open http://localhost:8080 in your browser. Press Ctrl+C to stop.

To go live, upload the whole folder as-is to any static host (Netlify, Vercel, GitHub Pages, Hostinger, cPanel, etc.).

## 2. Replace the image URLs (one place only)

Open `js/script.js`. At the very top is `SITE_CONFIG.images`:

```js
images: {
  showroomHero:     "assets/images/showroom.jpeg",
  passengerVehicle: "https://atulauto.co.in/.../GEM-PAXX-DIESEL-Black.png", // Gem Paxx Diesel
  cargoVehicle:     "https://atulauto.co.in/.../GEM-CARGO-DIESEL-Blue.png",  // Gem Cargo Diesel
  electricVehicle:  "https://atulauto.co.in/.../2-4.png",                    // Energie
  otherVehicle:     "https://atulauto.co.in/.../1.png",                      // Rik
  bookingOffer:     "PASTE_IMAGE_URL",
  referralOffer:    "PASTE_IMAGE_URL"
}
```

Replace each `"PASTE_IMAGE_URL"` with the full link, keeping the quotes, e.g.
`showroomHero: "https://example.com/disha-showroom-open.jpg",`

- Links must start with `https://` (a local path like `assets/images/hero.jpg` also works).
- Use **direct image links** (ending in .jpg / .png / .webp / .svg). A Google Drive or Google Photos "share" page is not an image link.
- Nothing in the HTML or CSS needs changing. Every `<img data-img="...">` is filled from this list.
- If a value is left as `PASTE_IMAGE_URL`, or a link is broken, the site automatically shows built-in illustrated artwork instead, so the layout never breaks. (Open the browser console to see a warning naming any image that failed.)

The Disha and Atul logos are inline SVG (the `logo-disha` and `logo-atul` symbols in the icon sprite at the top of `index.html`), so they are not image URLs.

All 13 Atul model image links are kept in `SITE_CONFIG.atulModelImages` for reference.

**Hosting the vehicle images yourself (recommended):** the vehicle cards currently load straight from atulauto.co.in. If that site ever moves or blocks the files, the cards fall back to the built-in drawings. To make them permanent, download the images into `assets/images/` and point the config at the local files, for example:

```bash
cd disha-automobiles/assets/images
curl -L -o gem-paxx-diesel.png https://atulauto.co.in/wp-content/uploads/2024/10/GEM-PAXX-DIESEL-Black.png
curl -L -o gem-cargo-diesel.png https://atulauto.co.in/wp-content/uploads/2024/10/GEM-CARGO-DIESEL-Blue.png
curl -L -o energie.png https://atulauto.co.in/wp-content/uploads/2024/10/2-4.png
curl -L -o rik.png https://atulauto.co.in/wp-content/uploads/2024/10/1.png
```
(`curl` is built into Windows 10/11, macOS and Linux; or open each link and use "Save image as".) Then set, e.g., `passengerVehicle: "assets/images/gem-paxx-diesel.png"`.

Recommended sizes: hero showroom photo landscape about 1600×1067 (16:9) with shutters open; vehicle photos on a white or transparent background about 800×500; offer visuals square, about 500×500.

## 3. Other settings in SITE_CONFIG

| Setting | What it controls |
|---|---|
| `business.phones`, `business.email` | Contact strip, footer, tel: and mailto: links |
| `business.googleMapsUrl` | Every "Visit Showroom" link, opens https://maps.app.goo.gl/25UfXe15RYF6srKG7 in a new tab |
| `whatsapp.number` | wa.me business number (`917295817994`) |
| `whatsapp.messages` | Prefilled texts: general, booking, referral, referralShare, per-vehicle |
| `social.facebook / instagram / youtube` | Footer icons. Currently search links; **paste your real page URLs**. Clear a value (`""`) to hide that icon. |
| `nav` | Header menu. Only Home for now. |
| `vehicles` | The four vehicle cards (title, text, image key) |

## 4. Reusing the header and footer on a new page

The header and footer are rendered by `renderSiteHeader()` / `renderSiteFooter()` in `script.js`, so they stay identical on every page. A new page only needs:

```html
<link rel="stylesheet" href="css/style.css">
...
<header id="siteHeader" class="site-header" data-active-page="vehicles"></header>
<main>…page content…</main>
<footer id="siteFooter" class="site-footer"></footer>
<script src="js/script.js"></script>
```
Copy the `<svg class="sprite">…</svg>` icon block from `index.html` too, then add the page to `SITE_CONFIG.nav`, e.g. `{ id: "vehicles", label: "Vehicles", href: "vehicles.html" }`.

## 5. Link and feature checklist

| Item | Target | Status |
|---|---|---|
| Header "Chat on WhatsApp" | `wa.me/917295817994` + general message | ✅ |
| Floating WhatsApp button (tablet/mobile) | same | ✅ |
| "Customer Support – Always With You" | same | ✅ |
| Why Disha "Talk to Us" | same | ✅ |
| Footer "Chat on WhatsApp" | same | ✅ |
| 4 vehicle cards "Enquire on WhatsApp" | business number + message naming the category | ✅ |
| Booking offer "Ask on WhatsApp" | business number + booking message | ✅ |
| Referral "Refer a Friend" | business number + referral message | ✅ |
| Referral "Share Offer on WhatsApp" | `wa.me/?text=` (visitor picks a friend) + share message | ✅ |
| All WhatsApp texts | `encodeURIComponent` encoded (₹, &, commas verified) | ✅ |
| Phone +91 72958 17994 | `tel:+917295817994` (contact strip + footer) | ✅ |
| Phone +91 8893172326 | `tel:+918893172326` (contact strip + footer) | ✅ |
| Email | `mailto:dishaautomobiles7994@gmail.com` (strip + footer) | ✅ |
| Showroom / Visit Showroom | `business.googleMapsUrl`, new tab | ✅ |
| Explore Vehicles / View Offers | smooth scroll to #vehicles / #offers | ✅ |
| Header Home | smooth scroll to top (links to index.html on other pages) | ✅ |
| Footer quick links | Home, Vehicle Range, Why Disha?, Offers, Contact | ✅ |
| Facebook / Instagram / YouTube | `SITE_CONFIG.social`, new tab | ✅ (paste real URLs) |
| LinkedIn | not present anywhere | ✅ |
| Vehicle slider ← → | scrolls one card per click, smooth; disabled at ends; arrow keys; swipe on touch; scrollbar hidden | ✅ |
| No `href="#"` dummy links, no forms | | ✅ |
| Responsive | checked at 1366, 820 and 375 px wide, no horizontal overflow | ✅ |

WhatsApp note: `wa.me` opens the WhatsApp app on phones and WhatsApp Web (or the desktop app) on computers automatically.
