/* ===== extra features: availability, sound, showreel, Ad Hook Lab, Ask Rahan chat =====
   Uses helpers from script.js ($, $$, clamp, pad, reduce, fine, CONTENT, waUrl). */

const LANG = () => document.documentElement.lang === "bn" ? "bn" : "en";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waWith = text => `https://wa.me/${CONTENT.whatsapp}?text=${encodeURIComponent(text)}`;

/* ===== availability badge ===== */
const availText = (function () {
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const now = new Date(), m = months[now.getMonth()], next = months[(now.getMonth() + 1) % 12];
  const n = (CONTENT.availability || {}).slots;
  if (n == null) return "";
  return n > 0 ? `${n} project slot${n > 1 ? "s" : ""} left for ${m}` : `Booked for ${m} · taking ${next} projects`;
})();
if (availText) {
  $$(".hero .badge").forEach(b => { b.innerHTML = `<i class="live"></i> ${esc(availText)}`; });
  set("#brief", f => f.insertAdjacentHTML("afterbegin", `<p class="badge avail"><i class="live"></i> ${esc(availText)}</p>`));
}

/* ===== bottom-left dock: language, night mode, sound ===== */
const dock = document.createElement("div");
dock.id = "dock";
{ const n = $("#nav"); if (n) { dock.classList.add("in-nav"); n.appendChild(dock); } else document.body.appendChild(dock); }

/* ===== sound design (Web Audio, no files; off until the visitor turns it on) ===== */
const sfx = (function () {
  let on = localStorage.getItem("nr-sound") === "on", ctx = null, last = 0;
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "soundBtn"; btn.className = "dock-btn";
  dock.appendChild(btn);
  const paint = () => {
    btn.setAttribute("aria-pressed", on); btn.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    btn.innerHTML = `<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="snd-t">Sound ${on ? "on" : "off"}</span>`;
    btn.title = on ? "Sound on" : "Sound off";
  };
  paint();
  const ac = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; };
  function tone(freq, dur, vol, type = "sine", slide = 0) {
    const c = ac(), t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .02);
  }
  function noise(dur, vol, freq) {
    const c = ac(), t = c.currentTime, len = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = "bandpass"; f.frequency.value = freq; f.Q.value = .8; g.gain.value = vol;
    s.buffer = buf; s.connect(f).connect(g).connect(c.destination); s.start(t);
  }
  const play = {
    hover() { const n = performance.now(); if (n - last < 60) return; last = n; tone(1900, .045, .025); },
    click() { noise(.06, .22, 2600); tone(320, .08, .05, "triangle", 160); },
    whoosh() { noise(.32, .16, 900); tone(220, .3, .03, "sine", 90); },
    reel() { noise(.025, .08, 4200); }
  };
  btn.addEventListener("click", () => {
    on = !on; localStorage.setItem("nr-sound", on ? "on" : "off"); paint();
    if (on) { ac(); play.click(); }
  });
  const HOT = "a,button,.chip,.vcard,.logo3d,input,textarea";
  if (fine) document.addEventListener("pointerover", e => {
    if (!on) return; const t = e.target.closest(HOT);
    if (t && t !== btn && !(e.relatedTarget && t.contains(e.relatedTarget))) play.hover();
  });
  document.addEventListener("click", e => {
    if (!on) return; const t = e.target.closest(HOT); if (!t || t === btn) return;
    const a = t.closest("a[href]");
    if (a && a.origin === location.origin && !a.target && !a.hash && !e.ctrlKey && !e.metaKey && !e.shiftKey && a.pathname !== location.pathname) {
      e.preventDefault(); play.whoosh(); document.body.classList.add("leaving"); setTimeout(() => location.href = a.href, 180);
    } else play.click();
  });
  addEventListener("pageshow", () => document.body.classList.remove("leaving"));
  return { reel: () => on && play.reel(), on: () => on };
})();

/* ===== collab button hides after 1s without activity, comes back on touch/scroll ===== */
(function () {
  const c = $("#collab");
  if (!c) return;
  let t = 0, hover = false;
  const hide = () => { if (!hover) c.classList.add("idle"); };
  const wake = () => { c.classList.remove("idle"); clearTimeout(t); t = setTimeout(hide, 1000); };
  ["pointermove", "pointerdown", "touchstart", "scroll", "wheel", "keydown"].forEach(ev => addEventListener(ev, wake, { passive: true }));
  const pill = $("#collabLink");
  if (pill) {
    pill.addEventListener("pointerenter", () => { hover = true; c.classList.remove("idle"); });
    pill.addEventListener("pointerleave", () => { hover = false; wake(); });
    pill.addEventListener("focus", () => { hover = true; c.classList.remove("idle"); });
    pill.addEventListener("blur", () => { hover = false; wake(); });
  }
  wake();
})();

/* ===== scroll-driven film strip showreel ===== */
(function () {
  const track = $("#filmTrack"), sec = $("#reel");
  if (!track || !sec) return;
  const w = CONTENT.work, frames = [];
  const L = w.long.slice(), S = w.short.slice();
  while (L.length || S.length) { if (S.length) frames.push([S.shift(), "short"]); if (L.length) frames.push([L.shift(), "long"]); }
  track.innerHTML = frames.map(([id, k], i) => `<a class="frame f-${k}" href="/work" aria-label="Watch project ${pad(i + 1)} on the Work page"><img data-id="${id}" alt=""><span class="play"></span><span class="fn">${pad(i + 1)}</span></a>`).join("");
  /* Drive refuses bursts of thumbnail requests, so load one at a time and retry */
  const loadFrames = async () => {
    for (const img of $$("img", track)) {
      for (let t = 0; t < 4; t++) {
        const ok = await new Promise(r => { img.onload = () => r(true); img.onerror = () => r(false); img.src = `https://drive.google.com/thumbnail?id=${img.dataset.id}&sz=w800${t ? "&r=" + t : ""}`; });
        if (ok) { img.classList.add("in"); break; }
        await new Promise(r => setTimeout(r, 900 * (t + 1)));
      }
    }
  };
  /* start only when the reel is about to come on screen, so it never slows the first view */
  let started = false;
  const near = () => { if (started) return; if (sec.getBoundingClientRect().top < innerHeight * 2.5) { started = true; removeEventListener("scroll", near); loadFrames(); } };
  addEventListener("scroll", near, { passive: true }); near();
  const tc = $("#filmTc");
  let lastFrame = -1, ticking = false;
  function upd() {
    ticking = false;
    const r = sec.getBoundingClientRect(), span = sec.offsetHeight - innerHeight;
    const p = span > 0 ? clamp(-r.top / span, 0, 1) : 0;
    const dist = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
    track.style.transform = `translate3d(${(-dist * p).toFixed(1)}px,0,0)`;
    const f = Math.floor(p * 24 * 40);                     // 40 "seconds" of reel at 24 fps
    tc.textContent = `00:00:${pad(Math.floor(f / 24))}:${pad(f % 24)}`;
    const fr = Math.floor(p * frames.length);
    if (fr !== lastFrame) { if (lastFrame !== -1) sfx.reel(); lastFrame = fr; }
    sec.style.setProperty("--rp", p.toFixed(3));
  }
  if (reduce) { sec.classList.add("static"); return; }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
  addEventListener("resize", upd); upd();
})();

