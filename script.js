/* ===== CONTENT: edit your details here ===== */
const CONTENT = {
  tagline: "Ads people actually stop for. I plan, edit and run Meta & Google campaigns that turn that attention into customers.",
  role: "DIGITAL MARKETER & VIDEO EDITOR",
  idMeta: "ID · 2026 · NR-01",
  strapText: "DIGITAL MARKETER, VIDEO EDITOR, GRAPHICS DESIGNER, META ADS SPECIALIST, GOOGLE ADS SPECIALIST & SEO SPECIALIST  •  NAHIDUL ISLAM RAHAN  •  ",
  tools: ["pr", "ae", "ps", "ai", "meta", "gads", "capcut"],
  skills: ["Meta Ads", "Google Ads", "SEO", "Video Editing", "Motion Graphics", "Graphic Design"],
  steps: [
    ["Hook", "Find the one idea and the first 3 seconds that make people stop scrolling."],
    ["Strategy", "Pick the audience, the offer and the platform before a single frame is cut."],
    ["Edit & motion", "Cut, animate and design the creative so people watch to the end."],
    ["Launch & improve", "Run the ads, read the numbers, cut what doesn’t sell and scale what does."]
  ],
  /* Google Drive file IDs (files must be shared "anyone with the link").
     long = horizontal videos, short = vertical reels, designs = banners & posters. */
  work: {
    long: ["1zjvAzB7FhibofOqspr6TR7RB0Qr7E1F1","1DSzzvlIZwPkR3BQR4PSByMkq5sdoFXrV","1OklGo0tVFntSZiZU9bo_8ngGhD0e-mYe","1ltReFtQRkf-74IvnULZsZaax34HPjDWL","1cUt1Xt0fXXUmwH4Xmfq0XawaZogbnOmp","1JX1Ym_bfOVX4D4oyyCrX2c_OiPg0_ObC"],
    short: ["1gdHPj_7kHYZ6b9UU2uQ0qL8KTP6E2DSE","1_KqYEz8yTGJOyTyk9BSYHxmf_lUuOMlq","1dwOtCF3aDIRX_uhGbHnsLHqyW5suE7W4","1YEpWcoUWxN-5DLyYmckjWtRaN6tWg47x","1CF2pIYOAu08LMcXVentbDutlzjxanRo-","17ym1e2UZN5l6bxWxP9XT1lNpKVvSWVNP","1RLud4D118V1DPEP2eS-S1GawBNczv-_n","1EMD2W0hgX69h_-t_hHJu5TdfGF6Fvbse"],
    designs: ["1uHsTAedBP2OLg4JE7PVilNH0KM-EYTgB","1O3yuBEjZEm5nFW6q9_poOsTaqbd2omx4","1YhYE4Jq7ucxWCNDDedMBzMng3iNZmDE-","1fc3xD1Dh95oeQ9LEwcaUMeHEclggFKNJ","1sC6U8vwwO-K9ZJ5SzEsh1HWU2xJSMJ1x","1UGOuE_Jz8tIfA6nTacw4oVL1qTUUKlOY","1xb4yywe3842g6d5HDlh8nZ08xjFnS5TW","17AGXgV1YMsRkN5AOW_9GvblzTGlo15a8","1EnSsbzz4fhmGjfum1a_6yV-zs353RRz8"],
    folder: "https://drive.google.com/drive/folders/1eInPoz2yWke_mI3LtfkR4jNAWIcFByCV"
  },
  email: "rahanul052@gmail.com",
  whatsapp: "8801871554448",
  waText: "Hi Nahidul, I found your portfolio and want to work together.",
  collabLabel: "let’s collab",
  /* availability badge: change "slots" each month (0 = fully booked) */
  availability: { slots: 2 },
  socials: [
    ["Facebook", "https://www.facebook.com/ro0zzzzz", "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"],
    ["Instagram", "https://www.instagram.com/ro0zzzzz/", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.8a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"],
    ["LinkedIn", "https://www.linkedin.com/in/nahidul-islam-rahan-04ab5627a/", "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-4z"],
    ["YouTube", "https://www.youtube.com/@technahid7865", "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5 3z"]
  ]
};

/* ===== helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const waUrl = `https://wa.me/${CONTENT.whatsapp}?text=${encodeURIComponent(CONTENT.waText)}`;
const pad = n => String(n).padStart(2, "0");

/* ===== loader ===== */
/* onSiteLoaded(fn): run fn once the intro is over. On repeat visits the intro is skipped and "site-loaded" used to fire
   before anything listened for it, so the ID card and the 3D collab button never started. Late callers now run anyway.
   A page the browser prerenders waits until the visitor actually opens it. */
let siteLoaded = false;
const whenActive = fn => document.prerendering ? document.addEventListener("prerenderingchange", () => fn(), { once: true }) : fn();
const onSiteLoaded = fn => siteLoaded ? setTimeout(() => whenActive(fn), 0) : addEventListener("site-loaded", () => whenActive(fn), { once: true });
(function () {
  const el = $("#loaderTime"), t0 = performance.now(), D = 600;
  let done = false;
  const finish = () => {                                       // runs once, by animation frame or by the timer below
    if (done) return; done = true;
    $("#loader").classList.add("done");
    try { sessionStorage.setItem("nr-seen", "1"); } catch (_) {}
    siteLoaded = true;
    window.dispatchEvent(new Event("site-loaded"));
  };
  if (document.documentElement.classList.contains("seen") || reduce) { finish(); return; }   // the REC intro plays once per visit
  setTimeout(finish, D + 400);                                 // frames pause in background tabs: never leave the loader stuck
  (function tick(now) {
    if (done) return;
    const e = Math.min(now - t0, D), f = Math.floor(e / 1000 * 30);
    el.textContent = `00:00:${pad(Math.floor(f / 30))}:${pad(f % 30)}`;
    if (e < D) return requestAnimationFrame(tick);
    finish();
  })(t0);
})();

/* ===== tab title: "still recording" while the visitor is on another tab ===== */
(function () {
  const real = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? "● Still recording… come back" : real;
  });
})();

