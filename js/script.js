/* =========================================================================
   Disha Automobiles – Authorised Atul Dealer
   js/script.js

   1. SITE_CONFIG        ← the ONLY place you need to edit (images, contacts, links)
   2. Fallback artwork   (shown until a real image URL is pasted, or if it fails)
   3. Header & footer    (common, reusable components)
   4. Page features      (images, vehicles, WhatsApp, slider, header shadow)
   ========================================================================= */

/* =========================================================================
   1. SITE CONFIGURATION – edit values here only
   -------------------------------------------------------------------------
   IMAGES: replace each "PASTE_IMAGE_URL" with a full https:// image link.
   Leave "PASTE_IMAGE_URL" (or "") to keep the built-in fallback artwork.
   ========================================================================= */
const SITE_CONFIG = {
  images: {
    // Disha and Atul logos are inline SVG (see "Brand logos" in index.html), not image URLs.
    showroomHero:     "assets/images/showroom.jpeg", // Showroom photo with shutters OPEN (landscape)
    passengerVehicle: "https://atulauto.co.in/wp-content/uploads/2024/10/GEM-PAXX-DIESEL-Black.png", // Atul Gem Paxx Diesel
    cargoVehicle:     "https://atulauto.co.in/wp-content/uploads/2024/10/GEM-CARGO-DIESEL-Blue.png",  // Atul Gem Cargo Diesel
    electricVehicle:  "https://atulauto.co.in/wp-content/uploads/2024/10/2-4.png",                    // Atul Energie
    otherVehicle:     "https://atulauto.co.in/wp-content/uploads/2024/10/1.png",                      // Atul Rik
    bookingOffer:     "PASTE_IMAGE_URL", // Gift visual for the booking offer (square)
    referralOffer:    "PASTE_IMAGE_URL"  // Referral illustration (square)
  },

  // Reference: official Atul model images supplied by Disha Automobiles.
  // Copy any of these into the images above to change a card's picture,
  // or download them into assets/images/ and use e.g. "assets/images/rik.png".
  atulModelImages: {
    rik:            "https://atulauto.co.in/wp-content/uploads/2024/10/1.png",
    rikPlus:        "https://atulauto.co.in/wp-content/uploads/2024/10/2-1.png",
    gemPaxxDiesel:  "https://atulauto.co.in/wp-content/uploads/2024/10/GEM-PAXX-DIESEL-Black.png",
    gemPaxxCng:     "https://atulauto.co.in/wp-content/uploads/2024/10/Mask-group-1.png",
    geminiPlus:     "https://atulauto.co.in/wp-content/uploads/2025/11/Mask-group-8.png",
    elitePaxx:      "https://atulauto.co.in/wp-content/uploads/2024/10/Group-36005.png",
    rikTwin:        "https://atulauto.co.in/wp-content/uploads/2024/10/Atul-RIk_Twin_275x209.png",
    gemCargoDiesel: "https://atulauto.co.in/wp-content/uploads/2024/10/GEM-CARGO-DIESEL-Blue.png",
    gemCargoAqua:   "https://atulauto.co.in/wp-content/uploads/2024/10/4.png",
    shakti:         "https://atulauto.co.in/wp-content/uploads/2024/10/01-5.png",
    eliteCargo:     "https://atulauto.co.in/wp-content/uploads/2024/10/01-5-1.png",
    pluggEM10:      "https://atulauto.co.in/wp-content/uploads/2022/01/PLUGG-e-M10.png",
    energie:        "https://atulauto.co.in/wp-content/uploads/2024/10/2-4.png"
  },

  business: {
    name: "Disha Automobiles",
    designation: "Authorised Dealer – Atul Automobiles",
    tagline: "Progress Together",
    phones: [
      { display: "+91 72958 17994", tel: "+917295817994" },
      { display: "+91 8893172326",  tel: "+918893172326" }
    ],
    email: "dishaautomobiles7994@gmail.com",
    // Exact showroom location (opens in a new tab)
    googleMapsUrl: "https://maps.app.goo.gl/25UfXe15RYF6srKG7"
  },

  whatsapp: {
    number: "917295817994", // country code + number, digits only (used with wa.me)
    messages: {
      general:  "Hello Disha Automobiles, I am interested in Atul vehicles. Please share more details.",
      booking:  "Hello Disha Automobiles, I would like to visit the showroom and know more about the Showroom Visit & Booking Benefits (up to ₹5,000). Please share details.",
      referral: "Hello Disha Automobiles, I would like to refer a friend for an Atul vehicle under the Refer a Friend offer (₹2,000 per successful referral). Please share the details.",
      // Sent from the visitor to their friend (no fixed recipient – WhatsApp asks whom to send to)
      referralShare: "Hi! I recommend Disha Automobiles – Authorised Atul Dealer – for Atul passenger, cargo and electric vehicles. Contact them on WhatsApp: https://wa.me/917295817994 or call +91 72958 17994.",
      vehicle:  "Hello Disha Automobiles, I am interested in Atul {category}. Please share more details." // {category} is filled in automatically
    }
  },

  // Social media – paste your own page URLs (Facebook, Instagram, YouTube only).
  social: {
    facebook:  "https://www.facebook.com/search/top?q=Disha%20Automobiles",
    instagram: "https://www.instagram.com/explore/search/keyword/?q=Disha%20Automobiles",
    youtube:   "https://www.youtube.com/results?search_query=Disha+Automobiles+Atul"
  },

  // Header navigation. Only "Home" for now – add pages here later, e.g.
  // { id: "vehicles", label: "Vehicles", href: "vehicles.html" }
  nav: [
    { id: "home", label: "Home", href: "index.html" }
  ],

  // Vehicle range cards (image = key from SITE_CONFIG.images)
  vehicles: [
    { id: "passenger", title: "Passenger Vehicles", image: "passengerVehicle", text: "Comfortable, fuel-efficient three-wheelers built for daily earnings." },
    { id: "cargo",     title: "Cargo Vehicles",     image: "cargoVehicle",     text: "Strong load bodies and low running costs for your goods business." },
    { id: "electric",  title: "Electric Vehicles",  image: "electricVehicle",  text: "Quiet, zero-emission rides with very low cost per kilometre." },
    { id: "other",     title: "Other Models",       image: "otherVehicle",     text: "Ask us about more Atul variants, fuel options and body types." }
  ],

  // All Atul models, shown after the category cards in the same slider.
  // image = key from SITE_CONFIG.atulModelImages; category = passenger | cargo | electric
  models: [
    { name: "Rik",              image: "rik",            category: "passenger" },
    { name: "Rik Plus",         image: "rikPlus",        category: "passenger" },
    { name: "Rik Twin",         image: "rikTwin",        category: "passenger" },
    { name: "Gem Paxx Diesel",  image: "gemPaxxDiesel",  category: "passenger" },
    { name: "Gem Paxx CNG",     image: "gemPaxxCng",     category: "passenger" },
    { name: "Gemini Plus",      image: "geminiPlus",     category: "passenger" },
    { name: "Gem Cargo Diesel", image: "gemCargoDiesel", category: "cargo" },
    { name: "Gem Cargo Aqua",   image: "gemCargoAqua",   category: "cargo" },
    { name: "Shakti",           image: "shakti",         category: "cargo" },
    { name: "Elite Paxx",       image: "elitePaxx",      category: "electric" },
    { name: "Elite Cargo",      image: "eliteCargo",     category: "electric" },
    { name: "Plugg e-M10",      image: "pluggEM10",      category: "electric" },
    { name: "Energie",          image: "energie",        category: "electric" }
  ]
};

