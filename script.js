/* ===== CONTENT (English) ===== */
const educationList = [
  {
    period: "2024 – Present",
    school: "Universitas Paramadina",
    major: "Bachelor's Degree in Informatics",
    img: "assets/edu-2.jpg",
    caption: "Universitas Paramadina",
    tag: "Undergraduate",
    highlights: ["System Analysis", "Database & IoT", "Computer Networks"]
  },
  {
    period: "2021 – 2024",
    school: "MA Negeri 2 Kabupaten Bekasi",
    major: "Natural Sciences",
    img: "assets/edu-1.jpg",
    caption: "MAN 2 Kabupaten Bekasi",
    tag: "Graduation",
    highlights: ["Mathematics", "Physics & Chemistry", "Scientific Research"]
  }
];

const experiences = [
  ["PKM – Teaching Activity", "Took part in a community service program by teaching elementary school students.", "2024"],
  ["PSC – Biru Muda Activity", "Took part in a social activity by teaching and sharing knowledge with children.", "2024"],
  ["PSC – Peduli Kasih", "Joined a social activity by mentoring and teaching children at a social care home.", "2024"],
  ["Grapasprada 2025 Committee – Field Coordinator", "Served in the Field Coordinator division for Grapasprada 2025, helping coordinate on-site activities and making sure the event ran according to the schedule.", "2025"],
  ["IT Fest 5.0 Committee – Fun Game Division", "Committee member of the Fun Game division, responsible for the Mobile Legends and PlayStation (PS) tournaments. Helped with preparation and kept the matches running smoothly.", "2025"],
  ["IP Routing Committee – Consumption Division", "Committee member of the consumption division for the IP Routing event. Helped prepare and manage catering needs to keep the event running smoothly.", "2025"]
];