/* ===== split headings into hoverable letters ===== */
$$("[data-split]").forEach(el => {
  const t = el.textContent;
  el.setAttribute("aria-label", t);
  el.innerHTML = t.split(" ").map(w => `<span class="w">${[...w].map(c => `<span class="ch" aria-hidden="true">${c}</span>`).join("")}</span>`).join(" ");
});

/* ===== render content (each page only has some of these parts) ===== */
const set = (s, f) => { const e = $(s); if (e) f(e); };
set("#tagline", e => e.textContent = CONTENT.tagline);
set("#idRole", e => e.textContent = CONTENT.role);
set("#idMeta", e => e.textContent = CONTENT.idMeta);
set("#strapText", e => e.textContent = CONTENT.strapText.repeat(6));
/* ===== quick project brief → WhatsApp / email ===== */
(function () {
  const form = $("#brief"); if (!form) return;
  const OPTS = {
    services: ["Meta Ads", "Google Ads", "Video Editing", "Motion Graphics", "Graphic Design", "SEO"],
    budget: ["Under $200", "$200–$500", "$500–$1,000", "$1,000+", "Not sure yet"],
    when: ["ASAP", "This month", "Next month", "Just exploring"]
  };
  $$(".brief-q", form).forEach(fs => {
    const q = fs.dataset.q, multi = fs.hasAttribute("data-multi");
    $(".chips", fs).innerHTML = OPTS[q].map(o => `<button type="button" class="chip" aria-pressed="false">${o}</button>`).join("");
    fs.addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      const on = b.getAttribute("aria-pressed") !== "true";
      if (!multi) $$(".chip", fs).forEach(c => c.setAttribute("aria-pressed", "false"));
      b.setAttribute("aria-pressed", String(on));
      if (q === "services") $("#briefErr").hidden = true;
    });
  });
  const picked = q => $$(`[data-q="${q}"] .chip[aria-pressed="true"]`, form).map(b => b.textContent);
  const message = () => {
    const el = n => form.elements.namedItem(n), name = el("name").value.trim(), about = el("about").value.trim();
    return [
      `Hi Nahidul, I filled in the brief on your portfolio.`,
      name && `Name: ${name}`,
      `Need: ${picked("services").join(", ")}`,
      picked("budget").length && `Budget: ${picked("budget")[0]}`,
      picked("when").length && `Timeline: ${picked("when")[0]}`,
      about && `About my business: ${about}`
    ].filter(Boolean).join("\n");
  };
  const ok = () => { const good = picked("services").length > 0; $("#briefErr").hidden = good; if (!good) $(".brief-q .chip", form).focus(); return good; };
  form.addEventListener("submit", e => {
    e.preventDefault(); if (!ok()) return;
    window.open(`https://wa.me/${CONTENT.whatsapp}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  });
  $("#briefMail").addEventListener("click", e => {
    e.preventDefault(); if (!ok()) return;
    location.href = `mailto:${CONTENT.email}?subject=${encodeURIComponent("Project brief from your portfolio")}&body=${encodeURIComponent(message())}`;
  });
})();

/* home: services + work teaser */
const SERVICES = [
  ["Meta Ads", "Facebook and Instagram campaigns aimed at buyers, not likes. Targeting, creative and testing in one place."],
  ["Google Ads", "Show up on Search and YouTube at the exact moment people look for what you sell."],
  ["SEO", "Pages that rank, so customers keep finding you without you paying for every click."],
  ["Video Editing", "Reels, ads and long-form cut so the first 3 seconds earn the next 30."],
  ["Motion Graphics", "Titles, captions and animation that make your offer clear in seconds."],
  ["Graphic Design", "Posters, banners and brand visuals that make you look like a brand people trust."]
];
set("#services-list", e => e.innerHTML = SERVICES.map((s, i) => `<li><span class="svc-n">${pad(i + 1)}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join(""));
set("#teaser", e => {
  const w = CONTENT.work, pick = [[w.short[0], "short"], [w.long[0], "long"], [w.short[1], "short"]].filter(p => p[0]);
  e.innerHTML = pick.map(([id, k], i) => `<a class="vcard t-${k}" href="/work" aria-label="See project ${pad(i + 1)} on the Work page"><span class="ph"></span><img src="https://drive.google.com/thumbnail?id=${id}&sz=w800" alt="" loading="lazy" onerror="this.remove()"><span class="play"></span><span class="vt">Project ${pad(i + 1)}</span></a>`).join("");
});

/* 3D tool logos */
const LOGOS = {
  pr: ["Premiere Pro", `<b style="color:#9999FF">Pr</b>`, "#00005B"],
  ae: ["After Effects", `<b style="color:#D291FF">Ae</b>`, "#00005B"],
  ps: ["Photoshop", `<b style="color:#31A8FF">Ps</b>`, "#001E36"],
  ai: ["Illustrator", `<b style="color:#FF9A00">Ai</b>`, "#330000"],
  meta: ["Meta Ads", `<svg viewBox="0 0 40 28" aria-hidden="true"><defs><linearGradient id="lgMeta" x1="0" x2="1"><stop offset="0" stop-color="#0064E1"/><stop offset=".5" stop-color="#0073EE"/><stop offset="1" stop-color="#0082FB"/></linearGradient></defs><path d="M5 15c0-5.5 2.6-9 5.6-9 3.4 0 5.6 3.6 9.4 9.4S26 24 29.4 24c3 0 5.6-3.5 5.6-9s-2.6-9-5.6-9c-3.4 0-5.6 3.6-9.4 9.4S13.4 24 10.6 24C7.6 24 5 20.5 5 15z" fill="none" stroke="url(#lgMeta)" stroke-width="4.2" stroke-linecap="round"/></svg>`, "#ffffff"],
  gads: ["Google Ads", `<svg viewBox="0 0 48 48" aria-hidden="true"><line x1="25" y1="11" x2="37" y2="33" stroke="#4285F4" stroke-width="10" stroke-linecap="round"/><line x1="25" y1="11" x2="18" y2="24" stroke="#FBBC04" stroke-width="10" stroke-linecap="round"/><circle cx="13.5" cy="33.5" r="6" fill="#34A853"/></svg>`, "#ffffff"],
  capcut: ["CapCut", `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 14h20l8 6v14H18l-8-6z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M10 14l28 20M38 20L10 28" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`, "#111111"]
};
set("#tools", e => e.innerHTML = CONTENT.tools.filter(t => LOGOS[t]).map((t, i) => {
  const [name, mark, bg] = LOGOS[t];
  return `<li class="logo3d" style="--bg:${bg};--d:${i * .35}s" tabindex="0" aria-label="${name}"><span class="lg-face">${mark}</span><span class="lg-name">${name}</span></li>`;
}).join(""));
if (fine && !reduce) $$(".logo3d").forEach(el => {                  // tilt toward the pointer
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.setProperty("--rx", (-y * 30).toFixed(1) + "deg"); el.style.setProperty("--ry", (x * 34).toFixed(1) + "deg");
    el.style.setProperty("--gx", (x * 100 + 50).toFixed(0) + "%"); el.style.setProperty("--gy", (y * 100 + 50).toFixed(0) + "%");
  });
  el.addEventListener("pointerleave", () => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); });
});
const skillHtml = CONTENT.skills.map(s => `<span>${s}</span>`).join("");
set("#strip", e => e.innerHTML = skillHtml + skillHtml + skillHtml + skillHtml);
set("#steps", e => e.innerHTML = CONTENT.steps.map(s => `<li><b>${s[0]}</b><p>${s[1]}</p></li>`).join(""));
set("#startProject", e => { e.href = waUrl; e.target = "_blank"; e.rel = "noopener"; });
set("#collabLink", e => e.href = waUrl);
set("#emailLink", e => { e.href = "mailto:" + CONTENT.email; e.textContent = CONTENT.email; });
set("#waLink", e => { e.href = waUrl; e.textContent = "+" + CONTENT.whatsapp; });
set("#socials", e => e.innerHTML = CONTENT.socials.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s[2]}"/></svg>${s[0]}</a></li>`).join(""));
set("#year", e => e.textContent = "© " + new Date().getFullYear());
set("#copyEmail", b => b.addEventListener("click", async e => {
  try { await navigator.clipboard.writeText(CONTENT.email); } catch (_) {
    const r = document.createRange(); r.selectNodeContents($("#emailLink")); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand("copy");
  }
  e.target.textContent = "Copied"; setTimeout(() => e.target.textContent = "Copy", 1500);
}));