/* =========================================================================
   2. FALLBACK ARTWORK (inline SVG – no external requests)
   ========================================================================= */
const NAVY = "#0b2a6b";
const RED = "#e11d2a";

const svgToDataUri = (svg) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

/** Side-view three-wheeler drawing used by vehicle and hero fallbacks. */
function vehicleShape(type, color) {
  const isCargo = type === "cargo";
  const dark = "#232833";
  const glass = "#d6e9ff";
  const wheel = (cx) =>
    `<circle cx="${cx}" cy="206" r="27" fill="#1b1e25"/><circle cx="${cx}" cy="206" r="13" fill="#c8ced8"/><circle cx="${cx}" cy="206" r="4" fill="#1b1e25"/>`;

  const roof = isCargo
    ? `<path d="M86 66Q90 46 116 46H196Q206 46 206 58V70H86Z" fill="${dark}"/>`
    : `<path d="M86 66Q90 46 116 46H320Q336 46 336 62V70H86Z" fill="${dark}"/>`;

  const cabin = isCargo
    ? `<path d="M100 70H196V130H84Z" fill="${glass}" opacity=".9"/><rect x="196" y="70" width="10" height="66" fill="${dark}"/>`
    : `<path d="M100 70H204V130H84Z" fill="${glass}" opacity=".9"/>
       <rect x="204" y="70" width="9" height="62" fill="${dark}"/>
       <rect x="213" y="74" width="110" height="54" rx="4" fill="${glass}" opacity=".9"/>
       <rect x="322" y="70" width="14" height="70" fill="${dark}"/>
       <rect x="222" y="116" width="92" height="10" rx="4" fill="${dark}" opacity=".75"/>`;

  const body = isCargo
    ? `<path d="M58 200Q54 150 84 130H206V206H70Q58 206 58 200Z" fill="${color}"/>
       <rect x="200" y="132" width="168" height="62" rx="4" fill="${color}"/>
       <rect x="200" y="132" width="168" height="8" fill="#fff" opacity=".35"/>
       <path d="M228 140V194M256 140V194M284 140V194M312 140V194M340 140V194" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
       <rect x="200" y="192" width="168" height="10" fill="${dark}"/>`
    : `<path d="M58 200Q54 150 84 130H336V196Q336 206 326 206H70Q58 206 58 200Z" fill="${color}"/>
       <rect x="84" y="160" width="252" height="6" fill="#fff" opacity=".45"/>`;

  return `
    <ellipse cx="210" cy="236" rx="170" ry="10" fill="#0b2a6b" opacity=".12"/>
    ${roof}${cabin}${body}
    <path d="M78 210a34 34 0 0 1 64 0" fill="none" stroke="${dark}" stroke-width="7"/>
    <circle cx="68" cy="152" r="8" fill="#fff6c8" stroke="${dark}" stroke-width="2"/>
    ${wheel(110)}${wheel(isCargo ? 318 : 292)}`;
}