const projects = [
  ["ParmaFood Web",
    ["The campus has no canteen facility.", "Students need an alternative way to order food on campus."],
    ["Build ParmaFood, a website for ordering food digitally."],
    ["Developed the website frontend.", "Created UML diagrams, especially the Use Case Diagram."],
    ["Identified the application requirements.", "Drew a Use Case Diagram to show how users interact with the system.", "Built the frontend interface based on the application design."],
    ["Frontend", "UML", "Use Case Diagram"]],
  ["IoT-Based Catfish Farming Monitoring System",
    ["Many catfish farmers suffer failed harvests.", "Water quality is a key factor in catfish farming."],
    ["Design a pond water-quality monitoring system using IoT technology."],
    ["Designed the entire system independently.", "Selected the components, sensors, and technologies.", "Designed the hardware and software integration."],
    ["Defined the water-quality parameters: pH, temperature, and turbidity.", "Used an ESP32 and sensors to read water conditions.", "Used MQTT (HiveMQ) for data communication.", "Used Firebase Realtime Database for storage and a dashboard to display the data."],
    ["ESP32", "MQTT", "HiveMQ", "Firebase"]],
  ["Campus WiFi Network Performance Analysis",
    ["Campus WiFi performance sometimes drops.", "We wanted to know whether the problem affects every room or only certain areas."],
    ["Analyze WiFi performance in several campus areas.", "Find out how the number of active users affects bandwidth and network stability."],
    ["Ran tests with Fing.", "Configured IP settings.", "Collected and analyzed the test data.", "Wrote the research report."],
    ["Tested several access points.", "Used Fing, iPerf, and Wireshark to support the tests.", "Compared measurements across areas and user loads.", "Documented the results in a research report."],
    ["Fing", "iPerf", "Wireshark"]],
  ["Linux Comparison: Fedora vs Ubuntu",
    ["Linux distributions come with different characteristics and features.", "Understanding the differences between Fedora and Ubuntu helps explain what makes each system unique."],
    ["Compare Fedora and Ubuntu on features, appearance, package management, and system usage.", "Observe both distributions to identify their strengths and differences."],
    ["Installed and explored the operating systems.", "Observed features and desktop environments.", "Gathered information on the differences between Fedora and Ubuntu.", "Compiled the comparison results."],
    ["Prepared Fedora and Ubuntu as comparison subjects.", "Observed the features and characteristics of each system.", "Compared usage, application management, and desktop environments.", "Summarized the observations to show how they differ."],
    ["Linux", "Fedora", "Ubuntu"]],
  ["Anti-Corruption Campaign: School Seat Selling",
    ["The practice of selling school seats can amount to abuse of authority and improper fees.", "Public education about its dangers and impact is still needed."],
    ["Raise public awareness of corruption in school seat selling.", "Run the campaign through educational videos and social media (Instagram and TikTok)."],
    ["Interviewed a person involved in the practice of selling school seats.", "Took part in producing the anti-corruption educational video.", "Helped distribute the campaign material on Instagram and TikTok."],
    ["Identified the problem of school seat selling.", "Conducted interviews to gather information.", "Prepared the educational material and produced the campaign video.", "Used Instagram and TikTok as channels because they reach a wider audience."],
    ["Instagram", "TikTok", "Educational Video"]],
  ["Tic-Tac-Toe Game Modification Design",
    ["Tic-Tac-Toe has a simple concept that can be made more engaging.", "New concepts and features are needed to give players a different experience."],
    ["Develop a modified Tic-Tac-Toe game concept (Animal Tic Tac Arena).", "Define mechanics, rules, and features in a Game Design Document (GDD).", "Design the interface and prototype in Figma."],
    ["Drafted the game modification concept.", "Wrote the Game Design Document (GDD).", "Designed the game UI/UX in Figma.", "Defined the game flow and screens."],
    ["Identified the core concept of Tic-Tac-Toe.", "Decided on the modification ideas, rules, and mechanics.", "Documented the concept in the GDD.", "Built the interface design and prototype in Figma so the game is easier to visualize."],
    ["Figma", "GDD", "UI/UX"]],
  ["UTP Cable Practice & Computer Network Simulation",
    ["Learning the basics of building a computer network, from transmission media to configuration.", "Hands-on practice is needed to understand cable making and network design."],
    ["Practice making UTP cables as network connection media.", "Design and simulate a computer network in Cisco Packet Tracer."],
    ["Made UTP cables and attached RJ45 connectors.", "Designed the network topology in Cisco Packet Tracer.", "Configured the network according to the design.", "Documented the practice through video and presentation."],
    ["Prepared UTP cables and RJ45 connectors.", "Arranged the wires and attached the connectors.", "Built the network topology in Cisco Packet Tracer.", "Configured the network and tested connectivity.", "Recorded the process on video and presented the results."],
    ["Cisco Packet Tracer", "UTP / RJ45"]],
  ["AI-Based Budget Planner for the Alfagift App",
    ["Online shoppers need help managing their spending.", "Weak budget planning makes it hard to keep purchases within budget."],
    ["Design an AI-based Budget Planner feature for the Alfagift app.", "Integrate Artificial Intelligence (AI), Knowledge Management (KM), and a Decision Support System (DSS) to help users plan their shopping budget.", "Recommend products based on the user's budget and needs."],
    ["Identified user problems and needs.", "Designed the budget management feature concept.", "Drafted how AI, KM, and DSS are integrated.", "Designed the feature flow and shopping recommendations."],
    ["Identified user needs in managing shopping budgets.", "Designed a Budget Planner concept integrated with the Alfagift app.", "Used AI to support shopping recommendations.", "Applied KM to manage product information and knowledge.", "Used DSS to help choose purchases based on budget and needs.", "Drafted the feature design so shopping planning is more focused."],
    ["AI", "KM", "DSS", "UI Mockup"]]
];

const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));
const li = a => a.map(t => `<li>${esc(t)}</li>`).join("");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let tabHidden = document.hidden;
document.addEventListener("visibilitychange", () => { tabHidden = document.hidden; });

/* ===== NAVBAR + COLOR MARKERS ===== */
const menu = document.getElementById("menu"), burger = document.getElementById("burger");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

const navLinks = [...menu.querySelectorAll("a"), ...document.querySelectorAll(".dots-nav a")];
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  const ac = getComputedStyle(en.target).getPropertyValue("--ac").trim();
  if (ac) document.documentElement.style.setProperty("--cur", ac);
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll(".sec[id]").forEach(s => spy.observe(s));