/* ===== work rails (Google Drive) ===== */
function rail(id, ids, wrapId, offset, word = "Project", act = "Play") {
  if (!ids || !ids.length || !$(id)) return;
  $(wrapId).hidden = false;
  const img = act === "Play" ? "" : " is-image";
  $(id).innerHTML = ids.map((v, i) => `<button type="button" class="vcard${img}" data-id="${v}" aria-label="${act} ${word} ${pad(i + 1 + offset)}"><span class="ph"></span><img src="https://drive.google.com/thumbnail?id=${v}&sz=w800" alt="" loading="lazy" onerror="this.remove()">${img ? "" : '<span class="play"></span>'}<span class="vt">${word} ${pad(i + 1 + offset)}</span></button>`).join("");
}
rail("#longRail", CONTENT.work.long, "#longWrap", 0);
rail("#shortRail", CONTENT.work.short, "#shortWrap", CONTENT.work.long.length);
rail("#designRail", CONTENT.work.designs, "#designWrap", 0, "Design", "Open");
if (CONTENT.work.folder) set("#moreWork", m => { m.href = CONTENT.work.folder; m.hidden = false; });
document.addEventListener("click", e => {
  const c = e.target.closest(".vcard");
  if (c && c.classList.contains("is-image")) { openImage(c.dataset.id); return; }
  if (c && !c.classList.contains("playing")) {
    c.classList.add("playing");
    c.insertAdjacentHTML("beforeend", `<iframe src="https://drive.google.com/file/d/${c.dataset.id}/preview" allow="autoplay; fullscreen" allowfullscreen title="Project video"></iframe>`);
  }
  const b = e.target.closest("[data-rail]");
  if (b) { const r = document.getElementById(b.dataset.rail); r.scrollBy({ left: r.clientWidth * .9 * b.dataset.dir, behavior: "smooth" }); }
});

