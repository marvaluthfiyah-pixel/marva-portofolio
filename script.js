/* ===== DATA: edit konten di sini ===== */
const experiences = [
  ["PKM - Kegiatan Mengajar", "Berpartisipasi dalam kegiatan pengabdian masyarakat dengan memberikan pembelajaran kepada siswa sekolah dasar.", "2024"],
  ["PSC – Kegiatan Biru Muda", "Berpartisipasi dalam kegiatan sosial melalui aktivitas mengajar dan berbagi ilmu kepada anak-anak.", "2024"],
  ["PSC – Peduli Kasih", "Terlibat dalam kegiatan sosial dengan memberikan pendampingan dan pembelajaran kepada anak-anak di panti sosial.", ""],
  ["Panitia Grapasprada 2025 - Korlap", "Berperan sebagai bagian dari divisi Koordinator Lapangan (Korlap) dalam kegiatan Grapasprada 2025. Bertanggung jawab membantu mengoordinasikan jalannya kegiatan di lapangan serta memastikan pelaksanaan acara berjalan sesuai dengan susunan kegiatan.", "2025"],
  ["Panitia IT Fest 5.0 – Divisi Fun Game", "Menjadi panitia pada divisi Fun Game yang bertanggung jawab dalam pelaksanaan turnamen Mobile Legends dan PlayStation (PS). Terlibat dalam membantu persiapan serta mendukung kelancaran jalannya pertandingan selama acara berlangsung.", "2025"],
  ["Panitia IP Routing – Divisi Konsumsi", "Berpartisipasi sebagai panitia divisi konsumsi dalam kegiatan IP Routing. Bertugas membantu mempersiapkan dan mengatur kebutuhan konsumsi untuk mendukung kelancaran kegiatan.", "2025"]
];

// Jumlah foto per project (default 3). Contoh: { 4: 2, 5: 4 } = project 4 punya 2 foto, project 5 punya 4 foto
const photoCount = { 4: 2, 5: 4 };

