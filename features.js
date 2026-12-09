/* ===== extra features: availability, sound, showreel, Ad Hook Lab, Ask Rahan chat =====
   Uses helpers from script.js ($, $$, clamp, pad, reduce, fine, CONTENT, waUrl). */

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

/* ===== sound design (Web Audio, no files; off until the visitor turns it on) ===== */
const sfx = (function () {
  let on = localStorage.getItem("nr-sound") === "on", ctx = null, last = 0;
  const btn = document.createElement("button");
  btn.type = "button"; btn.id = "soundBtn";
  document.body.appendChild(btn);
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
  (async () => {
    for (const img of $$("img", track)) {
      for (let t = 0; t < 4; t++) {
        const ok = await new Promise(r => { img.onload = () => r(true); img.onerror = () => r(false); img.src = `https://drive.google.com/thumbnail?id=${img.dataset.id}&sz=w800${t ? "&r=" + t : ""}`; });
        if (ok) { img.classList.add("in"); break; }
        await new Promise(r => setTimeout(r, 900 * (t + 1)));
      }
    }
  })();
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
  let type = "Clothing";
  const typeBox = $("#labType");
  typeBox.innerHTML = Object.keys(TYPES).map(t => `<button type="button" class="chip" aria-pressed="${t === type}">${t}</button>`).join("");
  typeBox.addEventListener("click", e => {
    const c = e.target.closest(".chip"); if (!c) return;
    $$(".chip", typeBox).forEach(x => x.setAttribute("aria-pressed", x === c)); type = c.textContent;
  });
  const out = $("#labOut");
  out.innerHTML = `<div class="lab-empty"><span class="rec">● REC</span><p>Your three hooks show up here, ready to film.</p></div>`;
  function write() {
    const biz = (form.elements.namedItem("biz").value.trim() || "your brand").slice(0, 40), t = TYPES[type];
    const pick = HOOKS.slice().sort(() => Math.random() - .5).slice(0, 3);
    const fill = s => s.replace(/\{(\w+)\}/g, (_, k) => k === "biz" ? biz : t[k]);
    out.innerHTML = pick.map(([angle, h], i) => {
      const line = fill(h);
      const ask = `Hi Nahidul, I tried your Ad Hook Lab for ${biz} (${type}). I like this hook: "${line}". Can you make this ad for me?`;
      return `<article class="phone" style="--i:${i}">
        <div class="ph-top"><b class="ph-av">${esc(biz[0].toUpperCase())}</b><span><b>${esc(biz)}</b><small>Sponsored</small></span></div>
        <p class="ph-angle">Hook ${i + 1} · ${angle}</p>
        <p class="ph-hook">${esc(line)}</p>
        <a class="ph-cta" href="${waWith(ask)}" target="_blank" rel="noopener">Make this ad with me →</a>
      </article>`;
    }).join("") + `<button type="button" class="lab-again" id="labAgain">↻ Shuffle hooks</button>`;
    $("#labAgain").addEventListener("click", write);
  }
  form.addEventListener("submit", e => { e.preventDefault(); write(); });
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
  const QUICK = ["What do you do?", "How much does it cost?", "Do you run ads for online shops?", "How fast can you deliver?", "Are you available?"];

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
  function answer(q) {
    const t = " " + q.toLowerCase() + " ";
    let best = null, score = 0;
    KB.forEach(e => { const s = e.k.reduce((n, k) => n + (t.includes(k.length < 4 ? ` ${k}` : k) ? k.length : 0), 0); if (s > score) { score = s; best = e; } });
    if (!best) return `I’m not sure about that one, and Rahan would rather answer it himself. <a class="ask-link" href="${waWith("Hi Nahidul, a question from your portfolio: " + q)}" target="_blank" rel="noopener">Ask him on WhatsApp →</a>`;
    let h = esc(typeof best.a === "function" ? best.a() : best.a);
    if (best.go) h += ` <a class="ask-link" href="${best.go[1]}">${best.go[0]} →</a>`;
    if (best.wa) h += ` <a class="ask-link" href="${waUrl}" target="_blank" rel="noopener">Open WhatsApp →</a>`;
    return h;
  }
  function ask(q) {
    q = q.trim(); if (!q) return;
    add("me", esc(q));
    const typing = add("bot typing", "<i></i><i></i><i></i>");
    setTimeout(() => { typing.className = "msg bot"; typing.innerHTML = answer(q); log.scrollTop = log.scrollHeight; }, reduce ? 0 : 650);
  }
  quick.innerHTML = QUICK.map(q => `<button type="button" class="chip">${q}</button>`).join("");
  quick.addEventListener("click", e => { const c = e.target.closest(".chip"); if (c) ask(c.textContent); });
  form.addEventListener("submit", e => { e.preventDefault(); const i = form.elements.namedItem("q"); ask(i.value); i.value = ""; });

  let opened = false;
  const toggle = open => {
    panel.hidden = !open; btn.setAttribute("aria-expanded", open); root.classList.toggle("open", open);
    if (open && !opened) { opened = true; add("bot", "Hi! 👋 Ask me anything about Rahan’s work, or tap a question below."); }
    if (open) form.elements.namedItem("q").focus({ preventScroll: true }); else btn.focus();
  };
  btn.addEventListener("click", () => toggle(panel.hidden));
  $(".ask-x", root).addEventListener("click", () => toggle(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) toggle(false); });
})();