/* ===== PHOTOS: fallback jpg/jpeg/png/webp ===== */
const EXT = ["jpg", "jpeg", "png", "webp"];
const PLACEHOLDER = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect fill="#ddd" width="100%" height="100%"/><text x="50%" y="50%" text-anchor="middle" fill="#777" font-family="Arial">Photo not added yet</text></svg>');
function imgFallback(img) {
  const src = img.getAttribute("src") || "";
  if (!src.startsWith("assets/")) return;
  if (!img.dataset.list) {
    const base = src.replace(/\.\w+$/, ""), orig = src.split(".").pop();
    const bases = [base, base.replace(/^assets\/(.)/, (m, c) => "assets/" + c.toUpperCase())];
    const exts = [orig, ...EXT.filter(x => x !== orig)];
    img.dataset.list = JSON.stringify(bases.flatMap(b => exts.map(x => b + "." + x)));
    img.dataset.n = 0;
  }
  const list = JSON.parse(img.dataset.list), n = +img.dataset.n + 1;
  if (n < list.length) { img.dataset.n = n; img.src = list[n]; }
  else { img.classList.add("empty"); img.src = PLACEHOLDER; }
}
document.addEventListener("error", e => { if (e.target.tagName === "IMG") imgFallback(e.target); }, true);
document.addEventListener("load", e => { if (e.target.tagName === "IMG") e.target.classList.add("loaded"); }, true);
document.querySelectorAll("img").forEach(i => {
  if (i.complete && i.naturalWidth === 0) imgFallback(i);
  else if (i.complete) i.classList.add("loaded");
});

/* ===== EDUCATION: Interactive 3D Polaroid Deck & Timeline ===== */
const eduStage = document.getElementById("edu-stage");
eduStage.className = "edu-stage rv";
eduStage.innerHTML = `
  <div class="edu-tabs" role="tablist" aria-label="Education history">
    ${educationList.map((e, i) => `
      <button class="edu-tab ${i === 0 ? "on" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-idx="${i}">
        <span class="edu-node">0${i + 1}</span>
        <div class="edu-meta">
          <small>${esc(e.period)}</small>
          <b>${esc(e.school)}</b>
          <span>${esc(e.major)}</span>
          <div class="edu-chips">${e.highlights.map(h => `<i>${esc(h)}</i>`).join("")}</div>
        </div>
      </button>
    `).join("")}
  </div>
  <div class="edu-deck" title="Click to switch photo">
    <span class="edu-halo" aria-hidden="true"></span>
    ${educationList.map((e, i) => `
      <figure class="polaroid ${i === 0 ? "front" : "back"}" data-idx="${i}">
        <img src="${esc(e.img)}" alt="${esc(e.school)}">
        <figcaption><span>${esc(e.caption)}</span><em>${esc(e.tag)}</em></figcaption>
      </figure>
    `).join("")}
    <small class="edu-hint">Click card or timeline to switch · Move cursor for 3D tilt</small>
  </div>`;

let eduActive = 0, eduTiltX = 0, eduTiltY = 0;
const eduTabs = [...eduStage.querySelectorAll(".edu-tab")];
const polaroids = [...eduStage.querySelectorAll(".polaroid")];
const eduDeck = eduStage.querySelector(".edu-deck");

function renderPolaroids() {
  polaroids.forEach((p, i) => {
    const isFront = i === eduActive;
    p.classList.toggle("front", isFront);
    p.classList.toggle("back", !isFront);
    if (isFront) {
      p.style.transform = `translate3d(0, -6px, 30px) rotateX(${eduTiltX}deg) rotateY(${eduTiltY}deg) rotateZ(-2deg) scale(1)`;
    } else {
      p.style.transform = `translate3d(26px, 18px, -40px) rotateZ(7deg) scale(0.9)`;
    }
  });
}

function setEdu(idx) {
  eduActive = idx;
  eduTabs.forEach((t, i) => {
    const on = i === idx;
    t.classList.toggle("on", on);
    t.setAttribute("aria-selected", on);
  });
  renderPolaroids();
}

eduTabs.forEach((t, i) => t.addEventListener("click", () => setEdu(i)));
eduDeck.addEventListener("click", () => setEdu((eduActive + 1) % educationList.length));
if (!still) {
  eduDeck.addEventListener("pointermove", e => {
    const r = eduDeck.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    eduTiltY = nx * 16;
    eduTiltX = -ny * 14;
    renderPolaroids();
  });
  eduDeck.addEventListener("pointerleave", () => {
    eduTiltX = 0; eduTiltY = 0;
    renderPolaroids();
  });
}
renderPolaroids();

/* ===== PROJECT GLOBE ===== */
const stage = document.getElementById("proj-list");
stage.className = "pglobe";
stage.innerHTML = '<span class="orb" aria-hidden="true"></span>' +
  projects.map(([t], i) => `<button class="pcard" type="button" aria-label="Open ${esc(t)}"><img src="assets/p${i + 1}-1.jpg" alt="${esc(t)}"><b>${String(i + 1).padStart(2, "0")}</b><span>${esc(t)}</span></button>`).join("") +
  '<small class="hint">Drag to rotate · Hover to zoom · Click a project to open it</small>';