// Tiap proyek: [judul, latar, tujuan, peran, proses, tags]. Foto: assets/p{no}-{urutan} (jpg/jpeg/png/webp)
const projects = [
  ["Project 1 - ParmaFood Web",
    ["Kampus belum memiliki fasilitas kantin.", "Mahasiswa membutuhkan alternatif untuk melakukan pemesanan makanan di lingkungan kampus."],
    ["Mengembangkan website ParmaFood sebagai platform pemesanan makanan secara digital."],
    ["Mengembangkan bagian frontend website.", "Membuat UML, khususnya Use Case Diagram."],
    ["Mengidentifikasi kebutuhan aplikasi.", "Membuat Use Case Diagram untuk menggambarkan interaksi pengguna dengan sistem.", "Mengembangkan tampilan frontend berdasarkan rancangan aplikasi."],
    ["Frontend", "UML", "Use Case Diagram"]],
  ["Project 2 - Sistem Monitoring Budidaya Ikan Lele Berbasis IoT",
    ["Banyak peternak ikan lele mengalami kegagalan panen.", "Kualitas air menjadi salah satu faktor yang perlu diperhatikan dalam budidaya ikan lele."],
    ["Merancang sistem monitoring kualitas air kolam menggunakan teknologi IoT."],
    ["Menyusun keseluruhan rancangan sistem secara mandiri.", "Menentukan komponen, sensor, dan teknologi yang digunakan.", "Merancang integrasi perangkat keras dan perangkat lunak."],
    ["Menentukan parameter kualitas air: pH, suhu, dan kekeruhan.", "Menggunakan ESP32 dan sensor untuk membaca kondisi air.", "Menggunakan MQTT (HiveMQ) untuk komunikasi data.", "Menggunakan Firebase Realtime Database untuk penyimpanan data dan dashboard untuk menampilkan informasi."],
    ["ESP32", "MQTT", "HiveMQ", "Firebase"]],
  ["Project 3 - Analisis Performa Jaringan WiFi Kampus",
    ["Jaringan WiFi kampus terkadang mengalami penurunan performa.", "Ingin mengetahui apakah gangguan terjadi di seluruh ruangan atau hanya pada area tertentu."],
    ["Menganalisis performa jaringan WiFi pada beberapa area kampus.", "Mengetahui pengaruh jumlah pengguna aktif terhadap bandwidth dan stabilitas jaringan."],
    ["Melakukan pengujian menggunakan Fing.", "Melakukan konfigurasi IP.", "Mengumpulkan dan menganalisis data pengujian.", "Menyusun laporan penelitian."],
    ["Melakukan pengujian pada beberapa access point.", "Menggunakan Fing, iPerf, dan Wireshark untuk mendukung pengujian.", "Membandingkan hasil pengukuran antar area dan kondisi jumlah pengguna.", "Mendokumentasikan hasil dalam laporan penelitian."],
    ["Fing", "iPerf", "Wireshark"]],
  ["Project 4 - Perbandingan Sistem Operasi Linux Fedora dan Ubuntu",
    ["Terdapat berbagai distribusi Linux dengan karakteristik dan fitur yang berbeda.", "Diperlukan pemahaman mengenai perbedaan Fedora dan Ubuntu untuk mengetahui karakteristik masing-masing sistem operasi."],
    ["Membandingkan Fedora dan Ubuntu berdasarkan beberapa aspek, seperti fitur, tampilan, pengelolaan paket, dan penggunaan sistem.", "Melakukan pengamatan untuk mengetahui kelebihan dan perbedaan kedua distribusi Linux."],
    ["Melakukan instalasi dan eksplorasi sistem operasi.", "Mengamati fitur dan lingkungan desktop.", "Mengumpulkan informasi mengenai perbedaan Fedora dan Ubuntu.", "Menyusun hasil perbandingan."],
    ["Menyiapkan Fedora dan Ubuntu sebagai objek perbandingan.", "Mengamati fitur dan karakteristik masing-masing sistem operasi.", "Membandingkan aspek penggunaan, pengelolaan aplikasi, dan lingkungan desktop.", "Menyusun hasil pengamatan untuk mengetahui perbedaannya."],
    ["Linux", "Fedora", "Ubuntu"]],
  ["Project 5 - Penyuluhan Antikorupsi dalam Praktik Jual Beli Bangku Sekolah",
    ["Adanya praktik jual beli bangku sekolah yang berpotensi menjadi bentuk penyalahgunaan wewenang dan pungutan tidak semestinya.", "Masih diperlukan edukasi mengenai bahaya dan dampak praktik tersebut."],
    ["Meningkatkan kesadaran masyarakat mengenai praktik korupsi dalam jual beli bangku sekolah.", "Melakukan penyuluhan melalui video edukasi dan media sosial Instagram serta TikTok."],
    ["Melakukan wawancara dengan pelaku terkait praktik jual beli bangku sekolah.", "Berpartisipasi dalam pembuatan video edukasi antikorupsi.", "Membantu penyebaran materi penyuluhan melalui Instagram dan TikTok."],
    ["Mengidentifikasi permasalahan praktik jual beli bangku sekolah.", "Melakukan wawancara untuk memperoleh informasi terkait permasalahan.", "Menyusun materi edukasi dan membuat video penyuluhan.", "Memanfaatkan Instagram dan TikTok sebagai media penyebaran karena dapat menjangkau masyarakat secara lebih luas."],
    ["Instagram", "TikTok", "Video Edukasi"]],
  ["Project 6 - Perancangan Modifikasi Game Tic-Tac-Toe (Animal Tic Tac Arena)",
    ["Game Tic-Tac-Toe memiliki konsep permainan sederhana yang dapat dikembangkan menjadi lebih menarik.", "Diperlukan inovasi konsep dan fitur agar permainan memiliki pengalaman bermain yang berbeda."],
    ["Mengembangkan konsep modifikasi permainan Tic-Tac-Toe.", "Menentukan mekanisme permainan, aturan, dan fitur melalui Game Design Document (GDD).", "Merancang tampilan antarmuka dan prototipe menggunakan Figma."],
    ["Menyusun konsep modifikasi permainan.", "Membuat Game Design Document (GDD).", "Merancang UI/UX permainan menggunakan Figma.", "Menentukan alur dan tampilan permainan."],
    ["Mengidentifikasi konsep dasar permainan Tic-Tac-Toe.", "Menentukan ide modifikasi, aturan, dan mekanisme permainan.", "Mendokumentasikan konsep melalui GDD.", "Membuat desain antarmuka dan prototipe menggunakan Figma agar gambaran permainan lebih mudah divisualisasikan."],
    ["Figma", "GDD", "UI/UX"]],
  ["Project 7 - Praktik Pembuatan Kabel UTP dan Simulasi Jaringan Komputer",
    ["Memahami dasar pembangunan jaringan komputer, mulai dari media transmisi hingga konfigurasi jaringan.", "Diperlukan praktik langsung untuk memahami proses pembuatan kabel dan perancangan jaringan."],
    ["Mempraktikkan pembuatan kabel UTP sebagai media penghubung jaringan.", "Merancang dan menyimulasikan jaringan komputer menggunakan Cisco Packet Tracer."],
    ["Melakukan praktik pembuatan kabel UTP dan pemasangan konektor RJ45.", "Merancang topologi jaringan menggunakan Cisco Packet Tracer.", "Melakukan konfigurasi jaringan sesuai rancangan.", "Mendokumentasikan praktik melalui video dan presentasi."],
    ["Menyiapkan kabel UTP dan konektor RJ45.", "Melakukan penyusunan kabel dan pemasangan konektor.", "Membuat rancangan topologi jaringan pada Cisco Packet Tracer.", "Melakukan konfigurasi dan pengujian konektivitas.", "Merekam proses pengerjaan dalam bentuk video dan mempresentasikan hasilnya."],
    ["Cisco Packet Tracer", "UTP/RJ45"]],
  ["Project 8 - Perancangan AI-Based Budget Planner pada Aplikasi Alfagift",
    ["Pengguna aplikasi belanja online membutuhkan bantuan untuk mengelola pengeluaran saat berbelanja.", "Belum optimalnya perencanaan anggaran belanja dapat menyebabkan pengguna kesulitan menyesuaikan pembelian dengan budget yang dimiliki."],
    ["Merancang fitur Budget Planner berbasis AI pada aplikasi Alfagift.", "Mengintegrasikan Artificial Intelligence (AI), Knowledge Management (KM), dan Decision Support System (DSS) untuk membantu pengguna merencanakan anggaran belanja.", "Memberikan rekomendasi produk berdasarkan anggaran dan kebutuhan pengguna."],
    ["Mengidentifikasi permasalahan dan kebutuhan pengguna.", "Merancang konsep fitur pengelolaan anggaran.", "Menyusun konsep integrasi AI, KM, dan DSS.", "Merancang alur penggunaan fitur dan rekomendasi belanja."],
    ["Mengidentifikasi kebutuhan pengguna dalam mengelola anggaran belanja.", "Merancang konsep Budget Planner yang terintegrasi dengan aplikasi Alfagift.", "Menggunakan AI untuk mendukung pemberian rekomendasi belanja.", "Menerapkan konsep KM sebagai pengelolaan informasi dan pengetahuan terkait produk.", "Menggunakan DSS untuk membantu menentukan pilihan belanja berdasarkan anggaran dan kebutuhan.", "Menyusun rancangan fitur agar proses perencanaan belanja lebih terarah."],
    ["AI", "KM", "DSS", "UI Mockup"]]
];

