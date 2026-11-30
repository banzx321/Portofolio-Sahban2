// Ubah data Anda di sini
const PROFIL = {
  nama: "Nama Anda",
  peran: "UI/UX Designer & Creative Thinker",
  email: "halo@namaanda.com",
  website: "namaanda.com",
  lokasi: "Indonesia · kerja remote",
};

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);

// Isi profil
(() => {
  const parts = PROFIL.nama.trim().split(/\s+/);
  const half = Math.ceil(parts.length / 2);
  $("nameEl").innerHTML = "";
  $("nameEl").append(parts.slice(0, half).join(" "), document.createElement("br"), parts.slice(half).join(" "));
  $("roleEl").textContent = PROFIL.peran;
  $("emailEl").textContent = PROFIL.email;
  $("webEl").textContent = PROFIL.website;
  $("locEl").textContent = PROFIL.lokasi;
  $("footName").textContent = PROFIL.nama;
  $("ctaEl").href = "mailto:" + PROFIL.email + "?subject=Diskusi%20proyek";
  const initials = parts.map((p) => p[0]).join("").slice(0, 2).toUpperCase();
  $("mark").innerHTML = "";
  $("mark").append(initials[0] || "", document.createElement("i"), initials[1] || "");
})();

// Upload & Simpan Foto 9:16 untuk masing-masing dari 4 bagian
document.querySelectorAll(".photo-input").forEach((input) => {
  const slot = input.dataset.slot;
  const img = $("img-" + slot);
  const empty = $("empty-" + slot);
  const storageKey = "foto_slide_" + slot;

  const show = (src) => {
    img.src = src;
    img.hidden = false;
    empty.hidden = true;
  };

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) show(saved);
  } catch (e) {}

  input.addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas");
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(im.width, im.height));
        c.width = im.width * scale;
        c.height = im.height * scale;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        const url = c.toDataURL("image/jpeg", 0.85);
        show(url);
        try { localStorage.setItem(storageKey, url); } catch (err) {}
      };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  });
});

// Logika Geser (Horizontal Slider: Touch Swipe, Mouse Drag, Tombol & Keyboard)
const track = $("track");
const viewport = $("viewport");
const slides = [...document.querySelectorAll(".slide")];
const tabBtns = [...document.querySelectorAll(".tab-btn")];
const dots = [...document.querySelectorAll(".dot")];

let currentIndex = 0;
const totalSlides = slides.length;

function goToSlide(index) {
  currentIndex = Math.max(0, Math.min(totalSlides - 1, index));
  track.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
  track.style.transform = `translateX(-${currentIndex * 25}%)`;

  slides.forEach((s, i) => s.classList.toggle("active", i === currentIndex));
  tabBtns.forEach((b, i) => b.classList.toggle("active", i === currentIndex));
  dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
}

// Klik tombol navigasi & dots
document.querySelectorAll("[data-slide]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    goToSlide(parseInt(el.dataset.slide, 10));
  });
});

// Navigasi Keyboard (Panah Kiri / Kanan)
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
  if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
});

// Navigasi Geser (Pointer / Touch Drag)
let isDragging = false;
let startX = 0;
let currentTranslate = 0;

viewport.addEventListener("pointerdown", (e) => {
  // Jangan mulai drag jika mengklik tombol atau input file
  if (e.target.closest("button, a, label")) return;
  isDragging = true;
  startX = e.clientX;
  track.style.transition = "none";
});

addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  const diff = e.clientX - startX;
  const basePercent = -currentIndex * 25;
  const diffPercent = (diff / viewport.offsetWidth) * 25;
  currentTranslate = basePercent + diffPercent;
  track.style.transform = `translateX(${currentTranslate}%)`;
});

addEventListener("pointerup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  const diff = e.clientX - startX;
  const threshold = 50; // minimal geser 50px untuk pindah bagian

  if (diff < -threshold && currentIndex < totalSlides - 1) {
    goToSlide(currentIndex + 1);
  } else if (diff > threshold && currentIndex > 0) {
    goToSlide(currentIndex - 1);
  } else {
    goToSlide(currentIndex);
  }
});

// Salin email
$("copyBtn").addEventListener("click", async () => {
  const b = $("copyBtn");
  try { await navigator.clipboard.writeText(PROFIL.email); b.textContent = "Tersalin"; }
  catch (e) { getSelection().selectAllChildren($("emailEl")); b.textContent = "Ctrl+C"; }
  setTimeout(() => (b.textContent = "Salin"), 1800);
});

// Efek kilau emas-merah saat klik
addEventListener("pointerdown", (e) => {
  const f = document.createElement("div");
  f.className = "flash";
  f.style.left = e.clientX + "px";
  f.style.top = e.clientY + "px";
  document.body.appendChild(f);
  f.addEventListener("animationend", () => f.remove());
});

// Background Langit Hitam-Merah-Kuning dengan Elang Terbang
const sky = $("sky"), ctx = sky.getContext("2d");
let W, H, DPR;
function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  sky.width = W * DPR; sky.height = H * DPR;
}
resize(); addEventListener("resize", resize);

// Partikel bara merah & emas mengambang
const particles = Array.from({ length: 40 }, (_, i) => ({
  x: Math.random(),
  y: Math.random(),
  size: Math.random() * 2.4 + 0.6,
  speedY: (Math.random() * 0.02 + 0.005) * 0.25,
  alpha: Math.random() * 0.75 + 0.2,
  isRed: i % 3 === 0
}));