/* banners & posters open full size */
function openImage(id) {
  const box = document.createElement("div");
  box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Design preview");
  box.innerHTML = `<img src="https://drive.google.com/thumbnail?id=${id}&sz=w2000" alt="Design preview"><button type="button" aria-label="Close">✕</button>`;
  const close = () => { box.classList.remove("open"); setTimeout(() => box.remove(), 250); removeEventListener("keydown", esc); };
  const esc = e => { if (e.key === "Escape") close(); };
  box.addEventListener("click", close); addEventListener("keydown", esc);
  document.body.appendChild(box); requestAnimationFrame(() => box.classList.add("open"));
  box.querySelector("button").focus();
}

/* ===== process: editing workspace (monitor + timeline) ===== */
const edUpdate = (function () {
  if (!$("#timeline.editor")) return null;
  const steps = CONTENT.steps, w = CONTENT.work;
  const thumb = id => `https://drive.google.com/thumbnail?id=${id}&sz=w640`;
  const frames = [w.long[0], w.long[1], w.long[2], w.long[3]].map((id, i) => id || w.designs[i] || w.long[0]);
  const V1 = [[0, 22], [23, 47], [48, 76], [77, 100]];                 // one clip per process step
  const V2 = [["Title", 2, 15], ["Captions", 24, 44], ["Motion GFX", 50, 73], ["CTA", 80, 97]];
  const A1 = [["Voice-over", 0, 46], ["Voice-over", 48, 98]], A2 = [["Music bed", 0, 100]];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wave = (amp) => {                                              // a fake but believable audio waveform
    let d = ""; for (let x = 0; x < 300; x += 3) { const h = Math.max(2, (Math.sin(x / 17) * .35 + .65) * rnd() * amp); d += `M${x} ${20 - h / 2}v${h}`; }
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 40' preserveAspectRatio='none'><path d='${d}' stroke='%23EEE5D4' stroke-opacity='.75' stroke-width='1.6'/></svg>`).replace(/%2523/g, "%23")}")`;
  };
  const clip = (cls, a, b, label, extra = "") => `<i class="clip ${cls}" style="--l:${a}%;--w:${b - a}%;${extra.replace(/"/g, "&quot;")}"><em>${label}</em></i>`;
  $("#laneV1").innerHTML = V1.map(([a, b], i) => clip("vid", a, b, steps[i][0], `--img:url('${thumb(frames[i])}')`)).join("");
  $("#laneV2").innerHTML = V2.map(([t, a, b]) => clip("gfx", a, b, t)).join("");
  $("#laneA1").innerHTML = A1.map(([t, a, b]) => clip("aud", a, b, t, `--wave:${wave(30)}`)).join("");
  $("#laneA2").innerHTML = A2.map(([t, a, b]) => clip("aud bed", a, b, t, `--wave:${wave(16)}`)).join("");
  $("#edRuler .ticks").innerHTML = [0, 10, 20, 30, 40, 50, 60].map(s => `<span style="--l:${s / 60 * 100}%">00:${pad(Math.floor(s / 60))}:${pad(s % 60)}</span>`).join("");
  frames.forEach(id => { const i = new Image(); i.src = thumb(id); });  // preload monitor frames
  const img = $("#monImg"), num = $("#monNum"), name = $("#monName"), tcs = [$("#edTc"), $("#edTcTop")];
  const clips = $$("#timeline .clip"), ranges = clips.map(c => [parseFloat(c.style.getPropertyValue("--l")), parseFloat(c.style.getPropertyValue("--l")) + parseFloat(c.style.getPropertyValue("--w"))]);
  let shown = -1;
  const show = i => {
    if (i === shown) return; shown = i;
    img.classList.remove("in"); img.src = thumb(frames[i]); img.onload = () => img.classList.add("in");
    num.textContent = pad(i + 1); name.textContent = steps[i][0];
  };
  show(0);
  return p => {
    const x = p * 100, f = Math.round(p * 60 * 30);                   // 60 s cut at 30 fps
    const tc = `00:${pad(Math.floor(f / 1800))}:${pad(Math.floor(f / 30) % 60)}:${pad(f % 30)}`;
    tcs.forEach(t => t.textContent = tc);
    clips.forEach((c, i) => c.classList.toggle("on", p > 0 && x >= ranges[i][0] && x <= ranges[i][1]));
    let idx = V1.findIndex(([a, b]) => x <= b); if (idx < 0) idx = V1.length - 1;
    show(idx);
    return idx;
  };
})();