/* ===== RENDER ===== */
const li = a => a.map(t => `<li>${t}</li>`).join("");

document.getElementById("exp-grid").innerHTML = experiences.map(([t, d, y], i) => `
  <article class="card">
    <img src="assets/exp-${i + 1}.jpg" alt="Dokumentasi ${t}" loading="lazy">
    <h3>${t}</h3><p>${d}</p>${y ? `<small>(${y})</small>` : ""}
  </article>`).join("");

document.getElementById("proj-list").innerHTML = projects.map(([title, bg, goal, role, proc, tags], i) => `
  <article class="proj">
    <h3>${title.toUpperCase()}</h3>
    <div class="pbody">
      <h4>Latar Belakang dan Permasalahan</h4><ul>${li(bg)}</ul>
      <h4>Tujuan dan Konsep Solusi</h4><ul>${li(goal)}</ul>
      <h4>Peran dan Kontribusi</h4><ul>${li(role)}</ul>
      <h4>Proses Pengerjaan dan Alasan</h4><ul>${li(proc)}</ul>
      <div class="tags">${tags.map(t => `<span>${t}</span>`).join("")}</div>
    </div>
    <div class="gallery">${Array.from({ length: photoCount[i + 1] || 3 }, (_, k) => k + 1).map(n => `<img src="assets/p${i + 1}-${n}.jpg" alt="Dokumentasi ${title} ${n}" loading="lazy">`).join("")}</div>
  </article>`).join("");

/* ===== NAVBAR ===== */
const menu = document.getElementById("menu"), burger = document.getElementById("burger");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

