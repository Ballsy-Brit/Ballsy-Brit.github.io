/* ===== EDIT YOUR CONTENT HERE ===== */
const bootLines = [
  "> BOOTING AGNI_OS v2.0 ... OK",
  "> LOADING SYSTEMS_ENGINEERING ... OK",
  "> LOADING GAMEPLAY_DESIGN ... OK",
  "> LOADING LEVEL_DESIGN ... OK",
  "> LOADING ENEMY_AI ... OK",
  "> LOADING TECH_ART (SHADERS/VFX/PARTICLES) ... OK",
  "> LOADING AUDIO_DESIGN ... OK",
  "> LOADING SUBSTANCE_DESIGN ... OK",
  "> LOADING HORROR_ATMOSPHERE ... OK",
  "> NEW QUESTS ... IN PROGRESS █"
];
const roles = ["GAME DEVELOPER","SYSTEMS ENGINEER","TECH ARTIST","GAME AI PROGRAMMER","LEVEL DESIGNER"];
const chips = ["Gameplay systems","Level design","Enemy AI","Tech art","Audio","Texturing"];
const specs = [
  "Gameplay systems and mechanics",
  "Level design and world building",
  "Enemy AI and behavior",
  "Technical art, shaders and rendering",
  "VFX and particle effects",
  "Audio design and implementation",
  "Texturing with Substance Designer",
  "Performance and optimization"
];

const reel = [ // id = part after v= or youtu.be/
  {id:"CNe7auWREJg", title:"Enemy AI", note:"Reactive enemy behavior"},
  {id:"TKDc0czBzjk", title:"Room Variant Controller", note:"Room variation system"},
  {id:"IK6MtoZt9go", title:"Look Trigger System", note:"Events driven by player gaze"},
  {id:"1xmeOEdt6fU", title:"Reactive Water Shader", note:"Water that reacts to the player"},
  {id:"8mMF5NCAXiw", title:"Vertex Paint Shader and Customizable Water Shader", note:"Painting textures and noise on environment meshes including water"},
  {id:"toMOigFwf_4", title:"In Game Menu Screen UI and Modular Map System", note:"Using UI Toolkit and Figma to build menu screens and explorable maps"}
];
const games = [
  {name:"Project Ouroboros", type:"MAIN QUEST", status:"IN PROGRESS", text:"A psychological horror game built around modular systems, reactive AI and immersive environments.", link:"https://ballsy-brit.itch.io/ouroboros-game", label:"Play on itch.io"},
  {name:"Projekt Upior", type:"SIDE QUEST", status:"IN PROGRESS", text:"Survival horror game based on true events."},
  {name:"Top-down Action Game", type:"SIDE QUEST", status:"IN PROGRESS", text:"Details coming soon."},
  {name:"Rusty Rampage", type:"SIDE QUEST", status:"CLEARED", text:"Agni Studio's in-house game, released on Steam.", link:"https://store.steampowered.com/app/5069350/Rusty_Rampage/", label:"View on Steam"}
];
const abilities = [
  ["Gameplay design","Core mechanics, game feel and player progression."],
  ["Systems engineering","Reusable, modular code for gameplay features."],
  ["Game AI","Enemies that see, hear, decide and react to the player."],
  ["Technical art","Shaders, VFX and particles that look good and run fast."],
  ["Texturing","Realistic materials made in Substance Designer and Painter."],
  ["Audio","Sound design and in-game audio implementation."],
  ["Level design","Layout, pacing and environment dressing."],
  ["Optimization","Profiling and fixing performance problems."]
];
const inventory = [
  ["Game development",["Unity","Unreal Engine","C#","C++","Blender","Substance Designer","Substance Painter"]],
  ["Web development",["JavaScript","TypeScript","React","Node.js","Express","HTML","CSS","Tailwind","PHP"]],
  ["Databases and other tools",["MongoDB","MySQL","PostgreSQL","Linux","Flutter","Python","Java"]]
];