const modal = document.createElement("div");
modal.id = "pmodal"; modal.hidden = true;
modal.innerHTML = '<div class="pm-box" role="dialog" aria-modal="true" data-lenis-prevent><button class="pm-x" type="button" aria-label="Close">&times;</button><div class="pm-body"></div></div>';
document.body.appendChild(modal);

let lastTrigger = null;
function openProject(i) {
  lastTrigger = document.activeElement;
  const [t, bg, goal, role, proc, tags] = projects[i];
  modal.querySelector(".pm-body").innerHTML = `
    <h3>Project ${i + 1} – ${esc(t)}</h3>
    <div class="pm-grid">
      <img class="pm-img" src="assets/p${i + 1}-1.jpg" alt="${esc(t)}">
      <div class="pm-text">
        <h4>Background &amp; Problem</h4><ul>${li(bg)}</ul>
        <h4>Goal &amp; Solution Concept</h4><ul>${li(goal)}</ul>
        <h4>Role &amp; Contribution</h4><ul>${li(role)}</ul>
        <h4>Process &amp; Rationale</h4><ul>${li(proc)}</ul>
        <div class="tags">${tags.map(x => `<span>${esc(x)}</span>`).join("")}</div>
      </div>
    </div>`;
  modal.hidden = false;
  document.documentElement.style.overflow = "hidden";
  if (window.__lenis) window.__lenis.stop();
  modal.querySelector(".pm-box").scrollTop = 0;
  modal.querySelector(".pm-x").focus();
}
function closeProject() {
  modal.hidden = true;
  document.documentElement.style.overflow = "";
  if (window.__lenis) window.__lenis.start();
  if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
}
modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("pm-x")) closeProject(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeProject(); });