function vehicleFallback(type) {
  const colors = { passenger: "#f6b800", cargo: "#1f6fe0", electric: "#1f6fe0", other: "#eef1f5" };
  const extra =
    type === "electric"
      ? `<circle cx="272" cy="150" r="20" fill="#16a34a"/><path d="M275 136l-11 17h8l-3 12 11-17h-8z" fill="#fff"/>`
      : type === "other"
      ? `<path d="M58 200Q54 150 84 130H336V196Q336 206 326 206H70Q58 206 58 200Z" fill="none" stroke="#b7c0cc" stroke-width="2"/>`
      : "";
  return svgToDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">${vehicleShape(type, colors[type] || colors.passenger)}${extra}</svg>`
  );
}

const FALLBACK_IMAGES = {
  showroomHero: () => {
    const bay = (x, type, color) => `
      <rect x="${x}" y="282" width="270" height="318" fill="url(#interior)"/>
      <rect x="${x}" y="262" width="270" height="24" fill="#aeb8c6"/>
      <path d="M${x} 268h270M${x} 274h270M${x} 280h270" stroke="#8c97a8" stroke-width="1.5"/>
      <ellipse cx="${x + 70}" cy="300" rx="22" ry="4" fill="#fff" opacity=".95"/>
      <ellipse cx="${x + 200}" cy="300" rx="22" ry="4" fill="#fff" opacity=".95"/>
      <rect x="${x}" y="540" width="270" height="60" fill="#efe8dc"/>
      <svg x="${x + 15}" y="400" width="240" height="156" viewBox="0 0 400 260">${vehicleShape(type, color)}</svg>`;
    return svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfdcff"/><stop offset="1" stop-color="#f3f8ff"/></linearGradient>
        <linearGradient id="interior" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f4eadb"/></linearGradient>
        <linearGradient id="plaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ecf4"/><stop offset="1" stop-color="#cfd9e6"/></linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#sky)"/>
      <g fill="#fff" opacity=".8"><ellipse cx="220" cy="110" rx="120" ry="26"/><ellipse cx="300" cy="96" rx="80" ry="24"/><ellipse cx="960" cy="80" rx="130" ry="24"/></g>
      <g fill="#4f8f55"><circle cx="70" cy="520" r="70"/><circle cx="120" cy="470" r="60"/><circle cx="1140" cy="500" r="72"/><circle cx="1090" cy="450" r="56"/></g>
      <rect y="620" width="1200" height="180" fill="url(#plaza)"/>
      <rect x="110" y="230" width="980" height="390" fill="#f8fafd"/>
      <rect x="90" y="140" width="1020" height="100" rx="6" fill="${NAVY}"/>
      <rect x="90" y="140" width="1020" height="10" fill="#e9eef6"/>
      <circle cx="250" cy="192" r="34" fill="#fff"/><circle cx="250" cy="192" r="28" fill="none" stroke="${NAVY}" stroke-width="5"/>
      <path d="M250 172 238 204h7l5-13 5 13h7Z" fill="${NAVY}"/>
      <text x="300" y="214" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="64" fill="${RED}">ATUL</text>
      <text x="1080" y="202" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="30" letter-spacing="2" fill="#fff">DISHA AUTOMOBILES</text>
      ${bay(150, "passenger", "#f6b800")}
      ${bay(465, "cargo", "#1f6fe0")}
      ${bay(780, "electric", "#1f6fe0")}
      <svg x="1000" y="482" width="32" height="32" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#16a34a"/><path d="M23 6 12 22h8l-3 12 11-17h-8z" fill="#fff"/></svg>
      <g fill="#dfe5ee"><rect x="420" y="250" width="45" height="370"/><rect x="735" y="250" width="45" height="370"/><rect x="110" y="250" width="40" height="370"/><rect x="1050" y="250" width="40" height="370"/></g>
      <g fill="${RED}"><rect x="420" y="250" width="45" height="8"/><rect x="735" y="250" width="45" height="8"/></g>
      <rect x="100" y="618" width="1000" height="14" fill="#d5dde8"/><rect x="80" y="632" width="1040" height="14" fill="#c7d1de"/>
    </svg>`);
  },

  passengerVehicle: () => vehicleFallback("passenger"),
  cargoVehicle: () => vehicleFallback("cargo"),
  electricVehicle: () => vehicleFallback("electric"),
  otherVehicle: () => vehicleFallback("other"),

  bookingOffer: () =>
    svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <ellipse cx="150" cy="268" rx="100" ry="12" fill="#b98a2c" opacity=".18"/>
      <rect x="70" y="140" width="160" height="125" rx="8" fill="#fff" stroke="#efe3cf" stroke-width="2"/>
      <rect x="58" y="112" width="184" height="40" rx="8" fill="#fbfbfb" stroke="#efe3cf" stroke-width="2"/>
      <rect x="138" y="112" width="24" height="153" fill="${RED}"/>
      <path d="M150 112c-30-48-78-36-58-6 10 14 40 8 58 6Zm0 0c30-48 78-36 58-6-10 14-40 8-58 6Z" fill="${RED}"/>
      <g fill="#f2b632"><circle cx="40" cy="70" r="5"/><circle cx="260" cy="60" r="6"/><circle cx="250" cy="150" r="4"/><circle cx="30" cy="170" r="4"/><rect x="215" y="25" width="6" height="16" rx="2" transform="rotate(30 218 33)"/><rect x="70" y="30" width="6" height="16" rx="2" transform="rotate(-25 73 38)"/></g>
      <path d="M248 95q12-10 4-24t6-22M44 120q-14-6-8-20t-4-20" stroke="#f2b632" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`),

  referralOffer: () =>
    svgToDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">
      <ellipse cx="150" cy="268" rx="110" ry="12" fill="${NAVY}" opacity=".12"/>
      <circle cx="105" cy="120" r="34" fill="#1d3f8f"/><path d="M45 262c0-50 26-86 60-86s60 36 60 86Z" fill="#1d3f8f"/>
      <circle cx="175" cy="100" r="38" fill="${NAVY}"/><path d="M108 262c0-58 30-98 67-98s67 40 67 98Z" fill="${NAVY}"/>
      <rect x="205" y="200" width="62" height="56" rx="5" fill="#f2b632"/><rect x="200" y="188" width="72" height="16" rx="4" fill="#f7c95a"/>
      <rect x="231" y="188" width="10" height="68" fill="${RED}"/>
      <path d="M236 188c-12-20-34-14-24-2 5 5 16 3 24 2Zm0 0c12-20 34-14 24-2-5 5-16 3-24 2Z" fill="${RED}"/>
      <circle cx="245" cy="70" r="24" fill="#f2b632"/><text x="245" y="79" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">₹</text>
    </svg>`)
};

/* =========================================================================
   3. HELPERS
   ========================================================================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** wa.me link: opens WhatsApp app on mobile, WhatsApp Web on desktop. */
function buildWhatsAppLink(message, { share = false } = {}) {
  const text = encodeURIComponent(message);
  return share ? `https://wa.me/?text=${text}` : `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
}