/* ===== LIGHTBOX ===== */
const lb = document.getElementById("lightbox");
document.addEventListener("click", e => {
  if (e.target.matches(".gallery img:not(.empty)")) { lb.querySelector("img").src = e.target.src; lb.hidden = false; }
  else if (!lb.hidden) lb.hidden = true;
});
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

/* ===== FOTO: coba ekstensi jpg/jpeg/png/webp otomatis, lalu placeholder ===== */
const EXT = ["jpg", "jpeg", "png", "webp"];
const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect fill="#ddd" width="100%" height="100%"/><text x="50%" y="50%" text-anchor="middle" fill="#777" font-family="Arial">Foto belum ditambahkan</text></svg>');
function imgFallback(img) {
  const src = img.getAttribute("src") || "";
  if (!src.startsWith("assets/")) return;
  if (!img.dataset.list) {
    const base = src.replace(/\.\w+$/, "");
    const orig = src.split(".").pop();
    const bases = [base, base.replace(/^assets\/(.)/, (m, c) => "assets/" + c.toUpperCase())];
    const exts = [orig, ...EXT.filter(x => x !== orig)];
    img.dataset.list = JSON.stringify(bases.flatMap(b => exts.map(x => b + "." + x)));
    img.dataset.n = 0;
  }
  const list = JSON.parse(img.dataset.list);
  const n = +img.dataset.n + 1;
  if (n < list.length) { img.dataset.n = n; img.src = list[n]; }
  else { img.classList.add("empty"); img.src = PLACEHOLDER; }
}
document.addEventListener("error", e => { if (e.target.tagName === "IMG") imgFallback(e.target); }, true);
document.querySelectorAll("img").forEach(i => { if (i.complete && i.naturalWidth === 0) imgFallback(i); });
/* ===== ANIMASI ===== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Skeleton shimmer: hilang saat foto selesai dimuat
const markLoaded = i => i.classList.add("loaded");
document.addEventListener("load", e => { if (e.target.tagName === "IMG") markLoaded(e.target); }, true);
document.querySelectorAll("img").forEach(i => { if (i.complete && i.naturalWidth) markLoaded(i); });

// Lottie (animasi panah/titik berdenyut; ganti animationData dengan JSON dari LottieFiles kalau mau)
const pulse = {v:"5.7.0",fr:30,ip:0,op:60,w:100,h:100,layers:[{ty:4,nm:"d",ind:1,ip:0,op:60,st:0,ks:{o:{a:0,k:100},p:{a:0,k:[50,50,0]},a:{a:0,k:[0,0,0]},r:{a:0,k:0},s:{a:1,k:[{t:0,s:[50,50,100],i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}},{t:30,s:[100,100,100],i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}},{t:60,s:[50,50,100]}]}},shapes:[{ty:"gr",it:[{ty:"el",p:{a:0,k:[0,0]},s:{a:0,k:[60,60]}},{ty:"fl",c:{a:0,k:[.94,.6,.56,1]},o:{a:0,k:100}},{ty:"tr",p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100}}]}]}]};
if (window.lottie) lottie.loadAnimation({ container: document.getElementById("lottie-scroll"), renderer: "svg", loop: true, autoplay: !reduce, animationData: pulse });

if (!reduce) {
  // Lenis (smooth scroll)
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -64 }); }
    }));
  }

  // Vanta.js (hanya desktop, supaya HP tidak berat)
  if (window.VANTA && innerWidth > 820) {
    VANTA.NET({ el: "#vanta", mouseControls: true, touchControls: false, gyroControls: false, scale: 1, color: 0x9a6f0f, backgroundColor: 0xefeeec, points: 8, maxDistance: 20, spacing: 18 });
  }

  // GSAP + ScrollTrigger
  if (window.gsap && window.ScrollTrigger) {
    gsap.from(".hero h1, .hero .pill, .hero .sub", { y: 40, opacity: 0, duration: 0.9, stagger: 0.15, ease: "power3.out" });
    gsap.from(".hero .polaroid", { scale: 0.85, rotate: -8, opacity: 0, duration: 1, ease: "back.out(1.6)" });
    gsap.to(".hero .polaroid", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    gsap.utils.toArray(".wrap h2, .two > *, .contact > *, .thanks > *").forEach(el =>
      gsap.from(el, { y: 50, opacity: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }));

    gsap.set(".card, .proj", { opacity: 0, y: 60 });
    ScrollTrigger.batch(".card, .proj", { start: "top 88%", once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }) });

    // Efek hover kartu: tilt 3D mengikuti kursor
    document.querySelectorAll(".card").forEach(c => {
      gsap.set(c, { transformPerspective: 800 });
      const rx = gsap.quickTo(c, "rotationX", { duration: 0.4 }), ry = gsap.quickTo(c, "rotationY", { duration: 0.4 });
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      c.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });

    // Rough Notation: coretan tangan saat terlihat
    if (window.RoughNotation) {
      const mark = (sel, opts) => document.querySelectorAll(sel).forEach(el => {
        const a = RoughNotation.annotate(el, opts);
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => a.show() });
      });
      mark(".edu b", { type: "highlight", color: "rgba(245,197,24,.45)", multiline: true, animationDuration: 900 });
      mark(".proj h3", { type: "underline", color: "#fff", strokeWidth: 3, multiline: true, animationDuration: 1000 });
    }
  }

  // Motion (Framer Motion): micro-interaction spring
  if (window.Motion) {
    const { animate } = Motion, spring = { type: "spring", stiffness: 380, damping: 18 };
    document.querySelectorAll(".pill, .tags span, #burger, .contact li").forEach(el => {
      el.addEventListener("pointerenter", () => animate(el, { scale: 1.06 }, spring));
      el.addEventListener("pointerleave", () => animate(el, { scale: 1 }, spring));
      el.addEventListener("pointerdown", () => animate(el, { scale: 0.94 }, spring));
      el.addEventListener("pointerup", () => animate(el, { scale: 1.06 }, spring));
    });
  }
}
/* ===== GLOBE GALERI PROJECT ===== */
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const globes = [];