/* ===== scroll: nav, progress, timeline ===== */
const nav = $("#nav"), stage = $(".timeline-stage"), tl = $("#timeline"), stepEls = $$("#steps li");
let lastY = 0, tick = false;
function onScroll() {
  tick = false;
  const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.setProperty("--p", max > 0 ? y / max : 0);
  nav.classList.toggle("hide", y > lastY && y > 120); lastY = y;
  if (!stage) return;
  const r = stage.getBoundingClientRect(), vh = innerHeight;
  tl.style.setProperty("--t", reduce ? 1 : clamp((vh - r.top) / (vh * .75), 0, 1));
  const p = clamp((vh * .85 - r.top) / (vh * .9), 0, 1);
  tl.style.setProperty("--ph", p);
  const idx = edUpdate ? edUpdate(p) : Math.min(stepEls.length - 1, Math.floor(p * stepEls.length));
  stepEls.forEach((s, i) => s.classList.toggle("on", p > 0 && i <= idx));
}
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", onScroll); onScroll();

/* ===== cursor follower ===== */
if (fine && !reduce) {
  document.documentElement.classList.add("has-cursor");
  const cur = $("#cursor"), dot = $(".dot", cur), ring = $(".ring", cur), halo = $(".halo", cur);
  let mx = -100, my = -100, rx = mx, ry = my, hx = mx, hy = my;
  addEventListener("pointermove", e => {
    mx = e.clientX; my = e.clientY;
    cur.classList.toggle("hot", !!e.target.closest("a,button,.vcard,.idcard,input"));
    cur.classList.toggle("off", !!e.target.closest("#reveal"));
  }, { passive: true });
  document.addEventListener("pointerleave", () => cur.classList.add("off"));
  (function loop() {
    rx = lerp(rx, mx, .2); ry = lerp(ry, my, .2); hx = lerp(hx, mx, .12); hy = lerp(hy, my, .12);
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    halo.style.transform = `translate3d(${hx}px,${hy}px,0)`;
    requestAnimationFrame(loop);
  })();
}