const isValidImageUrl = (url) =>
  typeof url === "string" && url.trim() !== "" && !/PASTE_/i.test(url) && /^(https?:|data:|\/|\.\/|\.\.\/|assets\/)/i.test(url.trim());

/** Sets an <img> from SITE_CONFIG.images[key]; falls back gracefully if missing or broken. */
function applyImage(img) {
  const key = img.dataset.img;
  const modelKey = img.dataset.modelImg; // model cards: key in SITE_CONFIG.atulModelImages
  const fallback = FALLBACK_IMAGES[key]
    ? FALLBACK_IMAGES[key]()
    : img.dataset.fallback ? vehicleFallback(img.dataset.fallback) : "";
  const url = modelKey ? SITE_CONFIG.atulModelImages[modelKey] : SITE_CONFIG.images[key];

  if (isValidImageUrl(url)) {
    img.addEventListener(
      "error",
      () => {
        if (fallback && img.src !== fallback) {
          console.warn(`[Disha] Image "${key || modelKey}" failed to load, using fallback.`);
          img.classList.add("is-fallback");
          img.src = fallback;
        }
      },
      { once: true }
    );
    img.src = url.trim();
  } else if (fallback) {
    img.classList.add("is-fallback");
    img.src = fallback;
  }
}

/* =========================================================================
   4. COMMON HEADER & FOOTER (reuse on every page)
   Usage on any new page:
     <header id="siteHeader" class="site-header" data-active-page="page-id"></header>
     <footer id="siteFooter" class="site-footer"></footer>
     <script src="js/script.js"></script>
   ========================================================================= */