document.querySelectorAll(".gallery").forEach(g => {
  const items = [...g.querySelectorAll("img")];
  if (!items.length) return;
  g.classList.add("globe");
  g.insertAdjacentHTML("afterbegin", '<span class="orb" aria-hidden="true"></span>');
  g.insertAdjacentHTML("beforeend", '<small class="hint">Geser untuk memutar · klik foto untuk memperbesar</small>');

  const s = { g, items, ang: Math.random() * 6.28, tilt: -0.2, drag: false, hover: false, vis: false, moved: 0, x: 0 };
  g.addEventListener("pointerdown", e => { s.drag = true; s.moved = 0; s.x = e.clientX; });
  addEventListener("pointermove", e => {
    if (!s.drag) return;
    const dx = e.clientX - s.x; s.x = e.clientX;
    s.moved += Math.abs(dx); s.ang += dx * 0.012;
  });
  addEventListener("pointerup", () => { s.drag = false; });
  addEventListener("pointercancel", () => { s.drag = false; });
  g.addEventListener("mouseenter", () => { s.hover = true; });
  g.addEventListener("mouseleave", () => { s.hover = false; });
  // kalau habis digeser, jangan dianggap klik (supaya lightbox tidak terbuka)
  g.addEventListener("click", e => { if (s.moved > 6) { e.stopPropagation(); e.preventDefault(); s.moved = 0; } }, true);
  new IntersectionObserver(([en]) => { s.vis = en.isIntersecting; }).observe(g);
  globes.push(s);
});

function drawGlobe(s) {
  const { g, items } = s, N = items.length;
  const R = Math.max(70, Math.min(g.clientWidth / 2 - 80, 135));
  g.style.setProperty("--r", R * 2 + "px");
  items.forEach((el, i) => {
    const lon = s.ang + i * 2 * Math.PI / N, lat = ((i % 3) - 1) * 0.38;
    const x = R * Math.cos(lat) * Math.sin(lon);
    const y0 = R * Math.sin(lat), z0 = R * Math.cos(lat) * Math.cos(lon);
    const y = y0 * Math.cos(s.tilt) - z0 * Math.sin(s.tilt);
    const z = y0 * Math.sin(s.tilt) + z0 * Math.cos(s.tilt);
    const d = (z + R) / (2 * R); // 0 = paling belakang, 1 = paling depan
    el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${0.65 + 0.55 * d})`;
    el.style.opacity = 0.4 + 0.6 * d;
    el.style.zIndex = Math.round(d * 100);
  });
}

globes.forEach(drawGlobe);
(function loop() {
  globes.forEach(s => {
    if (!s.vis) return;
    if (!s.drag && !s.hover && !still) s.ang += 0.006; // kecepatan putar
    drawGlobe(s);
  });
  requestAnimationFrame(loop);
})();