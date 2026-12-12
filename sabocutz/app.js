/* =====================================================================
   SaboCutz Studio — built on the PowerStudio Barbershop Framework
   All editable content lives in the arrays/config below.
   ===================================================================== */

const CONFIG = {
  businessName: "SaboCutz Studio",
  address: ["1247 Highway 8, Unit G", "Stoney Creek, ON L8E 5G8"],
  mapsQuery: "SaboCutz Barbershop, 1247 ON-8 Unit G, Hamilton, ON L8E 5G8",
  phone: "(905) 643-4238",
  booksyUrl: "https://booksy.com/en-ca/12925_sabocutz_barbershop_790897_stoney-creek",
  googleRating: "4.9",
  googleCount: 62,
  booksyRating: "5.0",
  booksyCount: 277,
  demoMode: true, // shows the "Concept website" ribbon
};

const SOCIAL = [
  { name: "Instagram", handle: "@sabocutzstudio", url: "https://www.instagram.com/sabocutzstudio/" },
  { name: "Linktree", handle: "linktr.ee/sabostudio", url: "https://linktr.ee/sabostudio" },
];

// Hours — index 0 = Sunday. From the Instagram bio (Tue–Sat 9–7).
// Google shows "Opens 10 a.m. Tue" — confirm with Sabo before going live.
const HOURS = [
  { day: "Sunday", time: "Closed" },
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "9 AM – 7 PM" },
  { day: "Wednesday", time: "9 AM – 7 PM" },
  { day: "Thursday", time: "9 AM – 7 PM" },
  { day: "Friday", time: "9 AM – 7 PM" },
  { day: "Saturday", time: "9 AM – 7 PM" },
];

// Services from the Google listing. Only the detailed haircut price is public (Booksy);
// the rest send people to Booksy for pricing.
const SERVICES = [
  { name: "Detailed Haircut", price: "$50", desc: "A full hour in the chair: consultation, cut, blend and finish. No rushing." },
  { name: "Fade", price: "", desc: "Low, mid, high, taper or skin. Blended smooth with sharp line-ups." },
  { name: "Curly Hair", price: "", desc: "Cuts that work with your curl pattern, not against it." },
  { name: "Custom Cut", price: "", desc: "Bring a photo or an idea and we'll build the cut around you." },
  { name: "Scissor Cut", price: "", desc: "Classic shears work for longer, textured and natural styles." },
  { name: "Beard Trim", price: "", desc: "Shape, trim and crisp edges to match your cut." },
  { name: "Buzz Cut", price: "", desc: "Clean, even and quick, with a tidy neckline." },
  { name: "Kids' Cuts", price: "", desc: "Patient, friendly cuts for the next generation." },
];

const CUTS = [
  { src: "assets/haircut-2.jpg", tag: "Curly taper" },
  { src: "assets/haircut-3.jpg", tag: "Fade + beard" },
  { src: "assets/haircut-4.jpg", tag: "Textured crop" },
  { src: "assets/haircut-1.jpg", tag: "Mid fade" },
];

const SHOP = [
  { src: "assets/interior-1.jpg", alt: "Hex-light ceiling over the barber stations" },
  { src: "assets/interior-2.jpg", alt: "Lounge area with sofa and TV" },
  { src: "assets/interior-3.jpg", alt: "Wide view of the studio and moss wall" },
];

// Real Google review snippets (from the Google Business listing)
const REVIEWS = [
  "Great haircut, great vibes, and great service.",
  "Good group of guys that give fantastic haircuts",
  "For the price, it's the best barber in the area!",
];

// ---------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STARS = "★★★★★";

// --- Lightbox ---
let lbList = [];
let lbIndex = 0;
let lbReturnFocus = null;
function openLightbox(list, i) {
  lbList = list; lbIndex = i; lbReturnFocus = document.activeElement;
  showLb();
  $("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  $("lbClose").focus();
}
function showLb() {
  const item = lbList[lbIndex];
  $("lbImg").src = item.src;
  $("lbImg").alt = item.alt || item.tag || "Photo";
}
function closeLightbox() {
  $("lightbox").hidden = true;
  document.body.style.overflow = "";
  if (lbReturnFocus) lbReturnFocus.focus();
}
function stepLb(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; showLb(); }
$("lbClose").addEventListener("click", closeLightbox);
$("lbPrev").addEventListener("click", () => stepLb(-1));
$("lbNext").addEventListener("click", () => stepLb(1));
$("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLb(-1);
  if (e.key === "ArrowRight") stepLb(1);
});