const cards = [...stage.querySelectorAll(".pcard")], N = cards.length;
const pts = cards.map((_, i) => {
  const lon = i * 2 * Math.PI / N, lat = i % 2 ? 0.5 : -0.5;
  return [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
});
const G = { ay: 0, ax: -0.15, drag: false, vis: false, moved: 0, x: 0, y: 0 };
const H = new Array(N).fill(0);
const hoveredCard = new Array(N).fill(false);

cards.forEach((c, i) => {
  c.addEventListener("pointerenter", () => { hoveredCard[i] = true; });
  c.addEventListener("pointerleave", () => { hoveredCard[i] = false; });
  c.addEventListener("click", () => { if (G.moved > 6) { G.moved = 0; return; } openProject(i); });
});
stage.addEventListener("pointerdown", e => {
  if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
  G.drag = true; G.moved = 0; G.x = e.clientX; G.y = e.clientY;
});
addEventListener("pointermove", e => {
  if (!G.drag) return;
  const dx = e.clientX - G.x, dy = e.clientY - G.y; G.x = e.clientX; G.y = e.clientY;
  G.moved += Math.abs(dx) + Math.abs(dy);
  G.ay += dx * 0.01;
  if (e.pointerType === "mouse") G.ax = Math.max(-0.6, Math.min(0.6, G.ax - dy * 0.006));
});
addEventListener("pointerup", () => { G.drag = false; });
addEventListener("pointercancel", () => { G.drag = false; });
new IntersectionObserver(([en]) => { G.vis = en.isIntersecting; }).observe(stage);

function drawGlobe() {
  const cw = cards[0].offsetWidth || 200, ch = cards[0].offsetHeight || 170;
  const R = Math.max(100, Math.min(stage.clientWidth / 2 - cw * 0.6, 520));
  const ky = Math.min(0.85, Math.max(0.3, (stage.clientHeight / 2 - ch * 0.65) / R));
  stage.style.setProperty("--rw", R * 2 + "px");
  stage.style.setProperty("--rh", R * 2 * ky + "px");
  const ca = Math.cos(G.ay), sa = Math.sin(G.ay), cx = Math.cos(G.ax), sx = Math.sin(G.ax);
  cards.forEach((c, i) => {
    const [px, py, pz] = pts[i];
    const x1 = px * ca + pz * sa, z1 = -px * sa + pz * ca;
    const y2 = py * cx - z1 * sx, z2 = py * sx + z1 * cx;
    const d = (z2 + 1) / 2;
    const active = d > 0.4;
    const target = active && !G.drag && hoveredCard[i] ? 1 : 0;
    H[i] += (target - H[i]) * 0.18;
    const op = 0.35 + 0.65 * d;
    c.style.transform = `translate(-50%,-50%) translate(${x1 * R}px,${y2 * R * ky}px) scale(${(0.62 + 0.55 * d) * (1 + 0.5 * H[i])})`;
    c.style.opacity = op + (1 - op) * H[i];
    c.style.zIndex = Math.round(d * 100 + H[i] * 150);
    c.style.pointerEvents = active ? "auto" : "none";
  });
}
drawGlobe();
(function spin() {
  if (!tabHidden && G.vis) {
    if (!G.drag && modal.hidden && !still) G.ay -= 0.005;
    drawGlobe();
  }
  requestAnimationFrame(spin);
})();

/* ===== EXPERIENCE: 3D coverflow ===== */
const eStage = document.getElementById("exp-grid");
eStage.className = "cflow";
eStage.innerHTML = '<div class="etrack">' +
  experiences.map(([t], i) => `<button class="ecard" type="button" aria-label="${esc(t)}"><img src="assets/exp-${i + 1}.jpg" alt="${esc(t)}" loading="lazy" draggable="false"><b>${String(i + 1).padStart(2, "0")}</b></button>`).join("") +
  '</div><button class="enav prev" type="button" aria-label="Previous">&#8249;</button><button class="enav next" type="button" aria-label="Next">&#8250;</button>';
eStage.insertAdjacentHTML("afterend",
  '<div class="einfo"><h3></h3><p></p><small></small></div><div class="edots">' +
  experiences.map((_, i) => `<button type="button" aria-label="Activity ${i + 1}"></button>`).join("") + '</div>');

const eCards = [...eStage.querySelectorAll(".ecard")], eN = eCards.length;
const eInfo = document.querySelector(".einfo"), eDots = [...document.querySelectorAll(".edots button")];
const E = { cur: 0, target: 0, drag: false, hover: false, vis: false, moved: 0, x: 0, wait: 0, gap: 260, idx: -1 };

function setE(idx) {
  const [t, d, y] = experiences[idx];
  E.idx = idx;
  eInfo.querySelector("h3").textContent = t;
  eInfo.querySelector("p").textContent = d;
  const s = eInfo.querySelector("small");
  s.textContent = y; s.hidden = !y;
  eInfo.classList.remove("swap"); void eInfo.offsetWidth; eInfo.classList.add("swap");
  eDots.forEach((b, i) => b.classList.toggle("on", i === idx));
}
function eGo(i) {
  let o = ((i - Math.round(E.cur)) % eN + eN) % eN;
  if (o > eN / 2) o -= eN;
  E.target = Math.round(E.cur) + o; E.wait = 0;
}
function drawE() {
  const cw = eCards[0].offsetWidth || 260, w = eStage.clientWidth;
  const gap = Math.min(cw * 0.72, w * 0.27); E.gap = gap;
  eCards.forEach((c, i) => {
    let o = ((i - E.cur) % eN + eN) % eN; if (o > eN / 2) o -= eN;
    const a = Math.abs(o), s = Math.sign(o);
    const x = s * (Math.min(a, 1) * gap + Math.max(a - 1, 0) * gap * 0.6);
    const z = -Math.min(a, 3) * 150;
    const ry = -Math.max(-1, Math.min(1, o)) * 40;
    c.style.transform = `translate(-50%,-50%) translateX(${x}px) translateZ(${z}px) rotateY(${ry}deg) scale(${1.1 - Math.min(a, 2) * 0.1})`;
    c.style.opacity = Math.max(0, 1 - a * 0.3);
    c.style.zIndex = Math.round(100 - a * 10);
    c.style.pointerEvents = a < 2.3 ? "auto" : "none";
  });
  const idx = ((Math.round(E.cur) % eN) + eN) % eN;
  if (idx !== E.idx) setE(idx);
}

eStage.addEventListener("pointerdown", e => { E.drag = true; E.moved = 0; E.x = e.clientX; });
addEventListener("pointermove", e => {
  if (!E.drag) return;
  const dx = e.clientX - E.x; E.x = e.clientX;
  E.moved += Math.abs(dx);
  E.cur -= dx / E.gap; E.target = E.cur;
});
const eRelease = () => { if (!E.drag) return; E.drag = false; E.target = Math.round(E.cur); E.wait = 0; };
addEventListener("pointerup", eRelease);
addEventListener("pointercancel", eRelease);
eStage.addEventListener("mouseenter", () => { E.hover = true; });
eStage.addEventListener("mouseleave", () => { E.hover = false; });
eCards.forEach((c, i) => c.addEventListener("click", () => { if (E.moved > 6) { E.moved = 0; return; } eGo(i); }));
eStage.querySelector(".prev").addEventListener("click", () => { E.target = Math.round(E.target) - 1; E.wait = 0; });
eStage.querySelector(".next").addEventListener("click", () => { E.target = Math.round(E.target) + 1; E.wait = 0; });
eDots.forEach((b, i) => b.addEventListener("click", () => eGo(i)));
new IntersectionObserver(([en]) => { E.vis = en.isIntersecting; }).observe(eStage);

drawE();
let eLast = performance.now();
requestAnimationFrame(function eLoop(now) {
  const dt = now - eLast; eLast = now;
  if (!tabHidden && E.vis) {
    if (!E.drag && !E.hover && !still) {
      E.wait += dt;
      if (E.wait > 4200) { E.target = Math.round(E.target) + 1; E.wait = 0; }
    }
    if (!E.drag) E.cur += (E.target - E.cur) * 0.1;
    drawE();
  }
  requestAnimationFrame(eLoop);
});

/* ===== ANIMATIONS ===== */
const pulse = {v:"5.7.0",fr:30,ip:0,op:60,w:100,h:100,layers:[{ty:4,nm:"d",ind:1,ip:0,op:60,st:0,ks:{o:{a:0,k:100},p:{a:0,k:[50,50,0]},a:{a:0,k:[0,0,0]},r:{a:0,k:0},s:{a:1,k:[{t:0,s:[50,50,100],i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}},{t:30,s:[100,100,100],i:{x:[.5],y:[1]},o:{x:[.5],y:[0]}},{t:60,s:[50,50,100]}]}},shapes:[{ty:"gr",it:[{ty:"el",p:{a:0,k:[0,0]},s:{a:0,k:[60,60]}},{ty:"fl",c:{a:0,k:[.42,.52,.38,1]},o:{a:0,k:100}},{ty:"tr",p:{a:0,k:[0,0]},a:{a:0,k:[0,0]},s:{a:0,k:[100,100]},r:{a:0,k:0},o:{a:0,k:100}}]}]}]};
if (window.lottie) lottie.loadAnimation({ container: document.getElementById("lottie-scroll"), renderer: "svg", loop: true, autoplay: !still, animationData: pulse });