/* ===== Ad Hook Lab ===== */
(function () {
  const form = $("#lab");
  if (!form) return;
  const TYPES = {
    "Clothing":       { item: "outfit", pain: "having nothing to wear", who: "people who hate boring clothes" },
    "Food":           { item: "meal", pain: "the same boring lunch every day", who: "real food lovers" },
    "Beauty":         { item: "skincare routine", pain: "skin that looks tired all the time", who: "anyone tired of dull skin" },
    "Online course":  { item: "course", pain: "watching tutorials and still feeling stuck", who: "beginners who want a real skill" },
    "Real estate":    { item: "home", pain: "paying rent forever", who: "families looking for their first flat" },
    "Gadgets":        { item: "gadget", pain: "cheap gear that breaks in a week", who: "people who want gear that lasts" },
    "Something else": { item: "product", pain: "settling for ‘good enough’", who: "people who want better" }
  };
  const HOOKS = [
    ["Call-out", "Stop scrolling if you’re one of the {who}."],
    ["POV", "POV: you finally found a {item} that’s actually worth it."],
    ["Pain", "Still dealing with {pain}? Watch this."],
    ["Curiosity", "Nobody told me about {biz} until now. Why?"],
    ["Challenge", "Give {biz} 3 seconds. That’s all it takes."],
    ["Social", "The {item} everyone keeps asking about."],
    ["Warning", "Don’t buy another {item} until you see this."],
    ["Story", "We built {biz} for {who}. Here’s why."],
    ["Relief", "If you’re done with {pain}, this one’s for you."]
  ];
  const TYPES_BN = {
    "Clothing":       { item: "পোশাক", pain: "পরার মতো কিছু না পাওয়া", who: "বোরিং পোশাকে বিরক্ত" },
    "Food":           { item: "খাবার", pain: "প্রতিদিন একই বোরিং লাঞ্চ", who: "আসল খাবারপ্রেমী" },
    "Beauty":         { item: "স্কিনকেয়ার রুটিন", pain: "সবসময় ক্লান্ত দেখানো স্কিন", who: "মলিন স্কিনে বিরক্ত" },
    "Online course":  { item: "কোর্স", pain: "টিউটোরিয়াল দেখেও আটকে থাকা", who: "সত্যিকারের স্কিল শিখতে চান" },
    "Real estate":    { item: "বাড়ি", pain: "সারাজীবন ভাড়া গোনা", who: "প্রথম ফ্ল্যাট খুঁজছেন" },
    "Gadgets":        { item: "গ্যাজেট", pain: "এক সপ্তাহেই নষ্ট হওয়া সস্তা জিনিস", who: "টেকসই জিনিস চান" },
    "Something else": { item: "প্রোডাক্ট", pain: "‘চলবে’ ভেবে মেনে নেওয়া", who: "আরও ভালো কিছু চান" }
  };
  const HOOKS_BN = [
    ["কল-আউট", "{who}? তাহলে স্ক্রল থামান।"],
    ["POV", "POV: অবশেষে এমন একটা {item} পেলেন যেটা সত্যিই দামের যোগ্য।"],
    ["সমস্যা", "এখনো {pain} নিয়ে ঝামেলায়? এটা দেখুন।"],
    ["কৌতূহল", "{biz}-এর কথা এতদিন কেউ বলেনি কেন?"],
    ["চ্যালেঞ্জ", "{biz}-কে ৩ সেকেন্ড দিন। এটুকুই যথেষ্ট।"],
    ["সোশ্যাল প্রুফ", "যে {item} নিয়ে সবাই জিজ্ঞেস করছে।"],
    ["সতর্কতা", "এটা না দেখে আর কোনো {item} কিনবেন না।"],
    ["গল্প", "{biz} বানিয়েছি তাদের জন্য, যারা {who}।"],
    ["স্বস্তি", "{pain} নিয়ে ক্লান্ত? এটা আপনার জন্যই।"]
  ];
  let type = "Clothing", last = null;
  const typeBox = $("#labType");
  typeBox.innerHTML = Object.keys(TYPES).map(t => `<button type="button" class="chip" data-t="${t}" aria-pressed="${t === type}">${t}</button>`).join("");
  typeBox.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    $$(".chip", typeBox).forEach(x => x.setAttribute("aria-pressed", x === c)); type = c.dataset.t;
  });
  const out = $("#labOut");
  const empty = () => out.innerHTML = `<div class="lab-empty"><span class="rec">● REC</span><p>${LANG() === "bn" ? "আপনার তিনটা হুক এখানে আসবে, শুটের জন্য একদম রেডি।" : "Your three hooks show up here, ready to film."}</p></div>`;
  empty();
  function render() {
    if (!last) return empty();
    const bn = LANG() === "bn", biz = last.biz || (bn ? "আপনার ব্র্যান্ড" : "your brand"), t = (bn ? TYPES_BN : TYPES)[last.type];
    const fill = s => s.replace(/\{(\w+)\}/g, (_, k) => k === "biz" ? biz : t[k]);
    out.innerHTML = last.pick.map((n, i) => {
      const [angle, h] = (bn ? HOOKS_BN : HOOKS)[n], line = fill(h);
      const ask = `Hi Nahidul, I tried your Ad Hook Lab for ${biz} (${last.type}). I like this hook: "${line}". Can you make this ad for me?`;
      return `<article class="phone" style="--i:${i}">
        <div class="ph-top"><b class="ph-av">${esc(biz[0].toUpperCase())}</b><span><b>${esc(biz)}</b><small>${bn ? "স্পনসর্ড" : "Sponsored"}</small></span></div>
        <p class="ph-angle">${bn ? "হুক" : "Hook"} ${i + 1} · ${angle}</p>
        <p class="ph-hook">${esc(line)}</p>
        <a class="ph-cta" href="${waWith(ask)}" target="_blank" rel="noopener">${bn ? "এই অ্যাডটা আমার সাথে বানান →" : "Make this ad with me →"}</a>
      </article>`;
    }).join("") + `<button type="button" class="lab-again" id="labAgain">${bn ? "↻ নতুন হুক" : "↻ Shuffle hooks"}</button>`;
    $("#labAgain").addEventListener("click", write);
  }
  function write() {
    const pick = HOOKS.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 3);
    last = { biz: form.elements.namedItem("biz").value.trim().slice(0, 40), type, pick };
    render();
  }
  form.addEventListener("submit", e => { e.preventDefault(); write(); });
  addEventListener("langchange", render);
})();