function getActivePage() {
  const header = $("#siteHeader");
  return (header && header.dataset.activePage) || "home";
}

/** On the home page, in-page links are plain "#section"; on other pages they go to index.html#section. */
const homeAnchor = (id) => (getActivePage() === "home" ? `#${id}` : `index.html#${id}`);

function renderSiteHeader() {
  const header = $("#siteHeader");
  if (!header) return;
  const { business, nav } = SITE_CONFIG;
  const active = getActivePage();

  const navItems = nav
    .map(
      (item) => `
      <li><a href="${escapeHtml(item.href)}" class="nav__link${item.id === active ? " is-active" : ""}"
             ${item.id === active ? 'aria-current="page"' : ""} data-nav-id="${escapeHtml(item.id)}">
        ${item.id === "home" ? '<svg class="nav__icon" aria-hidden="true"><use href="#icon-home"></use></svg>' : ""}
        <span>${escapeHtml(item.label)}</span>
      </a></li>`
    )
    .join("");

  header.innerHTML = `
    <div class="container header__inner">
      <a href="${nav[0] ? escapeHtml(nav[0].href) : "index.html"}" class="brand" aria-label="${escapeHtml(business.name)} – Home" data-nav-id="home">
        <svg class="brand__disha" role="img" aria-label="${escapeHtml(business.name)} logo"><use href="#logo-disha"></use></svg>
        <span class="brand__divider" aria-hidden="true"></span>
        <svg class="brand__atul" role="img" aria-label="Atul Automobiles logo"><use href="#logo-atul"></use></svg>
        <span class="brand__dealer">
          <strong>Authorised Dealer</strong>
          <span>Atul Automobiles</span>
          <em>${escapeHtml(business.tagline)}</em>
        </span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav__list">${navItems}</ul>
      </nav>
      <p class="header__dealer-bar">${escapeHtml(business.designation)} <span aria-hidden="true">·</span> ${escapeHtml(business.tagline)}</p>
      <a href="#" class="btn btn--whatsapp header__wa" data-whatsapp="general" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg class="icon" aria-hidden="true"><use href="#icon-whatsapp"></use></svg>
        <span class="header__wa-text">Chat on WhatsApp</span>
      </a>
    </div>`;
}