/* ===== hanging ID card (Verlet rope) ===== */
(function () {
  const box = $("#lanyard"), card = $("#idcard"), shape = $("#strapShape"), center = $("#strapPath");
  if (!box) return;
  const N = 12, G = .55, DAMP = .982, MAXV = 16;
  let seg, ax, cw, ch, pts, drag = null, running = false, started = false;
  const rope = () => seg * N;
  function size() {
    const r = box.getBoundingClientRect(), cs = getComputedStyle(card);
    cw = parseFloat(cs.width); ch = parseFloat(cs.height);
    const small = innerWidth < 900;
    seg = small ? 13 : Math.max(10, Math.min(26, (r.height - ch - 80) / N));   // short screens: shorter strap so the card stays on screen
    ax = r.width * .5;
    box.style.setProperty("--grab-top", Math.round(seg * N + ch + 26) + "px");     // label always sits under the hanging card
    if (small) box.style.height = Math.round(seg * N + ch + 60) + "px";
  }
  function init() {
    size();
    const y0 = -(rope() + ch + 60);
    pts = Array.from({ length: N + 1 }, (_, i) => ({ x: ax, y: y0 + i * seg, px: ax, py: y0 + i * seg }));
    if (reduce) pts.forEach((p, i) => { p.x = p.px = ax; p.y = p.py = i * seg; });
    draw();
  }
  function step() {
    pts.forEach((p, i) => {
      if (i === 0) { p.x = p.px = ax; p.y = p.py = 0; return; }
      if (drag && i === N) return;
      let vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
      const s = Math.hypot(vx, vy); if (s > MAXV) { vx *= MAXV / s; vy *= MAXV / s; }
      p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G;
    });
    for (let k = 0; k < 8; k++) for (let i = 0; i < N; i++) {
      const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .001;
      if (d <= seg) continue;                      // only pulls, never pushes
      const f = (d - seg) / d, wa = i === 0 ? 0 : (drag && i === N - 1 ? 1 : 1), wb = drag && i + 1 === N ? 0 : 1, t = wa + wb || 1;
      a.x += dx * f * wa / t; a.y += dy * f * wa / t; b.x -= dx * f * wb / t; b.y -= dy * f * wb / t;
    }
  }
  function draw() {
    const L = pts[N], P = pts[N - 4], ang = -Math.atan2(L.x - P.x, L.y - P.y);   // angle of the last few segments: steadier than one segment
    card.style.transformOrigin = "50% 0";
    card.style.transform = `translate(${L.x - cw / 2}px,${L.y}px) rotate(${ang}rad)`;
    let c = "", left = [], right = [];
    pts.forEach((p, i) => {
      const q = pts[Math.min(i + 1, N)], o = pts[Math.max(i - 1, 0)], tx = q.x - o.x, ty = q.y - o.y, n = Math.hypot(tx, ty) || 1, nx = -ty / n * 8, ny = tx / n * 8;
      left.push(`${p.x + nx},${p.y + ny}`); right.unshift(`${p.x - nx},${p.y - ny}`);
      c += (i ? "L" : "M") + p.x + " " + p.y;
    });
    center.setAttribute("d", c);
    shape.setAttribute("d", "M" + left.join("L") + "L" + right.join("L") + "Z");
  }
  function loop() {
    step(); draw();
    const moving = pts.some((p, i) => i && Math.hypot(p.x - p.px, p.y - p.py) > .06);
    if (moving || drag) requestAnimationFrame(loop); else running = false;
  }
  const go = () => { if (!running && !reduce) { running = true; requestAnimationFrame(loop); } };
  const local = e => { const r = box.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  card.addEventListener("pointerdown", e => {
    card.setPointerCapture(e.pointerId); const m = local(e), L = pts[N];
    drag = { dx: L.x - m.x, dy: L.y - m.y }; go(); e.preventDefault();
  });
  card.addEventListener("pointermove", e => {
    if (!drag) return; const m = local(e), L = pts[N];
    L.x = m.x + drag.dx; L.y = m.y + drag.dy; L.px = L.x; L.py = L.y;
    const dx = L.x - ax, dy = L.y, d = Math.hypot(dx, dy), max = rope() + 2;
    if (d > max) { L.x = ax + dx * max / d; L.y = dy * max / d; }
  });
  const up = () => {
    if (!drag) return; drag = null;
    pts.forEach((p, i) => { if (i) { p.px = p.x - (p.x - p.px) * .35; p.py = p.y - (p.y - p.py) * .35; } });   // calm the throw so it never whips off-screen
    go();
  };
  card.addEventListener("pointerup", up); card.addEventListener("pointercancel", up);
  addEventListener("resize", () => { size(); if (reduce) init(); });
  init();
  onSiteLoaded(() => { if (!started) { started = true; go(); } });
  addEventListener("pageshow", e => { if (e.persisted) { size(); go(); } });   // back/forward cache: re-measure and settle the card
})();

/* ===== superhero mask reveal ===== */
(function () {
  const f = $("#reveal"); if (!f) return;
  let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0, pressed = false, on = false;
  const rect = () => f.getBoundingClientRect();
  const set = e => { const b = rect(); tx = e.clientX - b.left; ty = e.clientY - b.top; };
  const radius = () => rect().width * (pressed ? .32 : .2);
  function loop() {
    x = lerp(x, tx, .18); y = lerp(y, ty, .18); r = lerp(r, tr, .18);
    f.style.setProperty("--mx", x + "px"); f.style.setProperty("--my", y + "px"); f.style.setProperty("--r", Math.max(0, r) + "px");
    if (Math.abs(x - tx) + Math.abs(y - ty) + Math.abs(r - tr) > .4) requestAnimationFrame(loop); else on = false;
  }
  const go = () => { if (!on) { on = true; requestAnimationFrame(loop); } };
  f.addEventListener("pointerenter", e => { set(e); if (r < 1) { x = tx; y = ty; } tr = radius(); go(); });
  f.addEventListener("pointermove", e => { set(e); tr = radius(); go(); });
  f.addEventListener("pointerdown", e => { pressed = true; set(e); tr = radius(); go(); });
  addEventListener("pointerup", () => { if (pressed) { pressed = false; tr = radius(); go(); } });
  f.addEventListener("pointerleave", () => { pressed = false; tr = 0; go(); });
  f.addEventListener("pointercancel", () => { pressed = false; tr = 0; go(); });
})();

/* ===== 3D goo button (Venom Button by exteestudio, MIT) with CSS fallback ===== */
(function () {
  const wrap = $("#collab"), fr = $("#collabFrame"), pill = $("#collabLink");
  pill.textContent = CONTENT.collabLabel;
  const q = new URLSearchParams(location.search).get("3d");      // ?3d=1 forces the 3D button, ?3d=0 turns it off
  try { localStorage.removeItem("collab-slow"); sessionStorage.removeItem("collab-slow"); } catch (_) {}
  /* The WebGL button froze whole pages for seconds while its shaders built, and kept phones' GPUs busy.
     It now runs only on a desktop with a mouse and enough power; phones and weak machines keep the light CSS pill. */
  const nv = navigator, lowEnd = (nv.deviceMemory && nv.deviceMemory < 4) || (nv.hardwareConcurrency && nv.hardwareConcurrency < 4) || (nv.connection && nv.connection.saveData);
  if (q === "0" || (q !== "1" && (reduce || !fine || lowEnd))) return;
  const send = m => fr.contentWindow && fr.contentWindow.postMessage(Object.assign({ venom: "ptr" }, m), "*");
  const rel = e => { const b = fr.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top, pt: e.pointerType || "mouse" }; };
  const fallback = () => { wrap.classList.remove("live"); pill.removeAttribute("style"); fr.remove(); };   // this page only
  function speedTest(tries) {
    setTimeout(() => {                                          // let the shaders warm up first
      if (document.hidden) return speedTest(tries);            // a background tab is always slow: measure when visible
      const t = []; let last = performance.now();
      (function f(now) {
        t.push(now - last); last = now;
        if (t.length < 40) return requestAnimationFrame(f);
        const m = t.slice(1).sort((a, b) => a - b), med = m[Math.floor(m.length / 2)];
        if (med > 55) { if (tries > 0) speedTest(tries - 1); else fallback(); }   // under about 18 fps twice: light CSS pill
      })(last);
    }, 2500);
  }
  const start = () => {
    fr.setAttribute("sandbox", "allow-scripts");                // own origin: the browser can run it in a separate process
    fr.hidden = false; fr.src = "/collab/venom.html?label=" + encodeURIComponent(CONTENT.collabLabel);
    const bail = setTimeout(() => fr.remove(), 15000);          // never loaded: keep the CSS pill
    addEventListener("message", e => {
      if (e.source !== fr.contentWindow || !e.data || !e.data.venom) return;
      const d = e.data;
      if (d.venom === "ready") { clearTimeout(bail); wrap.classList.add("live"); send({ t: "layout" }); speedTest(1); }
      if (d.venom === "layout") {                              // put the real link exactly over the 3D pill
        pill.style.setProperty("--cx", d.cx + "px"); pill.style.setProperty("--cy", (d.cy - d.hh) + "px");
        pill.style.setProperty("--cb", "auto"); pill.style.setProperty("--cw2", d.hw * 2 + "px"); pill.style.setProperty("--ch2", d.hh * 2 + "px");
      }
    });
    addEventListener("pointermove", e => send(Object.assign({ t: "move" }, rel(e))), { passive: true });
    addEventListener("pointerdown", e => send(Object.assign({ t: "down" }, rel(e))), { passive: true });
    addEventListener("pointerup", e => send(Object.assign({ t: "up" }, rel(e))), { passive: true });
    document.addEventListener("pointerleave", () => send({ t: "leave", x: -1, y: -1 }));
    addEventListener("resize", () => send({ t: "layout" }));
  };
  /* The WebGL button compiles heavy shaders on the page's own thread. Starting it during the first paint froze
     the browser, so wait for the first scroll/move/touch (or 4 s), then for an idle moment. */
  let begun = false;
  const kick = () => {
    if (begun) return; begun = true;
    ["pointermove", "scroll", "touchstart", "keydown"].forEach(t => removeEventListener(t, kick));
    (window.requestIdleCallback || (f => setTimeout(f, 300)))(start, { timeout: 1500 });
  };
  onSiteLoaded(() => {
    setTimeout(() => ["pointermove", "scroll", "touchstart", "keydown"].forEach(t => addEventListener(t, kick, { passive: true })), 1200);
    setTimeout(kick, 4000);
  });
  addEventListener("pageshow", e => { if (e.persisted && fr.isConnected && begun) send({ t: "layout" }); });   // back/forward cache: re-place the link
})();
