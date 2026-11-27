/* =========================================================
   PORTOFOLIO — SCRIPT
   ---------------------------------------------------------
   ✏️  CUKUP EDIT OBJEK "DATA" DI BAWAH INI.
   Semua isi website diambil dari sini.

   CARA MEMBACA PETUNJUK:
   • Baris yang diawali "//" adalah petunjuk, tidak tampil di website.
   • Ganti teks DI DALAM tanda kutip "..." saja. Jangan hapus tanda
     kutip, koma (,), kurung { } dan [ ].
   • Semua isi di bawah adalah CONTOH. Ganti dengan data asli Anda.
   ========================================================= */

const DATA = {
  // Nama lengkap sesuai ijazah/KTP. Tampil besar di halaman depan & footer.
  nama: "SAHBAN NURIZKKY",

  // Nama panggilan singkat (1 kata). Tampil sebagai logo di pojok kiri atas.
  panggilan: "Banz",

  // Kota tempat tinggal sekarang. Tampil di kartu "Domisili".
  kota: "Cikajang Kab Garut",

  // Nama file foto wajah. Taruh foto di folder yang sama dengan index.html.
  // Tips: foto setengah badan, latar polos, pencahayaan terang, rasio 4:5.
  foto: "foto.jpg",

  // Peran/keahlian yang bergantian diketik setelah kata "Seorang ...".
  // Isi 3–5 peran singkat (1–3 kata). Contoh lain: "Content Creator", "Desainer Grafis".
  profesi: ["Front-End Developer", "UI/UX Designer", "Pelajar Berprestasi", "Lifelong Learner"],

  // Kalimat perkenalan singkat di halaman depan (1–2 kalimat, maks ±200 karakter).
  // Rumus: [Siapa Anda] + [bidang fokus] + [nilai yang Anda tawarkan].
  ringkasan:
    "Pelajar dan front-end developer yang berfokus pada pembuatan antarmuka web yang modern, responsif, dan berorientasi pada pengalaman pengguna.",

  // Paragraf "Tentang Saya". Isi 2–3 paragraf.
  // Paragraf 1: perkenalan singkat & passion (tampil lebih besar).
  // Paragraf 2: pengalaman/kegiatan saat ini.
  // Paragraf 3: tujuan atau nilai kerja Anda.
  tentang: [
    "Saya adalah individu yang antusias di bidang teknologi, khususnya pengembangan web dan desain antarmuka pengguna.",
    "Saat ini saya menempuh pendidikan di SMPN 2 CIKAJANG sambil aktif mengembangkan berbagai proyek pribadi maupun kolaborasi. Saya terbiasa bekerja secara terstruktur, mulai dari riset kebutuhan, perancangan desain di Figma, hingga implementasi menggunakan HTML, CSS, dan JavaScript.",
    "Saya percaya bahwa produk digital yang baik lahir dari perpaduan antara fungsi, estetika, dan empati terhadap pengguna. Saya selalu terbuka untuk belajar, menerima masukan, dan berkolaborasi dalam proyek yang memberikan dampak nyata.",
  ],

  // 4 angka pencapaian di samping "Tentang Saya".
  // angka: boleh pakai "+" (contoh "10+"). label: keterangan singkat 1–3 kata.
  statistik: [
    { angka: "12+", label: "Tahun Belajar Coding" },
    { angka: "14+", label: "Proyek Diselesaikan" },
    { angka: "13", label: "Sertifikat Kompetensi" },
    { angka: "14", label: "Penghargaan Lomba" },
  ],

  // Kartu "Biodata Lengkap". Ganti hanya bagian value: "...".
  // Boleh hapus satu baris { ... }, kalau data itu tidak ingin ditampilkan.
  // Ikon bisa dicari di fontawesome.com/icons (versi gratis, tulis "fa-namaikon").
  biodata: [
    { icon: "fa-user", label: "Nama Lengkap", value: "SAHBAN NURIZKKY" },
    // Format: Kota, tanggal bulan tahun
    { icon: "fa-cake-candles", label: "Tempat, Tanggal Lahir", value: "CIKAJANG, 30 Juni 2012" },
    { icon: "fa-venus-mars", label: "Jenis Kelamin", value: "Laki-laki" },
    { icon: "fa-hands-praying", label: "Agama", value: "Islam" },
    { icon: "fa-flag", label: "Kewarganegaraan", value: "Warga Negara Indonesia" },
    // Status: Pelajar / Mahasiswa / Fresh Graduate / Bekerja
    { icon: "fa-user-graduate", label: "Status", value: "Pelajar Kelas IX" },
    // Bahasa yang dikuasai + tingkatnya
    { icon: "fa-language", label: "Bahasa", value: "Indonesia (Native), Inggris (Menengah)" },
    { icon: "fa-envelope", label: "Email", value: "nurizkisahban5@email.com" },
    // Format internasional: +62 lalu nomor tanpa angka 0 di depan
    { icon: "fa-phone", label: "Telepon / WhatsApp", value: "+62 831-6897-8050" },
    { icon: "fa-school", label: "Pendidikan Terakhir", value: "SAHBAN NURIZKKY" },
    // Cukup kecamatan & kota demi privasi
    { icon: "fa-location-dot", label: "Domisili", value: "NGAMPLANG, KECAMATAN CIKAJANG, KABUPATEN GARUT" },
    // Kesibukan/target saat ini
    { icon: "fa-bullseye", label: "Minat Karier", value: "Front-End Development & UI/UX" },
  ],

  // Alamat rumah untuk bagian peta.
  alamat: {
    // Teks alamat yang ditampilkan di atas peta.
    // Saran privasi: cukup kelurahan/kecamatan, kota, provinsi (tanpa nomor rumah).
    lengkap: "Kecamatan CIKAJANG, Ngamplang",
    // Kata kunci untuk mencari lokasi di Google Maps: nama tempat, alamat,
    // atau koordinat "lat,lng" (klik kanan di Google Maps lalu salin angkanya).
    peta: "Ngamplang, Cikajang",
  },

  // Sekolah untuk bagian peta.
  sekolah: {
    nama: "SMPN 2 CIKAJANG",                                       // Nama resmi sekolah
    alamat: "NGAMPLANG, DESA CIBODAS, KECAMATAN CIKAJANG, KABUPATEN GARUT, PROVINSI JAWA BARAT", // Alamat lengkap sekolah
    peta: "SMPN 2 cikajang",                                       // Kata kunci Google Maps (biasanya nama sekolah sudah cukup)
  },

  // Riwayat pendidikan, urut dari yang TERBARU ke yang paling lama.
  // tahun: "masuk — lulus" (pakai "Sekarang" jika masih sekolah)
  // jurusan: kosongkan "" jika tidak ada
  // ket: 1 kalimat pencapaian/kegiatan (organisasi, prestasi, nilai)
  pendidikan: [ 
    { tahun: "2023 — Sekarang", nama: "SMPN 2 CIKAJANG", jurusan: "", ket: "Murid calon president dan murid yang di kagumi para guru." },
    { tahun: "2015 — 2023", nama: "SD 3 CIBODAS", jurusan: "", ket: "Murid Tersoleh." },
    { tahun: "2013 — 2015", nama: "TK RA ALBAJURI", jurusan: "", ket: "Peraih peringkat tiga besar paralel dan perwakilan sekolah dalam Olimpiade Matematika tingkat kecamatan." },
  ],

  // Keahlian dengan bar persentase. level: angka 0–100 (tanpa tanda %).
  // Isi 4–6 keahlian. Jujur: 90+ = mahir, 70–89 = menengah, <70 = dasar.
  keahlian: [
    { nama: "HTML5 & CSS3", level: 90 },
    { nama: "JavaScript (ES6+)", level: 75 },
    { nama: "UI/UX Design — Figma", level: 80 },
    { nama: "Responsive Web Design", level: 85 },
    { nama: "Git & GitHub", level: 70 },
    { nama: "Public Speaking", level: 75 },
  ],

  // Hobi/minat. Isi 4–8 hobi singkat (1–2 kata).
  // Ikon dari fontawesome.com/icons, contoh: fa-gamepad, fa-pen, fa-mug-hot.
  hobi: [
    { icon: "fa-code", nama: "Coding" },
    { icon: "fa-pen-nib", nama: "Desain Grafis" },
    { icon: "fa-book-open", nama: "Membaca" },
    { icon: "fa-camera", nama: "Fotografi" },
    { icon: "fa-futbol", nama: "Futsal" },
    { icon: "fa-music", nama: "Musik" },
  ],

  // Kartu kontak di bagian "Kontak".
  // value: teks yang tampil. link: tujuan saat diklik.
  //  • Email     → "mailto:alamat@email.com" (form pesan juga dikirim ke email ini)
  //  • WhatsApp  → "https://wa.me/628xxxx" (62 + nomor tanpa 0, tanpa spasi/strip)
  //  • Instagram → "https://instagram.com/username"
  kontak: [
    { icon: "fa-solid fa-envelope", label: "Email", value: "rizky.pratama@email.com", link: "mailto:rizky.pratama@email.com" },
    { icon: "fa-brands fa-whatsapp", label: "WhatsApp", value: "+62 812-3456-7890", link: "https://wa.me/6281234567890" },
    { icon: "fa-brands fa-linkedin-in", label: "LinkedIn", value: "linkedin.com/in/rizkypratama", link: "https://linkedin.com/in/rizkypratama" },
  ],

  // Ikon media sosial di halaman depan. Ganti "username" dengan akun Anda.
  // Hapus satu baris { ... } jika tidak punya akun tersebut.
  sosmed: [
    { icon: "fa-brands fa-instagram", link: "https://instagram.com/rizkypratama" },
    { icon: "fa-brands fa-github", link: "https://github.com/rizkypratama" },
    { icon: "fa-brands fa-linkedin-in", link: "https://linkedin.com/in/rizkypratama" },
    { icon: "fa-brands fa-whatsapp", link: "https://wa.me/6281234567890" },
  ],
};

