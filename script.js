// Ubah data Anda di sini
const PROFIL = {
  nama: "Nama Anda",
  peran: "UI/UX Designer & Creative Thinker",
  email: "halo@namaanda.com",
  website: "namaanda.com",
  lokasi: "Indonesia · kerja remote",
};

document.documentElement.classList.add("js");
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

// Foto profil: dipilih sendiri, disimpan di browser ini saja
(() => {
  const img = $("photoImg"), empty = $("emptyPhoto");
  const show = (src) => { img.src = src; img.hidden = false; empty.hidden = true; };
  try { const s = localStorage.getItem("foto"); if (s) show(s); } catch (e) {}
  $("photo").addEventListener("change", (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      // perkecil agar muat di penyimpanan browser
      const im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas"), s = 600 / Math.max(im.width, im.height);
        c.width = im.width * Math.min(1, s); c.height = im.height * Math.min(1, s);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        const url = c.toDataURL("image/jpeg", .85);
        show(url);
        try { localStorage.setItem("foto", url); } catch (e) {}
      };
      im.src = r.result;
    };
    r.readAsDataURL(f);
  });
})();

// Salin email
$("copyBtn").addEventListener("click", async () => {
  const b = $("copyBtn");
  try { await navigator.clipboard.writeText(PROFIL.email); b.textContent = "Tersalin"; }
  catch (e) { getSelection().selectAllChildren($("emailEl")); b.textContent = "Tekan Ctrl+C"; }
  setTimeout(() => (b.textContent = "Salin"), 1800);
});

// Muncul perlahan 0.5 detik saat di-scroll
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (el.closest(".hero") ? i * 0.08 : 0) + "s";
  io.observe(el);
});

// Efek cahaya putih di titik klik
addEventListener("pointerdown", (e) => {
  const f = document.createElement("div");
  f.className = "flash"; f.style.left = e.clientX + "px"; f.style.top = e.clientY + "px";
  document.body.appendChild(f);
  f.addEventListener("animationend", () => f.remove());
});

// Smooth scroll (Lenis) + parallax
let sy = 0;
let lenis = null;
if (!reduce && window.Lenis) {
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true, anchors: true });
  lenis.on("scroll", (e) => (sy = e.scroll));
} else {
  addEventListener("scroll", () => (sy = window.scrollY), { passive: true });
  if (!reduce) document.documentElement.style.scrollBehavior = "smooth";
}
const layers = [...document.querySelectorAll("[data-speed]")];
function parallax() {
  const vh = innerHeight;
  for (const el of layers) {
    const r = el.parentElement.getBoundingClientRect();
    const d = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
    el.style.translate = "0 " + d.toFixed(1) + "px";
  }
}

// Langit dengan elang sungguhan (dirender detail) dan efek cahaya emas mahal
const sky = $("sky"), ctx = sky.getContext("2d");
let W, H, DPR;
function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  sky.width = W * DPR; sky.height = H * DPR;
}
resize(); addEventListener("resize", resize);

// Partikel debu emas / kemewahan latar belakang
const particles = Array.from({ length: 35 }, () => ({
  x: Math.random(),
  y: Math.random(),
  size: Math.random() * 2.2 + 0.5,
  speedY: (Math.random() * 0.02 + 0.005) * 0.2,
  alpha: Math.random() * 0.7 + 0.2
}));

const eagles = [
  { depth: 1.0, y: 0.30, speed: 0.045, phase: 0, x: 0.15 },
  { depth: 0.5, y: 0.18, speed: 0.03, phase: 2, x: 0.6 },
  { depth: 0.32, y: 0.62, speed: 0.022, phase: 4, x: 0.85 },
];

