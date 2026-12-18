/* ==========================================================================
   REUSABLE COMPONENTS
   Small render functions + behaviours shared by every page.
   ========================================================================== */
window.UI = (function () {
  const S = window.SITE;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arrow = '<svg class="row-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>';
  const arrowSm = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>';

  /* ---------- Generated project artwork ---------- */
  function seeded(seed) { let s = seed; return () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296); }

  function plate(kind) {
    const open = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect class="plate-bg" width="400" height="300"/>';
    if (kind === "heart") {
      const r = seeded(7); let dots = "";
      for (let i = 0; i < 170; i++) {
        const g = (r() + r() + r() + r() - 2) * 1.6; // bell-shaped spread
        const x = 292 + g * 70, y = 150 + (r() - 0.5) * 220;
        dots += `<circle class="${i % 5 === 0 ? "plate-dot" : "plate-soft"}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.4 + r() * 2.2).toFixed(1)}"/>`;
      }
      return open + dots +
        '<path class="plate-faint" d="M292 20V280"/>' +
        '<path class="plate-line draw" pathLength="1000" d="M0 170H88l10-9 10 9h40l9 16 15-96 15 118 11-38h44l12-14 14 14H400"/></svg>';
    }
    if (kind === "travel") {
      const nodes = [[60, 230], [140, 130], [235, 175], [315, 80], [360, 150]];
      let rings = "", dots = "";
      [40, 80, 120, 160, 200].forEach((d) => (rings += `<circle class="plate-faint" cx="60" cy="230" r="${d}"/>`));
      nodes.forEach((n, i) => (dots += `<circle class="plate-ring" cx="${n[0]}" cy="${n[1]}" r="${i === 0 || i === nodes.length - 1 ? 9 : 6}"/>`));
      return open + rings +
        '<path class="plate-line draw" pathLength="1000" stroke-dasharray="1000" d="M60 230C80 150 110 130 140 130S210 190 235 175 290 70 315 80 350 130 360 150"/>' +
        dots + "</svg>";
    }
    // homespace: four category tiles
    const tile = (cx, cy, icon) => `<rect class="plate-faint" x="${cx - 80}" y="${cy - 55}" width="160" height="110"/><g class="plate-line" transform="translate(${cx} ${cy})">${icon}</g>`;
    return open +
      tile(110, 80, '<rect x="-34" y="-24" width="68" height="44" rx="3"/><path d="M-14 31h28M0 20v11"/>') +
      tile(290, 80, '<rect x="-34" y="-6" width="68" height="24" rx="5"/><rect x="-26" y="-26" width="52" height="20" rx="4"/><path d="M-30 18v9M30 18v9"/>') +
      tile(110, 220, '<path d="M-30 -6h60v14a22 22 0 0 1-22 22h-16a22 22 0 0 1-22-22z"/><path d="M-12 -14h24M-30 2h-10M30 2h10"/>') +
      tile(290, 220, '<circle r="24"/><circle r="13"/><path d="M24 0h36"/>') +
      "</svg>";
  }

  /* ---------- Chrome (header + footer) ---------- */
  function header(active) {
    const home = active === "home" ? "" : "index.html";
    const link = (id, label) => `<a href="${home}#${id}">${label}</a>`;
    return `<a class="skip" href="#main">Skip to content</a>
    <header class="site-header" id="top"><div class="wrap">
      <a class="brand" href="${home || "#top"}" aria-label="${esc(S.name)}, home"><i></i>${esc(S.name)}</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main">
        ${link("work", "Work")}${link("experience", "Experience")}${link("skills", "Skills")}${link("education", "Education")}
        <a class="nav-cta" href="${home}#contact">Contact</a>
      </nav></div></header>`;
  }

  function footer() {
    return `<div class="site-footer"><span>${esc(S.name)}, ${esc(S.role.toLowerCase())}</span><span>${esc(S.location)}</span><a href="#top">Back to top</a></div>`;
  }

  function contact() {
    return `<section class="contact" id="contact"><div class="wrap">
      <h2>Let's build something together.</h2>
      <a class="contact-mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
      <div class="contact-links">
        <a href="${esc(S.links.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ${arrowSm}</a>
        <a href="${esc(S.links.github)}" target="_blank" rel="noreferrer">GitHub ${arrowSm}</a>
        <a href="${esc(S.links.resume)}" target="_blank" rel="noreferrer">Resume (PDF) ${arrowSm}</a>
      </div>
      ${footer()}
    </div></section>`;
  }

  /* ---------- List components ---------- */
  const projectRow = (p) => `<a class="row" href="case-study.html?p=${encodeURIComponent(p.slug)}" data-slug="${esc(p.slug)}">
      <span class="row-title">${esc(p.title)}</span>
      <span class="row-kind">${esc(p.kind)}</span>
      <span class="row-year"><span>${esc(p.year)}</span>${arrow}</span></a>`;

  const experienceRow = (x) => `<article class="xp">
      <div><p class="t-label">${esc(x.dates)}, ${esc(x.place)}</p><h3 class="t-h3">${esc(x.title)}</h3><p class="xp-company">${esc(x.company)}</p></div>
      <div><p class="t-body">${esc(x.text)}</p><ul class="tags">${x.tags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul></div></article>`;

  const skillRow = (g) => `<div class="skill-row"><h3>${esc(g.group)}</h3><ul class="skill-items">${g.items
    .map((i) => `<li class="skill">${i.icon ? `<i class="${esc(i.icon)}" aria-hidden="true"></i>` : ""}${esc(i.name)}</li>`).join("")}</ul></div>`;

  const educationRow = (e) => `<article class="edu"><p class="t-label">${esc(e.dates)}</p>
      <div><h3 class="t-h3">${esc(e.degree)}</h3><p class="t-body">${esc(e.school)}</p></div>
      <p class="edu-score"><strong>${esc(e.score)}</strong><span class="t-label">${esc(e.scoreLabel)}</span></p></article>`;

  const certRow = (c) => `<div class="cert"><p class="t-label">${esc(c.issuer)}</p><p class="t-h3">${esc(c.name)}</p></div>`;

  /* ---------- Behaviours ---------- */
  function initChrome() {
    const hdr = document.querySelector(".site-header");
    const onScroll = () => hdr.classList.toggle("is-solid", window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    const btn = hdr.querySelector(".menu-btn"), nav = hdr.querySelector(".nav");
    btn.addEventListener("click", () => { const o = nav.classList.toggle("is-open"); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Close" : "Menu"; });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menu"; } });
  }

  function initRules() {
    const els = document.querySelectorAll("[data-rule]");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-in"));
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); io.unobserve(x.target); } }), { threshold: 0.05 });
    els.forEach((e) => io.observe(e));
  }

  /* Hero wordmark: each letter gets heavier as the pointer gets close */
  function initWordmark(el) {
    const text = el.getAttribute("aria-label");
    el.innerHTML = [...text].map((c, i) => c === " " ? '<span class="sp" aria-hidden="true"></span>' : `<span class="ch" aria-hidden="true" style="--i:${i}">${esc(c)}</span>`).join("");
    const chars = [...el.querySelectorAll(".ch")];
    const BASE = 560, MAX = 900;

    const fit = () => { // size the name so it spans the page at its heaviest weight
      el.classList.add("measuring");
      chars.forEach((c) => c.style.setProperty("--w", MAX));
      el.style.fontSize = "100px";
      const avail = el.parentElement.clientWidth;
      el.style.fontSize = (100 * avail / el.offsetWidth * 0.99).toFixed(2) + "px";
      chars.forEach((c) => c.style.setProperty("--w", BASE));
      el.classList.remove("measuring");
    };
    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(fit); window.addEventListener("resize", fit);
    if (reduced) { chars.forEach((c) => c.style.setProperty("--w", 700)); return; }

    const state = chars.map(() => BASE);
    let px = null, py = null, raf = null;
    const tick = () => {
      let moving = false;
      const radius = parseFloat(el.style.fontSize) * 0.95 || 200;
      chars.forEach((c, i) => {
        let target = BASE;
        if (px !== null) {
          const r = c.getBoundingClientRect();
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          target = BASE + (MAX - BASE) * Math.exp(-Math.pow(d / radius, 2) * 2.2);
        }
        state[i] += (target - state[i]) * 0.14;
        if (Math.abs(target - state[i]) > 0.5) moving = true;
        c.style.setProperty("--w", state[i].toFixed(1));
      });
      raf = moving || px !== null ? requestAnimationFrame(tick) : null;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { const t = e.touches ? e.touches[0] : e; px = t.clientX; py = t.clientY; kick(); };
    const leave = () => { px = null; py = null; kick(); };
    const hero = el.closest(".hero");
    hero.addEventListener("pointermove", move); hero.addEventListener("pointerleave", leave);
    hero.addEventListener("touchmove", move, { passive: true }); hero.addEventListener("touchend", leave);
  }

  /* About statement: words light up as you scroll through it */
  function initStatement(el) {
    el.querySelectorAll("p").forEach((para) => {
      para.innerHTML = para.textContent.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
    });
    const words = [...el.querySelectorAll(".w")];
    if (reduced) return;
    const update = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    update(); window.addEventListener("scroll", update, { passive: true }); window.addEventListener("resize", update);
  }

  /* Work list: a project preview follows the pointer */
  function initPreview(list, projects) {
    if (!finePointer || reduced) return;
    const box = document.createElement("div");
    box.className = "preview"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = projects.map((p) => plate(p.plate).replace("<svg", `<svg data-slug="${esc(p.slug)}"`)).join("");
    document.body.appendChild(box);
    let x = 0, y = 0, tx = 0, ty = 0, raf = null, on = false;
    const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; box.style.transform = `translate3d(${x}px,${y}px,0) scale(${on ? 1 : 0.92})`; raf = on || Math.abs(tx - x) > 0.5 ? requestAnimationFrame(loop) : null; };
    list.addEventListener("pointermove", (e) => { tx = e.clientX + 28; ty = e.clientY - box.offsetHeight / 2; if (!raf) raf = requestAnimationFrame(loop); });
    list.querySelectorAll(".row").forEach((row) => {
      row.addEventListener("pointerenter", (e) => {
        box.querySelectorAll("svg").forEach((s) => s.classList.toggle("is-on", s.dataset.slug === row.dataset.slug));
        if (!on) { x = tx = e.clientX + 28; y = ty = e.clientY - box.offsetHeight / 2; }
        on = true; box.classList.add("is-on"); if (!raf) raf = requestAnimationFrame(loop);
      });
      row.addEventListener("pointerleave", () => { on = false; box.classList.remove("is-on"); });
    });
  }

  return { esc, plate, header, footer, contact, projectRow, experienceRow, skillRow, educationRow, certRow, arrowSm, initChrome, initRules, initWordmark, initStatement, initPreview };
})();