/* =========================================================
   Di bawah ini adalah logika website — tidak perlu diubah.
   ========================================================= */

const $ = (sel) => document.querySelector(sel);
const getPath = (obj, path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), obj);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const mapEmbed = (q) => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function initialsAvatar(name) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='#4f46e5'/><stop offset='1' stop-color='#06b6d4'/></linearGradient></defs>
    <rect width='100%' height='100%' fill='url(#g)'/>
    <text x='50%' y='54%' font-family='Arial, sans-serif' font-size='150' font-weight='700'
      fill='white' text-anchor='middle' dominant-baseline='middle'>${initials}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function render() {
  document.title = `${DATA.nama} — Portofolio`;

  document.querySelectorAll("[data-bind]").forEach((el) => {
    el.textContent = getPath(DATA, el.dataset.bind);
  });

  // Foto
  const foto = $("#foto");
  foto.onerror = () => { foto.onerror = null; foto.src = initialsAvatar(DATA.nama); };
  foto.src = DATA.foto || initialsAvatar(DATA.nama);
  foto.alt = `Foto ${DATA.nama}`;

  $("#socials").innerHTML = DATA.sosmed
    .map((s) => `<a href="${esc(s.link)}" target="_blank" rel="noopener" aria-label="Sosial media"><i class="${esc(s.icon)}"></i></a>`)
    .join("");

  $("#tentangTeks").innerHTML = DATA.tentang.map((p) => `<p>${esc(p)}</p>`).join("");

  $("#statistik").innerHTML = DATA.statistik
    .map((s) => `<div class="stat"><h3>${esc(s.angka)}</h3><p>${esc(s.label)}</p></div>`)
    .join("");

  $("#bioGrid").innerHTML = DATA.biodata
    .map((b, i) => `
      <div class="bio-item reveal" style="transition-delay:${(i % 4) * 80}ms">
        <i class="fa-solid ${esc(b.icon)}"></i>
        <div><small>${esc(b.label)}</small><strong>${esc(b.value)}</strong></div>
      </div>`)
    .join("");

  $("#timeline").innerHTML = DATA.pendidikan
    .map((p) => `
      <div class="tl-item reveal">
        <span class="tl-dot"></span>
        <div class="tl-card">
          <span class="tl-year">${esc(p.tahun)}</span>
          <h3>${esc(p.nama)}</h3>
          ${p.jurusan ? `<div class="tl-major">${esc(p.jurusan)}</div>` : ""}
          ${p.ket ? `<p>${esc(p.ket)}</p>` : ""}
        </div>
      </div>`)
    .join("");

  $("#skills").innerHTML = DATA.keahlian
    .map((k) => `
      <div class="skill">
        <div class="skill-top"><span>${esc(k.nama)}</span><span>${Number(k.level)}%</span></div>
        <div class="bar"><div class="bar-fill" data-level="${Number(k.level)}"></div></div>
      </div>`)
    .join("");

  $("#hobi").innerHTML = DATA.hobi
    .map((h) => `<span class="chip"><i class="fa-solid ${esc(h.icon)}"></i>${esc(h.nama)}</span>`)
    .join("");

  // Peta
  $("#mapRumah").src = mapEmbed(DATA.alamat.peta || DATA.alamat.lengkap);
  $("#linkRumah").href = mapLink(DATA.alamat.peta || DATA.alamat.lengkap);
  $("#mapSekolah").src = mapEmbed(DATA.sekolah.peta || DATA.sekolah.alamat);
  $("#linkSekolah").href = mapLink(DATA.sekolah.peta || DATA.sekolah.alamat);

  $("#kontakList").innerHTML = DATA.kontak
    .map((k) => `
      <a class="contact-item" href="${esc(k.link)}" target="_blank" rel="noopener">
        <i class="${esc(k.icon)}"></i>
        <div><small>${esc(k.label)}</small><strong>${esc(k.value)}</strong></div>
      </a>`)
    .join("");

  $("#tahun").textContent = new Date().getFullYear();
}