/* ===== ENGINE (no need to edit below) ===== */
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function typeInto(el, text, speed = 28) {
  if (still) { el.textContent = text; return; }
  el.textContent = "";
  for (const ch of text) { el.textContent += ch; await sleep(speed); }
}

// Render content
$("chips").innerHTML = chips.map(c => `<span class="chip">${c}</span>`).join("");
$("specs").innerHTML = specs.map(s => `<li>${s}</li>`).join("");
$("reel").innerHTML = reel.map(v => `
  <article class="card vid">
    <a class="thumb" href="https://youtu.be/${v.id}" target="_blank" rel="noopener" data-id="${v.id}" aria-label="${esc(v.title)}">
      <img loading="lazy" src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.title)} thumbnail"></a>
    <div class="info"><h3>${esc(v.title)}</h3><p>${esc(v.note)}</p></div></article>`).join("");
$("gamelist").innerHTML = games.map(g => `
  <article class="card"><span class="status">${g.status}</span> <span class="status dim">${g.type}</span><h3 class="t">${esc(g.name)}</h3><p>${esc(g.text)}</p>
  ${g.link ? `<p><a href="${g.link}" target="_blank" rel="noopener">${esc(g.label)}</a></p>` : ""}</article>`).join("");
$("abilities").innerHTML = abilities.map(a => `<article class="card"><h3>${a[0]}</h3><p>${a[1]}</p></article>`).join("");
$("inventory").innerHTML = inventory.map(i => `<article class="card"><h3>${i[0]}</h3><div class="tags">${i[1].map(t => `<span>${t}</span>`).join("")}</div></article>`).join("");

// Hover preview on video cards
document.querySelectorAll(".thumb").forEach(t => {
  const id = t.dataset.id;
  const start = () => {
    if (t.querySelector("iframe")) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1`;
    f.allow = "autoplay; encrypted-media"; f.tabIndex = -1; f.style.pointerEvents = "none";
    t.appendChild(f); t.classList.add("live");
  };
  const stop = () => { t.querySelector("iframe")?.remove(); t.classList.remove("live"); };
  if (matchMedia("(hover:hover)").matches && !still) {
    t.addEventListener("mouseenter", start); t.addEventListener("mouseleave", stop);
    t.addEventListener("focus", start); t.addEventListener("blur", stop);
  }
});

// Scroll progress bar
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("prog").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
});

// Achievement toast
let toastTimer;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

// Typewriter on section headings and .type blocks when scrolled into view
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  io.unobserve(e.target);
  const s = e.target;
  typeInto(s.querySelector("h2"), s.dataset.title, 45);
  s.querySelectorAll(".type").forEach(el => typeInto(el, el.dataset.text.replace(/&#10;/g, "\n"), 18));
  toast(s.dataset.ach);
}), {threshold: .35});
document.querySelectorAll("section").forEach(s => io.observe(s));

// Hero: type name, boot log, then cycle roles
(async () => {
  await typeInto($("name"), "MD. TAWHIDUL HOQUE", 60);
  const boot = $("boot");
  for (const l of bootLines) { boot.textContent += l + "\n"; await sleep(still ? 0 : 160); }
  let i = 0;
  while (true) {
    await typeInto($("role"), roles[i % roles.length], 70);
    if (still) break;
    await sleep(1600);
    while ($("role").textContent.length) { $("role").textContent = $("role").textContent.slice(0, -1); await sleep(35); }
    i++;
  }
})();
$("yr") && ($("yr").textContent = new Date().getFullYear());

// Avatar: uses avatar.jpg / .png / .webp if you add one next to index.html, else the silhouette
(() => {
  const srcs = ["avatar.jpg", "avatar.png", "avatar.webp"]; let i = 0; const img = $("photo");
  img.onload = () => { img.hidden = false; $("sil").style.display = "none"; img.parentElement.classList.add("photo"); };
  img.onerror = () => { if (++i < srcs.length) img.src = srcs[i]; };
  img.src = srcs[0];
})();
