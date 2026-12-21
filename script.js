/* ===== EDIT YOUR CONTENT HERE ===== */
const LINKS = {
  showreel: "https://www.youtube.com/playlist?list=PLxhPj5APQwK2ZCfQpdn5zuvG6CC72FgKU",
  github: "https://github.com/Ballsy-Brit",
  studio: "https://studio.agni.com",   // existing URL from the old site: please verify it is the official one
  facebook: "",                        // TODO: paste Studio Agni's official Facebook page URL
  cv: ""                               // TODO: path to your CV PDF, e.g. "cv.pdf"
};
const disciplines = ["Game Developer","Systems Engineer","Game Designer","Technical Artist"];
const skills = [
  ["Gameplay Engineering",["Gameplay programming","Gameplay mechanics","Modular gameplay systems","C#","C++","Unity","Unreal Engine"]],
  ["Systems Engineering",["Modular architecture","Interactive systems","Gameplay frameworks","Save/load systems","Performance optimization"]],
  ["AI & Game Design",["Enemy AI","Behaviour systems","Game mechanics","Level design","Environmental interactions"]],
  ["Technical Art",["Shader development","VFX and particles","Material creation","Lighting","Rendering and optimization"]],
  ["3D & Environment Art",["Basic 3D modelling","Hard-surface modelling","Texturing","Substance Designer","Substance Painter","Blender"]],
  ["Audio",["Sound design","Audio implementation","FMOD"]]
];
const extra = "JavaScript, TypeScript, React, Node.js, Express, HTML, CSS, Tailwind, PHP, Python, Java, Flutter, Linux, MongoDB, MySQL, PostgreSQL";
/* img: add a screenshot path (e.g. "img/rusty.webp") to show it; none were in the uploaded files */
const proProjects = [
  {name:"Rusty Rampage", status:"Released", live:1, kind:"Studio game on Steam", role:"Developed at Studio Agni as part of the team.", text:"Agni Studio's in-house game on Steam.", link:"https://store.steampowered.com/app/5069350/Rusty_Rampage/", label:"View on Steam", img:""},
  {name:"Top-down action game", status:"In development", kind:"Top-down / isometric action", role:"Technical art, environment design, level design, shaders and visual development.", text:"Inspired by Death's Door, with Bengal folklore creatures, riverine villages and forests. Combat, exploration and supernatural threats. Title not yet announced.", img:""}
];
const personalProjects = [
  {name:"Project Ouroboros", status:"In progress", live:1, kind:"Psychological horror", role:"Gameplay programming, modular systems, enemy AI, level design, technical art, shaders and VFX, audio implementation.", text:"Modular gameplay systems, reactive AI and immersive environments.", link:"https://ballsy-brit.itch.io/ouroboros-game", label:"Play on itch.io", link2:"https://github.com/Ballsy-Brit/Public-Version-Project-Ouroboros", label2:"Source code", img:""},
  {name:"Projekt Upior", status:"In progress", kind:"Survival horror", role:"Independent project.", text:"Survival horror game based on true events.", img:""}
];
const reel = [
  {id:"CNe7auWREJg", cat:"AI", title:"Enemy AI", note:"Reactive enemy behavior."},
  {id:"TKDc0czBzjk", cat:"Systems", title:"Room Variant Controller", note:"Room variation system."},
  {id:"IK6MtoZt9go", cat:"Gameplay", title:"Look Trigger System", note:"Events driven by player gaze."},
  {id:"1xmeOEdt6fU", cat:"Tech art", title:"Reactive Water Shader", note:"Water that reacts to the player."},
  {id:"8mMF5NCAXiw", cat:"Tech art", title:"Vertex Paint Shader and Customizable Water Shader", note:"Painting textures and noise on environment meshes including water."},
  {id:"toMOigFwf_4", cat:"UI & Systems", title:"In Game Menu Screen UI and Modular Map System", note:"UI Toolkit and Figma used to build menu screens and explorable maps."}
];