/* ---------- Tema gelap / terang ---------- */
function initTheme() {
  const btn = $("#themeToggle");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(saved || (prefersDark ? "dark" : "light"));

  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    btn.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  }
}

/* ---------- Navbar ---------- */
function initNav() {
  const nav = $("#nav");
  const menu = $("#menu");
  const burger = $("#burger");
  const links = [...menu.querySelectorAll("a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));

  burger.addEventListener("click", () => {
    menu.classList.toggle("open");
    burger.innerHTML = menu.classList.contains("open") ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  links.forEach((a) => a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));

  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    const pos = window.scrollY + window.innerHeight / 3;
    let current = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= pos) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Efek mengetik ---------- */
function initTyping() {
  const el = $("#typed");
  const words = DATA.profesi;
  let w = 0, c = 0, deleting = false;

  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
    else { deleting = false; w = (w + 1) % words.length; }
    setTimeout(tick, deleting ? 45 : 90);
  })();
}

/* ---------- Animasi muncul saat scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      e.target.querySelectorAll(".bar-fill").forEach((b) => (b.style.width = b.dataset.level + "%"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

/* ---------- Form kontak (membuka aplikasi email) ---------- */
function initForm() {
  const email = (DATA.kontak.find((k) => k.link.startsWith("mailto:")) || {}).value || "";
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = $("#fNama").value.trim();
    const dari = $("#fEmail").value.trim();
    const pesan = $("#fPesan").value.trim();
    const subject = encodeURIComponent(`Pesan dari ${nama}`);
    const body = encodeURIComponent(`${pesan}\n\n— ${nama} (${dari})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    toast("Membuka aplikasi email Anda...");
    e.target.reset();
  });
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- Jalankan ---------- */
document.addEventListener("DOMContentLoaded", () => {
  render();
  initTheme();
  initNav();
  initTyping();
  initReveal();
  initForm();
});