if (!still) {
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    window.__lenis = lenis;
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

  if (window.VANTA && innerWidth > 820) {
    VANTA.NET({ el: "#vanta", mouseControls: true, touchControls: false, gyroControls: false, scale: 1, color: 0x6b8560, backgroundColor: 0xdde6d8, points: 8, maxDistance: 20, spacing: 18 });
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.set(".rv", { opacity: 0, y: 40 });
    ScrollTrigger.batch(".rv", { start: "top 92%", once: true,
      onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }) });

    document.querySelectorAll(".words").forEach(el => {
      const f = document.createDocumentFragment();
      el.textContent.split(/(\s+)/).forEach(p => {
        if (!p.trim()) f.append(p);
        else { const s = document.createElement("span"); s.className = "w"; s.textContent = p; f.append(s); }
      });
      el.textContent = ""; el.append(f);
      gsap.from(el.querySelectorAll(".w"), { opacity: 0, y: 14, filter: "blur(6px)", duration: 0.7, stagger: 0.025, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });

    if (window.RoughNotation) {
      document.querySelectorAll(".sec h2 .u").forEach(el => {
        const color = getComputedStyle(el.closest(".sec")).getPropertyValue("--ac").trim();
        const a = RoughNotation.annotate(el, { type: "underline", color, strokeWidth: 3, animationDuration: 900 });
        ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => setTimeout(() => a.show(), 400) });
      });
    }
  }

  if (window.Motion) {
    const { animate } = Motion, spring = { type: "spring", stiffness: 380, damping: 18 };
    document.querySelectorAll(".ico, .btn, .name, #burger").forEach(el => {
      el.addEventListener("pointerenter", () => animate(el, { scale: 1.08 }, spring));
      el.addEventListener("pointerleave", () => animate(el, { scale: 1 }, spring));
      el.addEventListener("pointerdown", () => animate(el, { scale: 0.94 }, spring));
      el.addEventListener("pointerup", () => animate(el, { scale: 1.08 }, spring));
    });
  }
}

document.querySelectorAll(".c-copy").forEach(btn => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy || "";
    try { await navigator.clipboard.writeText(val); } catch { /* fallback ignored */ }
    const prev = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => { btn.textContent = prev; }, 1600);
  });
});