// --- Renderers ---
function renderCuts() {
  $("cutsGrid").innerHTML = CUTS.map((c, i) => `
    <button class="cut-tile" data-i="${i}" aria-label="View ${esc(c.tag)} photo">
      <img src="${esc(c.src)}" alt="${esc(c.tag)} by SaboCutz Studio" loading="lazy">
      <span class="tag">${esc(c.tag)}</span>
    </button>`).join("");
  $("cutsGrid").querySelectorAll(".cut-tile").forEach((b) =>
    b.addEventListener("click", () => openLightbox(CUTS, +b.dataset.i)));
}

function renderShop() {
  $("shopGrid").innerHTML = SHOP.map((s, i) => `
    <button class="shop-tile" data-i="${i}" aria-label="View photo: ${esc(s.alt)}">
      <img src="${esc(s.src)}" alt="${esc(s.alt)}" loading="lazy">
    </button>`).join("");
  $("shopGrid").querySelectorAll(".shop-tile").forEach((b) =>
    b.addEventListener("click", () => openLightbox(SHOP, +b.dataset.i)));
}

function renderServices() {
  $("servicesGrid").innerHTML = SERVICES.map((s) => `
    <div class="service-card">
      <div class="service-top"><h3>${esc(s.name)}</h3>${s.price ? `<span class="price">${esc(s.price)}</span>` : ""}</div>
      <p>${esc(s.desc)}</p>
    </div>`).join("");
}

function renderReviews() {
  document.querySelectorAll("[data-rating]").forEach((el) => {
    el.innerHTML = `<span class="stars" aria-hidden="true">${STARS}</span> <strong>${esc(CONFIG.googleRating)}</strong> on Google · <strong>${esc(CONFIG.booksyRating)}</strong> on Booksy`;
  });
  $("scoreRow").innerHTML = `
    <div class="score"><strong>${esc(CONFIG.googleRating)}</strong><span class="stars">${STARS}</span><span>${CONFIG.googleCount} Google reviews</span></div>
    <div class="score"><strong>${esc(CONFIG.booksyRating)}</strong><span class="stars">${STARS}</span><span>${CONFIG.booksyCount} Booksy reviews</span></div>
    <div class="score"><strong>🏆</strong><span class="score-label">Best Barbershop</span><span>Hamilton Spectator readers</span></div>`;
  $("reviewsGrid").innerHTML = REVIEWS.map((r) => `
    <figure class="review-card">
      <div class="stars" aria-label="5 stars">${STARS}</div>
      <blockquote>“${esc(r)}”</blockquote>
      <figcaption>Google review</figcaption>
    </figure>`).join("");
  $("reviewsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;
}

function renderContact() {
  const today = new Date().getDay();
  $("hoursList").innerHTML = HOURS.map((h, i) =>
    `<li class="${i === today ? "today" : ""}"><span>${esc(h.day)}</span><span>${esc(h.time)}</span></li>`).join("");
  $("addressText").innerHTML = CONFIG.address.map(esc).join("<br>");
  $("mapsLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`;
  const tel = `tel:${CONFIG.phone.replace(/[^\d+]/g, "")}`;
  $("phoneLink").textContent = CONFIG.phone;
  $("phoneLink").href = tel;
  $("callBtn").textContent = `Or call ${CONFIG.phone}`;
  $("callBtn").href = tel;
  $("socialLinks").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)} · ${esc(s.handle)}</a>`).join("");
  $("footerSocial").innerHTML = SOCIAL.map((s) =>
    `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`).join(" · ");
  document.querySelectorAll(".booksy-link").forEach((a) => (a.href = CONFIG.booksyUrl));
  $("year").textContent = new Date().getFullYear();
  if (!CONFIG.demoMode) $("demoRibbon").remove();
}

// --- Mobile nav ---
const navToggle = $("navToggle");
const navLinks = $("navLinks");
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));

// --- Init ---
renderCuts();
renderServices();
renderShop();
renderReviews();
renderContact();