/* ===== Ask Rahan: instant answers from the site's own info (no AI service, no cost) ===== */
(function () {
  const svc = ["Meta Ads", "Google Ads", "Video Editing", "Motion Graphics", "Graphic Design", "SEO"];
  const KB = [
    { k: ["hi", "hello", "hey", "salam", "assalam", "হ্যালো", "সালাম"], a: "Hey! 👋 I’m Rahan’s assistant. Ask me what he does, how he works, or how to start a project." },
    { k: ["service", "what do you do", "ki koro", "ki kaj", "offer", "help with", "কি কাজ", "সার্ভিস"], a: `Rahan does ${svc.slice(0, -1).join(", ")} and ${svc.at(-1)}. One person for the whole ad: the idea, the edit and the campaign.` },
    { k: ["price", "cost", "budget", "rate", "charge", "fee", "koto", "dam", "khoroch", "taka", "টাকা", "দাম", "খরচ", "কত"], a: "Every project is priced by what it needs, so there’s no fixed rate card. Fill the 30-second brief with your budget and Rahan will send you an honest quote.", go: ["Fill the brief", "/contact#brief"] },
    { k: ["shopify", "ecommerce", "e-commerce", "online store", "online shop", "f-commerce", "fcommerce", "page", "product"], a: "Yes. Product videos and Meta & Google campaigns for online shops are a big part of what Rahan does: ads that send people to buy, not just like." },
    { k: ["how long", "time", "deadline", "fast", "delivery", "urgent", "kobe", "koto din", "somoy", "কত দিন", "সময়"], a: "It depends on the job. A reel or a banner is quick; a full campaign needs setup time. Put your deadline in the brief and Rahan will tell you honestly if he can hit it.", go: ["Fill the brief", "/contact#brief"] },
    { k: ["video", "reel", "edit", "editing", "tiktok", "youtube", "shorts", "ভিডিও"], a: "Reels, ads and long-form videos, cut so the first 3 seconds earn the next 30. See real edits on the Work page.", go: ["See the work", "/work"] },
    { k: ["meta", "facebook", "instagram", "boost", "fb"], a: "Meta Ads on Facebook and Instagram, aimed at buyers, not likes: targeting, creative and testing in one place." },
    { k: ["google", "search ads", "youtube ads"], a: "Google Ads on Search and YouTube, so you show up the moment people look for what you sell." },
    { k: ["seo", "rank", "google search"], a: "SEO so your pages rank and customers keep finding you without paying for every click." },
    { k: ["design", "poster", "banner", "logo", "graphic", "thumbnail"], a: "Posters, banners and brand visuals. You can open the designs full size on the Work page.", go: ["See designs", "/work"] },
    { k: ["motion", "animation", "animate", "caption"], a: "Titles, captions and animation that make your offer clear in seconds." },
    { k: ["process", "how do you work", "steps", "workflow", "kivabe", "কিভাবে"], a: () => "Four steps: " + CONTENT.steps.map((s, i) => `${i + 1}. ${s[0]}`).join(" · ") + ".", go: ["See the process", "/process"] },
    { k: ["tool", "software", "premiere", "after effects", "photoshop", "illustrator", "capcut"], a: "Premiere Pro, After Effects, Photoshop, Illustrator and CapCut for creative; Meta Ads Manager and Google Ads for campaigns." },
    { k: ["available", "availability", "slot", "free now", "book", "start"], a: () => (availText ? availText + ". " : "") + "The fastest way to grab a slot is the brief or WhatsApp.", go: ["Fill the brief", "/contact#brief"] },
    { k: ["ebook", "guide", "book", "lead generation", "cold dm", "free"], a: "Rahan wrote a free Bangla guide on Lead Generation & Cold DM. You can read it right on the site.", go: ["Read the ebook", "/lead-generation-ebook"] },
    { k: ["contact", "hire", "whatsapp", "email", "talk", "call", "number", "যোগাযোগ"], a: "Easiest is WhatsApp. You can also use the brief on the contact page.", wa: true },
    { k: ["bangla", "bengali", "english", "language", "বাংলা"], a: "You can write in Bangla or English, whichever is easier for you." }
  ];
  const BN = [
    "হ্যালো! 👋 আমি রাহানের অ্যাসিস্ট্যান্ট। উনি কী করেন, কীভাবে কাজ করেন, বা প্রজেক্ট কীভাবে শুরু করবেন, জিজ্ঞেস করুন।",
    "রাহান Meta Ads, Google Ads, ভিডিও এডিটিং, মোশন গ্রাফিক্স, গ্রাফিক ডিজাইন আর SEO করেন। পুরো অ্যাডের জন্য একজন মানুষ: আইডিয়া, এডিট আর ক্যাম্পেইন।",
    "প্রতিটা প্রজেক্টের দাম কাজ অনুযায়ী ঠিক হয়, তাই কোনো ফিক্সড রেট নেই। ৩০ সেকেন্ডের ব্রিফে আপনার বাজেট দিন, রাহান সৎ একটা কোটেশন পাঠাবেন।",
    "হ্যাঁ। অনলাইন শপের জন্য প্রোডাক্ট ভিডিও আর Meta ও Google ক্যাম্পেইন রাহানের কাজের বড় একটা অংশ: এমন অ্যাড যা মানুষকে কিনতে পাঠায়, শুধু লাইক দিতে না।",
    "কাজের ওপর নির্ভর করে। একটা রিল বা ব্যানার দ্রুত হয়; পুরো ক্যাম্পেইনে সেটআপের সময় লাগে। ব্রিফে আপনার ডেডলাইন দিন, রাহান সৎভাবে জানাবেন সময়মতো পারবেন কিনা।",
    "রিল, অ্যাড আর লং-ফর্ম ভিডিও, এমনভাবে কাটা যাতে প্রথম ৩ সেকেন্ড পরের ৩০ সেকেন্ড ধরে রাখে। আসল এডিট দেখুন Work পেজে।",
    "Facebook আর Instagram-এ Meta Ads, লাইক নয়, ক্রেতা পাওয়ার জন্য: টার্গেটিং, ক্রিয়েটিভ আর টেস্টিং এক জায়গায়।",
    "Search আর YouTube-এ Google Ads, যাতে মানুষ আপনার জিনিস খোঁজার মুহূর্তেই আপনাকে দেখে।",
    "SEO, যাতে আপনার পেজ র‍্যাঙ্ক করে আর প্রতিটা ক্লিকের জন্য টাকা না দিয়েও কাস্টমার আপনাকে খুঁজে পায়।",
    "পোস্টার, ব্যানার আর ব্র্যান্ড ভিজ্যুয়াল। Work পেজে ডিজাইনগুলো বড় করে দেখতে পারবেন।",
    "টাইটেল, ক্যাপশন আর অ্যানিমেশন, যা কয়েক সেকেন্ডেই আপনার অফার পরিষ্কার করে দেয়।",
    () => "চার ধাপ: ১. হুক · ২. স্ট্র্যাটেজি · ৩. এডিট ও মোশন · ৪. লঞ্চ ও উন্নতি।",
    "ক্রিয়েটিভের জন্য Premiere Pro, After Effects, Photoshop, Illustrator আর CapCut; ক্যাম্পেইনের জন্য Meta Ads Manager আর Google Ads।",
    () => (availText ? availText.replace(/^(\d+) project slots? left for (\w+)$/, (_, n, m) => `${m}-এ আর ${n}টি প্রজেক্ট স্লট বাকি`) + "। " : "") + "স্লট পাওয়ার সবচেয়ে দ্রুত উপায় ব্রিফ বা WhatsApp।",
    "রাহান লিড জেনারেশন আর কোল্ড DM নিয়ে একটা ফ্রি বাংলা গাইড লিখেছেন। সাইটেই পড়তে পারবেন।",
    "সবচেয়ে সহজ WhatsApp। চাইলে কন্টাক্ট পেজের ব্রিফও ব্যবহার করতে পারেন।",
    "বাংলা বা ইংরেজি, যেটা আপনার সুবিধা সেটাতেই লিখুন।"
  ];
  const GO_BN = { "Fill the brief": "ব্রিফ পূরণ করুন", "See the work": "কাজ দেখুন", "See designs": "ডিজাইন দেখুন", "See the process": "প্রসেস দেখুন", "Read the ebook": "ই-বুক পড়ুন" };
  KB.forEach((e, i) => e.bn = BN[i]);
  const QUICK = ["What do you do?", "How much does it cost?", "Do you run ads for online shops?", "How fast can you deliver?", "Are you available?"];
  const QUICK_BN = ["কী কী কাজ করেন?", "খরচ কত?", "অনলাইন শপের অ্যাড চালান?", "কত দিনে ডেলিভারি দেন?", "এখন কি ফ্রি আছেন?"];

  const root = document.createElement("div");
  root.id = "ask";
  root.innerHTML = `
    <button type="button" class="ask-btn" aria-expanded="false" aria-controls="askPanel"><img src="/assets/me-front.webp" alt=""><span>Ask Rahan</span></button>
    <section class="ask-panel" id="askPanel" role="dialog" aria-label="Ask Rahan" hidden>
      <header><img src="/assets/me-front.webp" alt=""><div><b>Ask Rahan</b><small><i class="live"></i> instant answers</small></div><button type="button" class="ask-x" aria-label="Close">✕</button></header>
      <div class="ask-log" aria-live="polite"></div>
      <div class="ask-quick"></div>
      <form class="ask-form"><input name="q" autocomplete="off" maxlength="200" placeholder="Type a question…" aria-label="Your question"><button type="submit" aria-label="Send">↑</button></form>
    </section>`;
  document.body.appendChild(root);
  const btn = $(".ask-btn", root), panel = $(".ask-panel", root), log = $(".ask-log", root), quick = $(".ask-quick", root), form = $(".ask-form", root);

  const add = (who, html) => { const m = document.createElement("div"); m.className = "msg " + who; m.innerHTML = html; log.appendChild(m); log.scrollTop = log.scrollHeight; return m; };
  function answer(q, match = q) {
    const t = " " + match.toLowerCase() + " ", bn = LANG() === "bn";
    let best = null, score = 0;
    KB.forEach(e => { const s = e.k.reduce((n, k) => n + (t.includes(k.length < 4 ? ` ${k}` : k) ? k.length : 0), 0); if (s > score) { score = s; best = e; } });
    if (!best) return bn
      ? `এটা নিয়ে আমি নিশ্চিত না, রাহান নিজেই উত্তর দিতে চাইবেন। <a class="ask-link" href="${waWith("Hi Nahidul, a question from your portfolio: " + q)}" target="_blank" rel="noopener">WhatsApp-এ জিজ্ঞেস করুন →</a>`
      : `I’m not sure about that one, and Rahan would rather answer it himself. <a class="ask-link" href="${waWith("Hi Nahidul, a question from your portfolio: " + q)}" target="_blank" rel="noopener">Ask him on WhatsApp →</a>`;
    const a = bn ? best.bn : best.a;
    let h = esc(typeof a === "function" ? a() : a);
    if (best.go) h += ` <a class="ask-link" href="${best.go[1]}">${bn ? GO_BN[best.go[0]] : best.go[0]} →</a>`;
    if (best.wa) h += ` <a class="ask-link" href="${waUrl}" target="_blank" rel="noopener">${bn ? "WhatsApp খুলুন" : "Open WhatsApp"} →</a>`;
    return h;
  }
  function ask(q, match) {
    q = q.trim(); if (!q) return;
    add("me", esc(q));
    const typing = add("bot typing", "<i></i><i></i><i></i>");
    setTimeout(() => { typing.className = "msg bot"; typing.innerHTML = answer(q, match); log.scrollTop = log.scrollHeight; }, reduce ? 0 : 650);
  }
  const chips = () => quick.innerHTML = (LANG() === "bn" ? QUICK_BN : QUICK).map((q, i) => `<button type="button" class="chip" data-i="${i}">${q}</button>`).join("");
  chips(); addEventListener("langchange", chips);
  quick.addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) ask(c.textContent, QUICK[c.dataset.i]); });
  form.addEventListener("submit", e => { e.preventDefault(); const i = form.elements.namedItem("q"); ask(i.value); i.value = ""; });

  let opened = false;
  const toggle = open => {
    panel.hidden = !open; btn.setAttribute("aria-expanded", open); root.classList.toggle("open", open);
    if (open && !opened) { opened = true; add("bot", LANG() === "bn" ? "হ্যালো! 👋 রাহানের কাজ নিয়ে যা খুশি জিজ্ঞেস করুন, বা নিচের একটা প্রশ্নে চাপুন।" : "Hi! 👋 Ask me anything about Rahan’s work, or tap a question below."); }
    if (open) form.elements.namedItem("q").focus({ preventScroll: true }); else btn.focus();
  };
  btn.addEventListener("click", () => toggle(panel.hidden));
  $(".ask-x", root).addEventListener("click", () => toggle(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) toggle(false); });
})();

