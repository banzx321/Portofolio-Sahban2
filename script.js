// Data proyek contoh. Item pertama tampil sebagai proyek featured.
const projects = [
  { title: "Dompetin Business", role: "Lead Frontend", year: 2026, tags: ["Next.js", "TypeScript", "Motion"],
    hue: [258, 190], kind: "chart",
    sum: "Dashboard keuangan untuk 12.000 UMKM, dibangun ulang dari SPA lama ke Next.js.",
    problem: "Dashboard lama butuh 7 detik untuk tampil di HP kelas menengah, dan banyak pengguna berhenti sebelum melihat saldo.",
    process: "Memecah bundle per rute, memindahkan grafik ke server rendering, dan membuat design system 40 komponen bersama tim desain.",
    results: [["7,1 → 1,9 dtk", "waktu muat di 4G"], ["+23%", "pengguna aktif mingguan"], ["40", "komponen design system"]] },
  { title: "Kampanye Tenun Garut", role: "Frontend & Motion", year: 2025, tags: ["Astro", "GSAP"],
    hue: [330, 260], kind: "hero",
    sum: "Situs cerita interaktif untuk koperasi penenun.",
    problem: "Koperasi ingin menceritakan proses tenun kepada pembeli kota tanpa video berat.",
    process: "Ilustrasi SVG beranimasi saat di-scroll, gambar lazy-load, dan versi tanpa animasi untuk pengguna reduce motion.",
    results: [["1,2 MB", "ukuran halaman total"], ["3 menit", "rata-rata waktu baca"]] },
  { title: "Antre.id", role: "UI Engineer", year: 2025, tags: ["React", "PWA"],
    hue: [190, 160], kind: "list",
    sum: "Aplikasi antrean puskesmas yang tetap jalan saat sinyal hilang.",
    problem: "Pasien harus menunggu di lokasi karena tidak tahu kapan gilirannya.",
    process: "PWA offline-first dengan notifikasi giliran dan antarmuka huruf besar untuk lansia.",
    results: [["-38%", "waktu tunggu di lokasi"], ["4,8", "rating pengguna"]] },
  { title: "Rupa Design System", role: "Frontend", year: 2024, tags: ["Storybook", "Tailwind"],
    hue: [40, 330], kind: "grid",
    sum: "Komponen dan token bersama untuk 3 tim produk.",
    problem: "Tiga tim membuat tombol, form, dan warna masing-masing sehingga produk terasa tidak konsisten.",
    process: "Audit UI, token warna dan spasi, dokumentasi Storybook, serta tes visual otomatis.",
    results: [["-60%", "CSS duplikat"], ["2×", "kecepatan membuat halaman baru"]] },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function mock(p) {
  const [a, b] = p.hue;
  const bg = `background: radial-gradient(70% 90% at 20% 10%, hsl(${a} 80% 62% / .55), transparent 60%), radial-gradient(60% 80% at 90% 30%, hsl(${b} 80% 55% / .45), transparent 60%), #111116;`;
  const inner = {
    chart: `<div class="stack"><div></div><div class="hl"></div><div></div></div><div class="chart"><svg viewBox="0 0 100 50" preserveAspectRatio="none"><path d="M0 42 L14 36 L28 38 L42 26 L56 29 L70 16 L84 19 L100 6" fill="none" stroke="hsl(${b} 85% 65%)" stroke-width="1.4" vector-effect="non-scaling-stroke"/><path d="M0 42 L14 36 L28 38 L42 26 L56 29 L70 16 L84 19 L100 6 V50 H0Z" fill="hsl(${a} 80% 62% / .18)"/></svg></div>`,
    hero: `<div class="hl" style="grid-column:1/-1"></div><div></div><div></div>`,
    list: `<div class="stack"><div class="hl"></div><div></div></div><div class="stack"><div></div><div></div><div></div><div></div></div>`,
    grid: `<div class="stack"><div></div><div></div><div></div></div><div class="stack" style="grid-template-columns:1fr 1fr"><div class="hl"></div><div></div><div></div><div></div></div>`,
  }[p.kind];
  return `<div class="thumb-inner" style="${bg}"><div class="mock" data-speed="0.06"><div class="bar"><i></i><i></i><i></i></div><div class="ui">${inner}</div></div></div>`;
}

const arrow = `<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

document.getElementById("grid").innerHTML = projects.map((p, i) => `
  <article class="card reveal${i === 0 ? " featured" : ""}" style="--d:${Math.min(i, 3) * 80}ms">
    <button class="card-btn" type="button" data-i="${i}" aria-label="Buka studi kasus ${esc(p.title)}">
      <div class="thumb">${mock(p)}</div>
      <div class="card-body">
        <div>
          <h3>${esc(p.title)}</h3>
          <p class="meta">${esc(p.role)} · ${p.year}</p>
          ${i === 0 ? `<p class="sum">${esc(p.sum)}</p>` : ""}
          <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>
        ${arrow}
      </div>
    </button>
  </article>`).join("");

// Spotlight kartu: posisi kursor ke CSS var, tanpa render ulang
document.querySelectorAll(".card-btn").forEach(el => {
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
});

// Dialog studi kasus
const dlg = document.getElementById("dlg");
document.getElementById("grid").addEventListener("click", e => {
  const btn = e.target.closest(".card-btn");
  if (!btn) return;
  const p = projects[+btn.dataset.i];
  document.getElementById("dlgThumb").innerHTML = mock(p);
  document.getElementById("dlgMeta").textContent = `${p.role} · ${p.year} · ${p.tags.join(", ")}`;
  document.getElementById("dlgTitle").textContent = p.title;
  document.getElementById("dlgProblem").textContent = p.problem;
  document.getElementById("dlgRole").textContent = p.role + ". " + p.sum;
  document.getElementById("dlgProcess").textContent = p.process;
  document.getElementById("dlgResults").innerHTML = p.results.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("");
  dlg.showModal();
  lenis?.stop();
});
document.getElementById("dlgClose").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => lenis?.start());

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Smooth scroll (Lenis); kalau CDN gagal dimuat, scroll bawaan tetap jalan
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: target.id === "top" ? 0 : -64 });
  }));
}

const par = [...document.querySelectorAll("[data-speed]")];
const blobs = [...document.querySelectorAll(".blob")];

// Reveal: hanya elemen yang awalnya di bawah layar disembunyikan, jadi tampilan awal selalu lengkap
if (!reduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("shown");
      en.target.classList.remove("pending");
      io.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -60px 0px" });
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pending"); io.observe(el); }
  });
}

// Navbar: latar solid setelah 80px, sembunyi saat scroll turun
const nav = document.getElementById("nav");
const tl = document.getElementById("timeline");
const tlProgress = document.getElementById("tlProgress");
let lastY = scrollY, ticking = false;
function onScroll() {
  const y = scrollY;
  nav.classList.toggle("solid", y > 80);
  nav.classList.toggle("hide", y > lastY && y > 160 && !nav.contains(document.activeElement));
  lastY = y;
  if (!reduced) {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
    tlProgress.style.setProperty("--p", p.toFixed(3));
    // parallax: elemen bergeser sebanding jaraknya dari tengah layar (diukur dari induk agar tidak memantul)
    const vh = innerHeight;
    par.forEach(el => {
      const pr = el.parentElement.getBoundingClientRect();
      if (pr.bottom < -200 || pr.top > vh + 200) return;
      el.style.setProperty("--py", ((pr.top + pr.height / 2 - vh / 2) * -el.dataset.speed).toFixed(1) + "px");
    });
    // latar berayun pelan mengikuti scroll, tetap di dalam layar
    blobs.forEach((b, i) => {
      const k = y / (700 + i * 250);
      b.style.translate = `${(Math.cos(k + i) * 6).toFixed(2)}vw ${(Math.sin(k + i * 2) * 8).toFixed(2)}vh`;
    });
  }
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Aurora sedikit mengikuti kursor dan tombol magnetik (hanya mouse)
if (finePointer && !reduced) {
  const follow = document.getElementById("bgFollow");
  document.addEventListener("pointermove", e => {
    const dx = (e.clientX / innerWidth - 0.5) * 36, dy = (e.clientY / innerHeight - 0.5) * 24;
    follow.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  });
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) / r.width * 16, dy = (e.clientY - r.top - r.height / 2) / r.height * 12;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

// Salin email; jika clipboard ditolak, pilih teksnya agar bisa disalin manual
const toast = document.getElementById("toast");
let toastTimer;
document.getElementById("copyBtn").addEventListener("click", () => {
  const email = document.getElementById("email");
  const say = msg => { toast.innerHTML = `<span>${msg}</span>`; clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.textContent = "", 2600); };
  const selectIt = () => { const r = document.createRange(); r.selectNodeContents(email); const s = getSelection(); s.removeAllRanges(); s.addRange(r); say("Email sudah dipilih. Tekan Ctrl+C atau Salin."); };
  if (!navigator.clipboard) return selectIt();
  navigator.clipboard.writeText(email.textContent).then(() => say("Email disalin ✓"), selectIt);
});

// Jam lokal WIB di footer
const clock = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
const tick = () => { clock.textContent = `Bandung · ${fmt.format(new Date())} WIB`; };
tick(); setInterval(tick, 30000);