function renderSiteFooter() {
  const footer = $("#siteFooter");
  if (!footer) return;
  const { business, social } = SITE_CONFIG;

  const phones = business.phones
    .map((p) => `<a href="tel:${escapeHtml(p.tel)}">${escapeHtml(p.display)}</a>`)
    .join('<span aria-hidden="true">, </span>');

  const quickLinks = [
    ["home", "Home"],
    ["vehicles", "Vehicle Range"],
    ["why-disha", "Why Disha?"],
    ["offers", "Offers"],
    ["contact", "Contact"]
  ]
    .map(([id, label]) => `<li><a href="${homeAnchor(id)}">${label}</a></li>`)
    .join("");

  const socials = [
    ["facebook", "Facebook"],
    ["instagram", "Instagram"],
    ["youtube", "YouTube"]
  ]
    .filter(([key]) => social[key])
    .map(
      ([key, label]) => `
      <li><a href="${escapeHtml(social[key])}" class="social__link" target="_blank" rel="noopener" aria-label="${label} (opens in a new tab)">
        <svg aria-hidden="true"><use href="#icon-${key}"></use></svg></a></li>`
    )
    .join("");

  footer.innerHTML = `
    <div class="container footer__grid">
      <div class="footer__brand">
        <span class="footer__logo"><svg role="img" aria-label="${escapeHtml(business.name)} logo"><use href="#logo-disha"></use></svg></span>
        <p>${escapeHtml(business.designation)}</p>
        <p class="footer__tagline">${escapeHtml(business.tagline)}</p>
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Contact</h2>
        <ul class="footer__contact">
          <li><svg aria-hidden="true"><use href="#icon-phone"></use></svg><span>${phones}</span></li>
          <li><svg aria-hidden="true"><use href="#icon-mail"></use></svg><a href="mailto:${escapeHtml(business.email)}" class="break">${escapeHtml(business.email)}</a></li>
          <li><svg aria-hidden="true"><use href="#icon-pin"></use></svg><a href="#" data-maps-link target="_blank" rel="noopener">Visit Our Showroom</a></li>
          <li><svg aria-hidden="true"><use href="#icon-whatsapp"></use></svg><a href="#" data-whatsapp="general" target="_blank" rel="noopener">Chat on WhatsApp</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Quick Links</h2>
        <ul class="footer__links">${quickLinks}</ul>
      </div>
      <div class="footer__col">
        <h2 class="footer__title">Follow Us</h2>
        <ul class="social">${socials}</ul>
      </div>
    </div>
    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© 2026 Disha Automobiles. All Rights Reserved.</p>
        <p>${escapeHtml(business.designation)} | ${escapeHtml(business.tagline)}</p>
      </div>
    </div>`;
}

/* =========================================================================
   5. PAGE FEATURES
   ========================================================================= */