/* ===================================================================
   Bangla / English switch
   =================================================================== */
const I18N = (function () {
  const D = {
    "Work": "কাজ", "Process": "প্রসেস", "About": "পরিচয়", "Ebook": "ই-বুক", "Let’s talk": "কথা বলি",
    "nahidul islam rahan": "নাহিদুল ইসলাম রাহান", "Nahidul": "নাহিদুল", "Islam": "ইসলাম", "Rahan": "রাহান",
    "Ads people actually stop for. I plan, edit and run Meta & Google campaigns that turn that attention into customers.": "এমন অ্যাড, যেখানে মানুষ থেমে দেখে। আমি Meta আর Google ক্যাম্পেইন প্ল্যান, এডিট আর রান করি, যাতে সেই মনোযোগ কাস্টমারে পরিণত হয়।",
    "See my work": "আমার কাজ দেখুন", "Start a project": "প্রজেক্ট শুরু করুন",
    "DIGITAL MARKETER & VIDEO EDITOR": "ডিজিটাল মার্কেটার ও ভিডিও এডিটর", "GRAB THE CARD ↑": "কার্ডটা টেনে দেখুন ↑",
    "Video Editing": "ভিডিও এডিটিং", "Motion Graphics": "মোশন গ্রাফিক্স", "Graphic Design": "গ্রাফিক ডিজাইন",
    "What I do": "আমি যা করি", "One person.": "একজন মানুষ।", "The whole ad.": "পুরো অ্যাড।",
    "Facebook and Instagram campaigns aimed at buyers, not likes. Targeting, creative and testing in one place.": "Facebook আর Instagram ক্যাম্পেইন, লাইক নয়, ক্রেতা পাওয়ার জন্য। টার্গেটিং, ক্রিয়েটিভ আর টেস্টিং এক জায়গায়।",
    "Show up on Search and YouTube at the exact moment people look for what you sell.": "মানুষ যখন ঠিক আপনার জিনিসটাই খুঁজছে, তখনই Search আর YouTube-এ আপনাকে দেখাবে।",
    "Pages that rank, so customers keep finding you without you paying for every click.": "এমন পেজ যা র‍্যাঙ্ক করে, যাতে প্রতিটা ক্লিকের জন্য টাকা না দিয়েও কাস্টমার আপনাকে খুঁজে পায়।",
    "Reels, ads and long-form cut so the first 3 seconds earn the next 30.": "রিল, অ্যাড আর লং-ফর্ম ভিডিও এমনভাবে কাটা, যাতে প্রথম ৩ সেকেন্ড পরের ৩০ সেকেন্ড ধরে রাখে।",
    "Titles, captions and animation that make your offer clear in seconds.": "টাইটেল, ক্যাপশন আর অ্যানিমেশন, যা কয়েক সেকেন্ডেই আপনার অফার পরিষ্কার করে দেয়।",
    "Posters, banners and brand visuals that make you look like a brand people trust.": "পোস্টার, ব্যানার আর ব্র্যান্ড ভিজ্যুয়াল, যাতে মানুষ আপনাকে ভরসা করার মতো ব্র্যান্ড হিসেবে দেখে।",
    "Showreel · scroll to roll": "শোরিল · স্ক্রল করলেই চলবে", "tap a frame to watch": "দেখতে যেকোনো ফ্রেমে চাপুন",
    "Scroll down.": "স্ক্রল করুন।", "Roll the reel.": "রিল চলুক।",
    "Ad Hook Lab · try it free": "অ্যাড হুক ল্যাব · ফ্রি ট্রাই করুন", "Your ad.": "আপনার অ্যাড।", "First 3 seconds.": "প্রথম ৩ সেকেন্ড।",
    "Type your business, pick what you sell, and get three scroll-stopping hooks I’d test first.": "আপনার ব্যবসার নাম লিখুন, কী বিক্রি করেন বেছে নিন, আর পেয়ে যান এমন তিনটা হুক যেগুলো আমি প্রথমে টেস্ট করতাম।",
    "Business name": "ব্যবসার নাম", "What do you sell?": "কী বিক্রি করেন?", "Clothing": "পোশাক", "Food": "খাবার", "Beauty": "বিউটি",
    "Online course": "অনলাইন কোর্স", "Real estate": "রিয়েল এস্টেট", "Gadgets": "গ্যাজেট", "Something else": "অন্য কিছু",
    "Write my hooks →": "আমার হুক লিখে দিন →",
    "Selected work": "বাছাই করা কাজ", "Made to": "স্ক্রল থামানোর", "stop the scroll.": "জন্যই বানানো।", "See all work": "সব কাজ দেখুন",
    "Free ebook · Bangla": "ফ্রি ই-বুক · বাংলা", "Read it free →": "ফ্রিতে পড়ুন →",
    "Got a product": "বিক্রি করার মতো", "to sell?": "প্রোডাক্ট আছে?",
    "Tell me what you sell. I’ll show you how I’d get it seen, clicked and bought.": "বলুন আপনি কী বিক্রি করেন। আমি দেখাব কীভাবে সেটা মানুষের চোখে পড়বে, ক্লিক হবে আর বিক্রি হবে।",
    "How I work": "আমি কীভাবে কাজ করি", "Nahidul Islam Rahan.": "নাহিদুল ইসলাম রাহান।",
    "Work that sells.": "যে কাজ বিক্রি করে।", "01 — Selected work": "01 — বাছাই করা কাজ", "Long-form": "লং-ফর্ম",
    "Shorts & Reels": "শর্টস ও রিল", "Banners & Posters": "ব্যানার ও পোস্টার", "See more work": "আরও কাজ দেখুন",
    "From idea to sales": "আইডিয়া থেকে বিক্রি", "in four steps.": "চার ধাপে।", "02 — Process": "02 — প্রসেস",
    "Hook": "হুক", "Strategy": "স্ট্র্যাটেজি", "Edit & motion": "এডিট ও মোশন", "Launch & improve": "লঞ্চ ও উন্নতি",
    "Find the one idea and the first 3 seconds that make people stop scrolling.": "সেই একটা আইডিয়া আর প্রথম ৩ সেকেন্ড খুঁজে বের করা, যা মানুষকে স্ক্রল থামাতে বাধ্য করে।",
    "Pick the audience, the offer and the platform before a single frame is cut.": "একটা ফ্রেম কাটার আগেই অডিয়েন্স, অফার আর প্ল্যাটফর্ম ঠিক করা।",
    "Cut, animate and design the creative so people watch to the end.": "এমনভাবে কাটা, অ্যানিমেট আর ডিজাইন করা যাতে মানুষ শেষ পর্যন্ত দেখে।",
    "Run the ads, read the numbers, cut what doesn’t sell and scale what does.": "অ্যাড চালানো, নাম্বার দেখা, যা বিক্রি করে না সেটা বাদ দেওয়া আর যা করে সেটা বাড়ানো।",
    "I make ads": "আমি এমন অ্যাড বানাই", "that earn attention.": "যা মনোযোগ কেড়ে নেয়।", "HOVER THE PHOTO": "ছবির ওপর মাউস রাখুন", "03 — About": "03 — পরিচয়",
    "I’m Nahidul Islam Rahan, a digital marketer and video editor. I plan your Meta and Google Ads, edit the videos and design the creatives myself, so the idea stays sharp from the first frame to the final click.": "আমি নাহিদুল ইসলাম রাহান, একজন ডিজিটাল মার্কেটার আর ভিডিও এডিটর। আপনার Meta আর Google Ads প্ল্যান করি, ভিডিও এডিট করি আর ক্রিয়েটিভ ডিজাইন নিজেই করি, তাই প্রথম ফ্রেম থেকে শেষ ক্লিক পর্যন্ত আইডিয়াটা ধারালো থাকে।",
    "Every project starts with one question: what should this make someone do? The hook, the edit and the targeting are all built to get that one action.": "প্রতিটা প্রজেক্ট শুরু হয় একটা প্রশ্ন দিয়ে: এটা দেখে মানুষ কী করবে? হুক, এডিট আর টার্গেটিং সবকিছু সেই একটা কাজ করানোর জন্যই বানানো।",
    "Creative Design": "ক্রিয়েটিভ ডিজাইন",
    "Let’s make something": "চলুন এমন কিছু বানাই", "worth clicking.": "যেটায় ক্লিক করতেই হয়।", "04 — Contact": "04 — যোগাযোগ",
    "Email": "ইমেইল", "Copy": "কপি", "Copied": "কপি হয়েছে",
    "Quick brief · 30 seconds": "কুইক ব্রিফ · ৩০ সেকেন্ড", "Tell me what you need. I’ll take it from there.": "কী লাগবে বলুন। বাকিটা আমি দেখছি।",
    "1. What do you need?": "১. কী লাগবে?", "Pick one or more": "এক বা একাধিক বাছুন", "2. Budget": "২. বাজেট",
    "Under $200": "$200-এর কম", "Not sure yet": "এখনো ঠিক করিনি", "3. When do you need it?": "৩. কবে লাগবে?",
    "ASAP": "যত দ্রুত সম্ভব", "This month": "এই মাসে", "Next month": "আগামী মাসে", "Just exploring": "শুধু দেখছি",
    "Your name": "আপনার নাম", "(optional)": "(ঐচ্ছিক)", "About your business": "আপনার ব্যবসা সম্পর্কে",
    "Pick at least one thing you need.": "অন্তত একটা জিনিস বাছুন।", "Send brief on WhatsApp →": "WhatsApp-এ ব্রিফ পাঠান →", "Send brief on WhatsApp": "WhatsApp-এ ব্রিফ পাঠান", "or send it by email": "অথবা ইমেইলে পাঠান",
    "Free guides": "ফ্রি গাইড", "that win clients.": "যা ক্লায়েন্ট এনে দেয়।", "05 — Ebook": "05 — ই-বুক",
    "Bangla · 70 pages · Free": "বাংলা · ৭০ পৃষ্ঠা · ফ্রি", "← Ebook": "← ই-বুক", "Download PDF": "PDF ডাউনলোড", "Open PDF": "PDF খুলুন",
    "Ask Rahan": "রাহানকে জিজ্ঞেস করুন", "instant answers": "সাথে সাথে উত্তর",
    "Menu": "মেনু", "Pages": "পেজ", "Settings": "সেটিংস", "Language": "ভাষা", "Theme": "থিম", "Sound": "সাউন্ড",
    "e.g. Dhaka Threads": "যেমন: ঢাকা থ্রেডস", "Type a question…": "প্রশ্ন লিখুন…", "What do you sell, and who buys it?": "আপনি কী বিক্রি করেন, আর কারা কেনে?"
  };
  const MONTHS = { January: "জানুয়ারি", February: "ফেব্রুয়ারি", March: "মার্চ", April: "এপ্রিল", May: "মে", June: "জুন", July: "জুলাই", August: "আগস্ট", September: "সেপ্টেম্বর", October: "অক্টোবর", November: "নভেম্বর", December: "ডিসেম্বর" };
  const bnNum = s => String(s).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
  const RULES = [
    [/^(\d+) project slots? left for (\w+)$/, (_, n, m) => `${MONTHS[m] || m}-এ আর মাত্র ${bnNum(n)}টি প্রজেক্ট স্লট বাকি`],
    [/^Booked for (\w+) · taking (\w+) projects$/, (_, a, b) => `${MONTHS[a] || a}-এর বুকিং শেষ · ${MONTHS[b] || b}-এর প্রজেক্ট নিচ্ছি`],
    [/^Project (\d+)$/, (_, n) => `প্রজেক্ট ${n}`],
    [/^Design (\d+)$/, (_, n) => `ডিজাইন ${n}`]
  ];
  const tr = s => { if (D[s]) return D[s]; for (const [re, f] of RULES) if (re.test(s)) return s.replace(re, f); return null; };
  const SKIP = "script,style,svg,#loader,.id-name,.ask-log,.lab-out,[data-split],.line,.ch,iframe,textarea,.editor .th,.tl-row b,.ed-head,.mon-res";
  let done = [];                                     // [node, original] pairs to restore
  function apply(root) {
    if (root.nodeType === 3) root = root.parentElement;
    if (!root || !root.querySelectorAll) return;
    const splits = [...(root.matches("[data-split],.line") ? [root] : []), ...root.querySelectorAll("[data-split],.line")];
    splits.forEach(el => {
      if (el.dataset.enHtml != null) return;
      const b = tr(el.textContent.trim()); if (!b) return;
      el.dataset.enHtml = el.innerHTML; el.textContent = b; el.classList.add("i18n-bn");
    });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && !n.parentElement.closest(SKIP) ? 1 : 2 });
    const nodes = []; let n; while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(n => {
      const raw = n.nodeValue, key = raw.trim().replace(/\s+/g, " "); if (!key) return;
      const b = tr(key); if (!b) return;
      done.push([n, raw]); n.nodeValue = raw.replace(raw.trim(), b);
    });
    root.querySelectorAll("[placeholder]").forEach(el => {
      if (el.dataset.enPh != null) return; const b = tr(el.placeholder); if (!b) return;
      el.dataset.enPh = el.placeholder; el.placeholder = b;
    });
  }
  function revert() {
    done.forEach(([n, raw]) => { n.nodeValue = raw; }); done = [];
    $$("[data-en-html]").forEach(el => { el.innerHTML = el.dataset.enHtml; delete el.dataset.enHtml; el.classList.remove("i18n-bn"); });
    $$("[data-en-ph]").forEach(el => { el.placeholder = el.dataset.enPh; delete el.dataset.enPh; });
  }
  let fontsIn = false;
  const fonts = () => { if (fontsIn) return; fontsIn = true; const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@600;700&family=Hind+Siliguri:wght@400;500;600&display=swap"; document.head.appendChild(l); };
  let busy = false;
  const mo = new MutationObserver(ms => { if (busy || LANG() !== "bn") return; busy = true; ms.forEach(m => m.addedNodes.forEach(a => apply(a))); busy = false; });
  function set(lang) {
    busy = true;
    document.documentElement.lang = lang;
    localStorage.setItem("nr-lang", lang);
    if (lang === "bn") { fonts(); apply(document.body); } else revert();
    busy = false;
    dispatchEvent(new Event("langchange"));
  }
  mo.observe(document.body, { childList: true, subtree: true });
  return { set, init() {
    const q = new URLSearchParams(location.search).get("lang");    // ?lang=bn makes a shareable Bangla link
    if (q === "bn" || q === "en") localStorage.setItem("nr-lang", q);
    if (localStorage.getItem("nr-lang") === "bn") set("bn");
    else if (document.documentElement.lang !== "en") { document.documentElement.lang = "en"; dispatchEvent(new Event("langchange")); }   // the head script may have guessed bn: repaint the switch
  } };
})();