/* ===== ENGINE ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const ext = 'target="_blank" rel="noopener"';

$("heroLinks").innerHTML = [
  `<a class="btn primary" href="${LINKS.showreel}" ${ext}>SHOWREEL</a>`,
  `<a class="btn" href="${LINKS.github}" ${ext}>GITHUB</a>`,
  `<a class="btn" href="${LINKS.studio}" ${ext}>STUDIO AGNI</a>`,
  LINKS.facebook ? `<a class="btn" href="${LINKS.facebook}" ${ext}>AGNI FACEBOOK</a>` : `<span class="btn todo" title="Set LINKS.facebook in script.js">AGNI FACEBOOK (link needed)</span>`,
  LINKS.cv ? `<a class="btn" href="${LINKS.cv}" ${ext}>CV</a>` : ""
].join("");
$("studioLinks").innerHTML = [
  `<a class="btn" href="${LINKS.studio}" ${ext}>STUDIO AGNI</a>`,
  LINKS.facebook ? `<a class="btn" href="${LINKS.facebook}" ${ext}>AGNI FACEBOOK</a>` : `<span class="btn todo">AGNI FACEBOOK (link needed)</span>`
].join("");
$("disciplines").innerHTML = disciplines.map((d,i) => `<li><span>0${i+1}</span>${d}</li>`).join("");
$("skills").innerHTML = skills.map(([t,l]) => `<div><h3>${t}</h3><ul class="tags">${l.map(x => `<li${/^(C#|C\+\+|Unity|Unreal Engine|Blender|FMOD|Substance)/.test(x) ? ' class="k"' : ""}>${x}</li>`).join("")}</ul></div>`).join("");
$("extra").textContent = extra + ".";

const proj = p => `<article class="card proj"><div class="shot">${p.img ? `<img loading="lazy" src="${p.img}" alt="${esc(p.name)} screenshot">` : "Screenshot to be added"}</div>
<div class="body"><span class="status${p.live ? " live" : ""}">${p.status.toUpperCase()} &middot; ${esc(p.kind)}</span><h3>${esc(p.name)}</h3>
<p class="role-l">${esc(p.role)}</p><p>${esc(p.text)}</p>
${p.link ? `<a class="go" href="${p.link}" ${ext}>${esc(p.label)}</a>` : ""}${p.link2 ? `<a class="go" style="margin-top:0" href="${p.link2}" ${ext}>${esc(p.label2)}</a>` : ""}</div></article>`;
$("pro").innerHTML = proProjects.map(proj).join("");
$("personal").innerHTML = personalProjects.map(proj).join("");

$("reel").innerHTML = reel.map(v => `<article class="card vid">
<a class="thumb" href="https://youtu.be/${v.id}" ${ext} data-id="${v.id}" aria-label="Watch ${esc(v.title)}"><img loading="lazy" src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt="${esc(v.title)} thumbnail"></a>
<div class="info"><span class="cat">${esc(v.cat)}</span><h3>${esc(v.title)}</h3><p>${esc(v.note)}</p></div></article>`).join("");

// Hover preview (desktop only)
if (matchMedia("(hover:hover)").matches && !still) document.querySelectorAll(".thumb").forEach(t => {
  const start = () => { if (t.querySelector("iframe")) return; const f = document.createElement("iframe"); const id = t.dataset.id;
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1`;
    f.allow = "autoplay; encrypted-media"; f.tabIndex = -1; f.title = "Preview"; f.style.pointerEvents = "none"; t.appendChild(f); t.classList.add("live"); };
  const stop = () => { t.querySelector("iframe")?.remove(); t.classList.remove("live"); };
  t.addEventListener("mouseenter", start); t.addEventListener("mouseleave", stop); t.addEventListener("focus", start); t.addEventListener("blur", stop);
});

// Mobile menu
const menu = $("menu"), links = $("links");
menu.onclick = () => menu.setAttribute("aria-expanded", links.classList.toggle("open"));
links.onclick = e => { if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } };

// Scroll progress + active nav link
addEventListener("scroll", () => { const h = document.documentElement; $("prog").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%"; }, {passive:true});
const navA = [...links.querySelectorAll("a")];
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navA.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), {rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("section").forEach(s => spy.observe(s));

// Avatar: uses avatar.jpg/.png/.webp if present, else the default silhouette
(() => { const srcs = ["avatar.jpg","avatar.png","avatar.webp"]; let i = 0; const img = $("photo");
  img.onload = () => { img.hidden = false; $("sil").style.display = "none"; };
  img.onerror = () => { if (++i < srcs.length) img.src = srcs[i]; };
  img.src = srcs[0]; })();