function eagle(x, y, s, flap, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  
  // Efek kilau / aura mewah di sekitar elang
  const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 70);
  glow.addColorStop(0, "rgba(228, 178, 92, 0.25)");
  glow.addColorStop(1, "rgba(228, 178, 92, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI * 2); ctx.fill();

  const wing = (f, isFar) => {
    const tipX = -32, tipY = -92 * f;
    // Gradien sayap realistis dengan sentuhan kilau emas
    const wingGrad = ctx.createLinearGradient(0, 0, tipX, tipY);
    wingGrad.addColorStop(0, isFar ? "#2a1d12" : "#4a321e");
    wingGrad.addColorStop(0.6, isFar ? "#1a120b" : "#322214");
    wingGrad.addColorStop(1, "#d29a3a"); // Ujung sayap beraksen emas mulia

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

  // Ekor elang berlapis dengan ujung putih mulia
  const tailGrad = ctx.createLinearGradient(-34, 0, -62, 0);
  tailGrad.addColorStop(0, "#3a2818");
  tailGrad.addColorStop(0.7, "#f0e6d6");
  ctx.fillStyle = tailGrad; 
  ctx.beginPath();
  ctx.moveTo(-34, -4); ctx.lineTo(-62, -12); ctx.quadraticCurveTo(-66, 0, -62, 12); ctx.lineTo(-34, 5); ctx.fill();

  // Badan elang dengan tekstur tebal dan bercahaya
  const bodyGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 38);
  bodyGrad.addColorStop(0, "#5a3d24");
  bodyGrad.addColorStop(1, "#18120b");
  ctx.fillStyle = bodyGrad; 
  ctx.beginPath(); ctx.ellipse(0, 0, 40, 12, 0, 0, Math.PI * 2); ctx.fill();

  // Kepala putih megah (khas elang botak/gagah)
  ctx.fillStyle = "#ffffff"; 
  ctx.beginPath(); ctx.ellipse(36, -3, 14, 10, -0.2, 0, Math.PI * 2); ctx.fill();

  // Mata tajam berkilau emas
  ctx.fillStyle = "#d29a3a";
  ctx.beginPath(); ctx.arc(38, -5, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(38.5, -5.5, 0.8, 0, Math.PI * 2); ctx.fill();

  // Paruh kait emas melengkung mewah
  const beakGrad = ctx.createLinearGradient(46, -7, 60, 2);
  beakGrad.addColorStop(0, "#f3c662");
  beakGrad.addColorStop(1, "#c28723");
  ctx.fillStyle = beakGrad; 
  ctx.beginPath(); 
  ctx.moveTo(46, -7); 
  ctx.quadraticCurveTo(62, -6, 59, 3); 
  ctx.lineTo(47, 0); 
  ctx.fill();

  // Ujung paruh tajam gelap
  ctx.fillStyle = "#2a1c11"; ctx.beginPath(); ctx.arc(41, -5, 1.5, 0, Math.PI * 2); ctx.fill();

  wing(flap, false);
  ctx.restore();
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(50, now - last) / 1000; last = now;
  if (lenis) lenis.raf(now);
  parallax();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // Render latar belakang gradasi mewah & vignette
  const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, Math.max(W, H) * 0.8);
  bgGrad.addColorStop(0, "#1c140e");
  bgGrad.addColorStop(0.5, "#14100c");
  bgGrad.addColorStop(1, "#0a0705");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Render partikel debu emas mengambang (efek mahal)
  for (const p of particles) {
    p.y -= p.speedY * dt * 15;
    if (p.y < 0) p.y = 1;
    const px = p.x * W;
    const py = (p.y * H - sy * 0.05) % H;
    ctx.fillStyle = `rgba(228, 178, 92, ${p.alpha * 0.6})`;
    ctx.beginPath();
    ctx.arc(px, py < 0 ? py + H : py, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  const t = now / 1000;
  for (const e of eagles) {
    if (!reduce) e.x += e.speed * dt * (W < 600 ? 1.4 : 1);
    if (e.x > 1.25) { e.x = -0.25; e.y = 0.12 + Math.random() * 0.55; }
    const s = Math.max(0.5, Math.min(W, 1400) / 900) * 1.5 * e.depth;
    const cycle = (t * 0.35 + e.phase) % 3;
    const flap = reduce ? 0.35 : cycle < 1.2 ? Math.sin(cycle * Math.PI * 4.2) : 0.32 + Math.sin(t * 1.3 + e.phase) * 0.06;
    const bob = Math.sin(t * 0.7 + e.phase) * 14 * e.depth;
    const px = e.x * W, py = e.y * H + bob - sy * 0.15 * e.depth % (H * 1.4);
    ctx.globalAlpha = 0.5 + e.depth * 0.5;
    eagle(px, (py + H * 1.4) % (H * 1.4) - H * 0.2, s, flap, Math.sin(t * 0.5 + e.phase) * 0.06);
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Tekstur bulu tipis di kartu coming soon
document.querySelectorAll(".feather").forEach((c, k) => {
  const r = c.getBoundingClientRect(), g = c.getContext("2d");
  c.width = r.width * 2; c.height = r.height * 2; g.scale(2, 2);
  g.strokeStyle = "rgba(210,154,58,.22)"; g.lineWidth = 1;
  const cx = r.width * (0.3 + k * 0.2), cy = r.height * 1.1;
  for (let i = 0; i < 26; i++) {
    const a = -Math.PI * (0.15 + i / 34);
    g.beginPath(); g.moveTo(cx, cy);
    g.quadraticCurveTo(cx + Math.cos(a + 0.3) * r.height * 0.6, cy + Math.sin(a + 0.3) * r.height * 0.6, cx + Math.cos(a) * r.height * 1.1, cy + Math.sin(a) * r.height * 1.1);
    g.stroke();
  }
});