/* ===================================================================
   Night edit mode + scene colours that change while you scroll
   =================================================================== */
const html = document.documentElement;
{ const q = new URLSearchParams(location.search).get("theme"); if (q === "night" || q === "day") { localStorage.setItem("nr-theme", q); html.classList.toggle("night", q === "night"); } }
const theme = {
  get night() { return html.classList.contains("night"); },
  set(on) { html.classList.toggle("night", on); localStorage.setItem("nr-theme", on ? "night" : "day"); if (on) html.removeAttribute("data-scene"); dispatchEvent(new Event("themechange")); }
};
(function scenes() {
  const MAP = [["#reel", "dark"], ["#hooklab", "green"], [".cta-band", "green"], [".editor", "dark"], [".ebook-band", "green"]];
  const els = [];
  MAP.forEach(([s, scene]) => $$(s).forEach(e => { const sec = e.closest("section") || e; sec.dataset.sceneOf = scene; els.push(sec); }));
  if (!els.length) return;
  let queued = false;
  const paint = () => {
    queued = false;
    if (theme.night) return;
    const mid = innerHeight / 2, hit = els.find(e => { const r = e.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
    if (hit) { if (html.dataset.scene !== hit.dataset.sceneOf) html.dataset.scene = hit.dataset.sceneOf; }
    else if (html.hasAttribute("data-scene")) html.removeAttribute("data-scene");
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  addEventListener("resize", paint); addEventListener("themechange", paint); paint();
})();

/* dock buttons */
(function () {
  const lang = document.createElement("button"), night = document.createElement("button");
  lang.type = night.type = "button"; lang.className = night.className = "dock-btn";
  lang.id = "langBtn"; night.id = "nightBtn";
  const paint = () => {
    const bn = LANG() === "bn";
    lang.textContent = bn ? "EN" : "বাং"; lang.setAttribute("aria-label", bn ? "Switch to English" : "বাংলায় দেখুন"); lang.title = bn ? "English" : "বাংলা";
    night.innerHTML = theme.night
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>`;
    night.setAttribute("aria-pressed", theme.night); night.setAttribute("aria-label", theme.night ? "Day mode" : "Night edit mode"); night.title = theme.night ? "Day mode" : "Night edit mode";
  };
  lang.addEventListener("click", () => I18N.set(LANG() === "bn" ? "en" : "bn"));
  night.addEventListener("click", () => theme.set(!theme.night));
  addEventListener("langchange", paint); addEventListener("themechange", paint);
  dock.prepend(lang, night); paint();
})();
/* ===== phone sidebar: corner menu button opens a drawer with pages + settings ===== */
(function () {
  const nav = $("#nav"); if (!nav) return;
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "menuBtn"; btn.setAttribute("aria-label", "Menu"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "drawer");
  btn.innerHTML = `<span aria-hidden="true"><i></i><i></i><i></i></span>`;
  nav.appendChild(btn);
  const shade = document.createElement("div"); shade.id = "drawerShade"; shade.hidden = true;
  const dr = document.createElement("aside");
  dr.id = "drawer"; dr.setAttribute("aria-label", "Menu"); dr.hidden = true;
  const links = $$("#nav nav a").map(a => `<a href="${a.getAttribute("href")}"${a.getAttribute("aria-current") ? ' aria-current="page"' : ""} class="${a.classList.contains("nav-cta") ? "dr-cta" : ""}">${a.textContent}</a>`).join("");
  dr.innerHTML = `
    <header><b>nahidul islam rahan</b><button type="button" class="dr-x" aria-label="Close">✕</button></header>
    <p class="dr-h">Pages</p>
    <nav class="dr-links">${links}</nav>
    <p class="dr-h">Settings</p>
    <div class="dr-set">
      <div class="dr-row" data-for="langBtn"><span>Language</span></div>
      <div class="dr-row" data-for="nightBtn"><span>Theme</span></div>
      <div class="dr-row" data-for="soundBtn"><span>Sound</span></div>
    </div>`;
  document.body.append(shade, dr);
  const mq = matchMedia("(max-width:640px)");
  const place = () => {                                   // buttons live in the drawer on phones, in the nav bar on bigger screens
    ["langBtn", "nightBtn", "soundBtn"].forEach(id => {
      const b = document.getElementById(id); if (!b) return;
      if (mq.matches) $(`.dr-row[data-for="${id}"]`, dr).appendChild(b); else dock.appendChild(b);
    });
    if (!mq.matches) toggle(false);
  };
  let open = false;
  function toggle(v) {
    if (v === open) return; open = v;
    btn.setAttribute("aria-expanded", v); document.documentElement.classList.toggle("drawer-open", v);
    if (v) { shade.hidden = dr.hidden = false; requestAnimationFrame(() => { shade.classList.add("on"); dr.classList.add("on"); }); $(".dr-x", dr).focus(); }
    else { shade.classList.remove("on"); dr.classList.remove("on"); setTimeout(() => { if (!open) shade.hidden = dr.hidden = true; }, 320); btn.focus({ preventScroll: true }); }
  }
  btn.addEventListener("click", () => toggle(!open));
  shade.addEventListener("click", () => toggle(false));
  $(".dr-x", dr).addEventListener("click", () => toggle(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && open) toggle(false); });
  (mq.addEventListener ? mq.addEventListener("change", place) : mq.addListener(place));
  place();
})();
/* ===== instant page changes: prerender a page when the visitor heads for its link ===== */
(function () {
  if (HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    const s = document.createElement("script"); s.type = "speculationrules";
    s.textContent = JSON.stringify({ prerender: [{ where: { and: [{ href_matches: "/*" }, { not: { href_matches: "/*.pdf" } }, { not: { href_matches: "/assets/*" } }] }, eagerness: "moderate" }] });
    document.head.appendChild(s); return;
  }
  const done = new Set();                                   // other browsers: prefetch on hover / touch
  const pre = e => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a || a.origin !== location.origin || a.pathname === location.pathname || /\.(pdf|jpg|png|webp)$/i.test(a.pathname) || done.has(a.pathname)) return;
    done.add(a.pathname); const l = document.createElement("link"); l.rel = "prefetch"; l.href = a.pathname; document.head.appendChild(l);
  };
  document.addEventListener("pointerover", pre, { passive: true }); document.addEventListener("touchstart", pre, { passive: true });
})();
I18N.init();

/* ===================================================================
   Hover preview on video cards (desktop hover / phone long-press)
   CONTENT.work.previews can map a Drive id to a short mp4 that plays here.
   =================================================================== */
(function () {
  const SEL = ".vcard:not(.is-image),.frame";
  const previews = (CONTENT.work && CONTENT.work.previews) || {};
  const idOf = c => c.dataset.id || ((c.querySelector("img[data-id]") || {}).dataset || {}).id || (((c.querySelector("img") || {}).src || "").match(/id=([\w-]+)/) || [])[1];
  let cur = null, tTimer = 0, timer = 0, suppress = false;
  function start(c) {
    if (cur === c || c.classList.contains("playing")) return; stop();
    cur = c; c.classList.add("pv");
    let f = 0; const tc = document.createElement("span"); tc.className = "pv-tc"; c.appendChild(tc);
    const tick = () => { f++; tc.textContent = `● PREVIEW 00:00:${pad(Math.floor(f / 24) % 60)}:${pad(f % 24)}`; };
    tick(); tTimer = setInterval(tick, 1000 / 24);
    const id = idOf(c);
    if (id && previews[id]) { const v = document.createElement("video"); Object.assign(v, { src: previews[id], muted: true, loop: true, playsInline: true, autoplay: true }); v.className = "pv-video"; c.appendChild(v); v.play().catch(() => {}); }
  }
  function stop() {
    if (!cur) return; clearInterval(tTimer);
    cur.classList.remove("pv"); cur.querySelectorAll(".pv-tc,.pv-video").forEach(e => e.remove()); cur = null;
  }
  if (fine) {
    document.addEventListener("pointerover", e => { const c = e.target.closest(SEL); if (c && c !== cur) { clearTimeout(timer); timer = setTimeout(() => start(c), 180); } });
    document.addEventListener("pointerout", e => { const c = e.target.closest(SEL); if (c && !(e.relatedTarget && c.contains(e.relatedTarget))) { clearTimeout(timer); if (c === cur) stop(); } });
  }
  document.addEventListener("touchstart", e => { const c = e.target.closest(SEL); if (!c) return; clearTimeout(timer); timer = setTimeout(() => { start(c); suppress = true; }, 420); }, { passive: true });
  ["touchend", "touchcancel", "touchmove"].forEach(ev => document.addEventListener(ev, () => { clearTimeout(timer); stop(); }, { passive: true }));
  document.addEventListener("click", e => { if (suppress && e.target.closest(SEL)) { e.preventDefault(); e.stopImmediatePropagation(); } suppress = false; }, true);
  document.addEventListener("contextmenu", e => { if (e.target.closest(SEL) && cur) e.preventDefault(); });
})();

/* ===================================================================
   Cursor turns into a PLAY / VIEW bubble over work
   =================================================================== */
(function () {
  const cur = $("#cursor"); if (!cur || !fine) return;
  addEventListener("pointermove", e => {
    const t = e.target;
    cur.classList.toggle("play", !!t.closest(".vcard:not(.is-image):not(.playing),.frame"));
    cur.classList.toggle("view", !!t.closest(".vcard.is-image"));
  }, { passive: true });
})();

/* ===================================================================
   Easter egg: type R-E-C (or long-press the name on a phone)
   =================================================================== */
(function () {
  let buf = "", open = false;
  function show() {
    if (open) return; open = true;
    const bn = LANG() === "bn";
    const o = document.createElement("div");
    o.className = "egg"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Secret take");
    o.innerHTML = `<div class="egg-leader" aria-hidden="true"><span>3</span></div>
      <div class="egg-card">
        <p class="egg-rec">● REC <span>TAKE 07 · SCENE 01</span></p>
        <h2>${bn ? "আপনি গোপন টেকটা খুঁজে পেয়েছেন।" : "You found the secret take."}</h2>
        <p>${bn ? "যারা ছোট ছোট ডিটেইল খেয়াল করে, তারাই সেরা ক্লায়েন্ট। চলুন একসাথে কিছু বানাই।" : "People who notice the details make the best clients. Let’s make something together."}</p>
        <div class="egg-act"><a class="btn btn-accent" target="_blank" rel="noopener" href="${waWith("Hi Nahidul, I found the secret REC on your portfolio 🎬 Let's talk about my project.")}">${bn ? "প্রজেক্ট শুরু করুন →" : "Start a project →"}</a><button type="button" class="btn btn-ghost egg-x">${bn ? "কাট!" : "Cut!"}</button></div>
      </div>`;
    document.body.appendChild(o);
    sfx.on() && sfx.reel();
    const num = $(".egg-leader span", o); let n = 3;
    const step = setInterval(() => { n--; if (n > 0) { num.textContent = n; sfx.reel(); } else { clearInterval(step); o.classList.add("rolling"); $(".egg-x", o).focus(); } }, reduce ? 10 : 420);
    const close = () => { o.classList.add("bye"); setTimeout(() => { o.remove(); open = false; }, 300); removeEventListener("keydown", k); };
    const k = e => { if (e.key === "Escape") close(); };
    addEventListener("keydown", k);
    $(".egg-x", o).addEventListener("click", close);
    o.addEventListener("click", e => { if (e.target === o) close(); });
  }
  addEventListener("keydown", e => {
    if (e.target.closest && e.target.closest("input,textarea,[contenteditable]")) return;
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-3);
    if (buf === "rec") { buf = ""; show(); }
  });
  const name = $(".nav-name"); let lp = 0, fired = false;
  if (name) {
    name.addEventListener("touchstart", () => { fired = false; lp = setTimeout(() => { fired = true; show(); }, 700); }, { passive: true });
    ["touchend", "touchmove", "touchcancel"].forEach(ev => name.addEventListener(ev, () => clearTimeout(lp), { passive: true }));
    name.addEventListener("click", e => { if (fired) { e.preventDefault(); fired = false; } });
    name.addEventListener("contextmenu", e => e.preventDefault());
  }
  window.rollTake = show;
})();

/* ===================================================================
   Sliding glass pill behind the menu links (nav bar + phone drawer)
   =================================================================== */
(function () {
  function slider(box, sel) {
    if (!box) return;
    const pill = document.createElement("i");
    pill.className = "nav-pill"; pill.setAttribute("aria-hidden", "true");
    box.prepend(pill); box.classList.add("has-pill");
    const links = () => $$(sel, box), home = () => links().find(a => a.getAttribute("aria-current") === "page");
    const to = (a, snap) => {
      if (!a || !a.offsetWidth) { pill.classList.remove("on"); return; }
      if (snap) pill.classList.add("snap");
      pill.style.cssText = `--x:${a.offsetLeft}px;--y:${a.offsetTop}px;--w:${a.offsetWidth}px;--h:${a.offsetHeight}px`;
      pill.classList.add("on");
      if (snap) { void pill.offsetWidth; pill.classList.remove("snap"); }
    };
    box.addEventListener("pointerover", e => { const a = e.target.closest(sel); if (a && box.contains(a)) to(a); });
    box.addEventListener("focusin", e => { const a = e.target.closest(sel); if (a) to(a); });
    box.addEventListener("pointerleave", () => to(home()));
    box.addEventListener("focusout", e => { if (!box.contains(e.relatedTarget)) to(home()); });
    const reset = () => requestAnimationFrame(() => to(home(), true));
    reset(); addEventListener("resize", reset); addEventListener("langchange", reset);
    if (document.fonts) document.fonts.ready.then(reset);
    return reset;
  }
  slider($("#nav nav"), "a:not(.nav-cta)");
  const dr = $("#drawer .dr-links"), again = slider(dr, "a:not(.dr-cta)");
  if (again) new MutationObserver(() => { if (!$("#drawer").hidden) again(); }).observe($("#drawer"), { attributes: true, attributeFilter: ["class"] });
})();

/* ===================================================================
   Glass CTA buttons: a soft light follows the pointer
   =================================================================== */
if (fine && !reduce) $$(".btn-pro").forEach(b => {
  b.addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect();
    b.style.setProperty("--sx", (e.clientX - r.left) + "px"); b.style.setProperty("--sy", (e.clientY - r.top) + "px");
  }, { passive: true });
});

/* ===================================================================
   Chrome hero name: a liquid glint follows the pointer across the letters
   =================================================================== */
(function () {
  const h = $(".hero h1"); if (!h || !fine || reduce) return;
  let parts = [], rects = [], px = 0, py = 0, queued = false;
  const measure = () => { parts = $$(".ch", h); if (!parts.length) parts = $$(".line", h); rects = parts.map(p => p.getBoundingClientRect()); };
  const paint = () => {
    queued = false;
    parts.forEach((p, i) => { const r = rects[i]; p.style.setProperty("--gx", (px - r.left) + "px"); p.style.setProperty("--gy", (py - r.top) + "px"); });
  };
  h.addEventListener("pointerenter", () => { measure(); h.classList.add("glint"); });
  h.addEventListener("pointermove", e => { px = e.clientX; py = e.clientY; if (!queued) { queued = true; requestAnimationFrame(paint); } }, { passive: true });
  h.addEventListener("pointerleave", () => { h.classList.remove("glint"); parts.forEach(p => { p.style.removeProperty("--gx"); p.style.removeProperty("--gy"); }); });
})();