const eagles = [
  { depth: 1.0, y: 0.26, speed: 0.045, phase: 0, x: 0.15 },
  { depth: 0.55, y: 0.16, speed: 0.03, phase: 2, x: 0.65 },
  { depth: 0.35, y: 0.72, speed: 0.022, phase: 4, x: 0.85 },
];

function eagle(x, y, s, flap, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  
  // Aura cahaya merah-kuning di sekitar elang
  const glow = ctx.createRadialGradient(0, 0, 8, 0, 0, 75);
  glow.addColorStop(0, "rgba(255, 196, 0, 0.28)");
  glow.addColorStop(0.5, "rgba(217, 30, 42, 0.14)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, 0, 75, 0, Math.PI * 2); ctx.fill();

  const wing = (f, isFar) => {
    const tipX = -32, tipY = -92 * f;
    const wingGrad = ctx.createLinearGradient(0, 0, tipX, tipY);
    wingGrad.addColorStop(0, isFar ? "#1a0808" : "#380d11");
    wingGrad.addColorStop(0.65, isFar ? "#0d0505" : "#8f111b");
    wingGrad.addColorStop(1, "#ffc400"); // Ujung sayap kuning emas

    ctx.fillStyle = wingGrad; 
    ctx.beginPath();
    ctx.moveTo(14, -4);
    ctx.bezierCurveTo(8, -32 * f - 8, -6, tipY * 0.9, tipX, tipY);
    for (let i = 0; i < 6; i++) { 
      const a = i / 5;
      ctx.lineTo(tipX - 16 + a * 6, tipY + (8 + a * 10) * Math.sign(f || 1));
      ctx.lineTo(tipX - 4 + a * 8, tipY + (14 + a * 12) * Math.sign(f || 1));
    }
    ctx.bezierCurveTo(-24, -22 * f, -14, 0, -10, 2);
    ctx.closePath(); ctx.fill();
  };

  wing(flap * 0.82 - 0.06, true);

  // Ekor
  const tailGrad = ctx.createLinearGradient(-34, 0, -62, 0);
  tailGrad.addColorStop(0, "#7a0c14");
  tailGrad.addColorStop(0.75, "#ffc400");
  ctx.fillStyle = tailGrad; 
  ctx.beginPath();
  ctx.moveTo(-34, -4); ctx.lineTo(-62, -12); ctx.quadraticCurveTo(-66, 0, -62, 12); ctx.lineTo(-34, 5); ctx.fill();

  // Badan hitam-merah
  const bodyGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, 40);
  bodyGrad.addColorStop(0, "#a8131e");
  bodyGrad.addColorStop(1, "#0d0606");
  ctx.fillStyle = bodyGrad; 
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 12, 0, 0, Math.PI * 2); ctx.fill();

  // Kepala putih-emas
  ctx.fillStyle = "#fff9eb"; 
  ctx.beginPath(); ctx.ellipse(36, -3, 14, 10, -0.2, 0, Math.PI * 2); ctx.fill();

  // Mata merah menyala
  ctx.fillStyle = "#d91e2a";
  ctx.beginPath(); ctx.arc(38, -5, 2.3, 0, Math.PI * 2); ctx.fill();

  // Paruh kuning emas
  ctx.fillStyle = "#ffc400"; 
  ctx.beginPath(); 
  ctx.moveTo(46, -7); 
  ctx.quadraticCurveTo(62, -6, 59, 3); 
  ctx.lineTo(47, 0); 
  ctx.fill();

  wing(flap, false);
  ctx.restore();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last) / 1000; last = now;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // Latar belakang Hitam Pekat dengan bias Merah di tengah
  const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, Math.max(W, H) * 0.85);
  bgGrad.addColorStop(0, "#24090c");
  bgGrad.addColorStop(0.55, "#0f0606");
  bgGrad.addColorStop(1, "#050303");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Partikel bara merah dan kuning
  for (const p of particles) {
    p.y -= p.speedY * dt * 15;
    if (p.y < 0) p.y = 1;
    const px = (p.x * W - currentIndex * 40 + W) % W;
    const py = p.y * H;
    ctx.fillStyle = p.isRed
      ? `rgba(217, 30, 42, ${p.alpha * 0.7})`
      : `rgba(255, 196, 0, ${p.alpha * 0.75})`;
    ctx.beginPath();
    ctx.arc(px, py, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  const t = now / 1000;
  for (const e of eagles) {
    if (!reduce) e.x += e.speed * dt * (W < 600 ? 1.4 : 1);
    if (e.x > 1.25) { e.x = -0.25; e.y = 0.12 + Math.random() * 0.6; }
    const s = Math.max(0.5, Math.min(W, 1400) / 900) * 1.45 * e.depth;
    const cycle = (t * 0.35 + e.phase) % 3;
    const flap = reduce ? 0.35 : cycle < 1.2 ? Math.sin(cycle * Math.PI * 4.2) : 0.32 + Math.sin(t * 1.3 + e.phase) * 0.06;
    const bob = Math.sin(t * 0.7 + e.phase) * 14 * e.depth;
    const px = e.x * W;
    const py = e.y * H + bob;
    ctx.globalAlpha = 0.55 + e.depth * 0.45;
    eagle(px, py, s, flap, Math.sin(t * 0.5 + e.phase) * 0.06);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