function renderVehicles() {
  const track = $("#vehicleTrack");
  if (!track) return;
  track.innerHTML = SITE_CONFIG.vehicles
    .map(
      (v) => `
      <article class="vehicle-card" id="vehicle-${escapeHtml(v.id)}">
        <div class="vehicle-card__media">
          <img data-img="${escapeHtml(v.image)}" alt="Atul ${escapeHtml(v.title)}" loading="lazy" referrerpolicy="no-referrer" width="400" height="260">
        </div>
        <div class="vehicle-card__body">
          <h3 class="vehicle-card__title">${escapeHtml(v.title)}</h3>
          <p class="vehicle-card__text">${escapeHtml(v.text)}</p>
          <a href="#" class="vehicle-card__cta" data-whatsapp="vehicle" data-category="${escapeHtml(v.title)}" target="_blank" rel="noopener">
            Enquire on WhatsApp
            <span class="vehicle-card__arrow" aria-hidden="true"><svg><use href="#icon-arrow-right"></use></svg></span>
          </a>
        </div>
      </article>`
    )
    .join("");

  const categoryTitle = Object.fromEntries(SITE_CONFIG.vehicles.map((v) => [v.id, v.title]));
  track.insertAdjacentHTML(
    "beforeend",
    SITE_CONFIG.models
      .map(
        (m) => `
      <article class="vehicle-card vehicle-card--model">
        <div class="vehicle-card__media">
          <img data-model-img="${escapeHtml(m.image)}" data-fallback="${escapeHtml(m.category)}" alt="Atul ${escapeHtml(m.name)}" loading="lazy" referrerpolicy="no-referrer" width="400" height="260">
        </div>
        <div class="vehicle-card__body">
          <span class="vehicle-card__tag vehicle-card__tag--${escapeHtml(m.category)}">${escapeHtml(categoryTitle[m.category] || "")}</span>
          <h3 class="vehicle-card__title">Atul ${escapeHtml(m.name)}</h3>
          <a href="#" class="vehicle-card__cta" data-whatsapp="vehicle" data-category="${escapeHtml(m.name)}" target="_blank" rel="noopener">
            Enquire on WhatsApp
            <span class="vehicle-card__arrow" aria-hidden="true"><svg><use href="#icon-arrow-right"></use></svg></span>
          </a>
        </div>
      </article>`
      )
      .join("")
  );
}

function syncContactDetails() {
  const { business } = SITE_CONFIG;
  $$("[data-config-tel]").forEach((a) => {
    const phone = business.phones[Number(a.dataset.configTel)];
    if (phone) {
      a.href = `tel:${phone.tel}`;
      a.textContent = phone.display;
    } else {
      a.remove();
    }
  });
  $$("[data-config-email]").forEach((a) => {
    a.href = `mailto:${business.email}`;
    a.innerHTML = escapeHtml(business.email).replace("@", "<wbr>@"); // break before @ on narrow cards
  });
  $$("[data-maps-link]").forEach((a) => {
    a.href = business.googleMapsUrl;
  });
}

function wireWhatsAppLinks() {
  const { messages } = SITE_CONFIG.whatsapp;
  $$("[data-whatsapp]").forEach((a) => {
    const key = a.dataset.whatsapp;
    let message = messages[key] || messages.general;
    if (key === "vehicle") message = messages.vehicle.replace("{category}", a.dataset.category || "vehicles");
    a.href = buildWhatsAppLink(message, { share: a.hasAttribute("data-whatsapp-share") });
  });
}

function initVehicleSlider() {
  const track = $("#vehicleTrack");
  const prev = $("#vehiclePrev");
  const next = $("#vehicleNext");
  if (!track || !prev || !next) return;

  const step = () => {
    const card = track.querySelector(".vehicle-card");
    if (!card) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const updateButtons = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    const noOverflow = max <= 0;
    prev.closest(".slider-head").classList.toggle("is-static", noOverflow);
  };

  const scrollTrack = (dir) => {
    track.scrollBy({ left: dir * step(), behavior: "smooth" });
    setTimeout(updateButtons, 450); // safety net for browsers that skip scroll events
  };
  prev.addEventListener("click", () => scrollTrack(-1));
  next.addEventListener("click", () => scrollTrack(1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next.click(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev.click(); }
  });

  track.addEventListener("scroll", updateButtons, { passive: true });
  track.addEventListener("scrollend", updateButtons);

  const sliderResize = new ResizeObserver(updateButtons);
  sliderResize.observe(track);
  updateButtons();
}

function initHeaderBehaviour() {
  const header = $("#siteHeader");
  if (!header) return;
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Home link on the home page: smooth-scroll to top instead of reloading.
  if (getActivePage() === "home") {
    $$('[data-nav-id="home"]', header).forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        try { history.replaceState(null, "", location.pathname + location.search); } catch (_) { /* ignore */ }
      })
    );
  }
}

/* =========================================================================
   6. INIT
   ========================================================================= */
document.addEventListener("DOMContentLoaded", () => {
  renderSiteHeader();
  renderSiteFooter();
  renderVehicles();
  syncContactDetails();
  wireWhatsAppLinks();
  $$("img[data-img], img[data-model-img]").forEach(applyImage);
  initVehicleSlider();
  initHeaderBehaviour();
});
