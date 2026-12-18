(function () {
  const S = window.SITE, U = window.UI, esc = U.esc;
  document.getElementById("chrome").outerHTML = U.header("case");
  document.getElementById("contact-mount").outerHTML = U.contact();
  const main = document.getElementById("main");

  const slug = new URLSearchParams(location.search).get("p");
  const i = S.projects.findIndex((p) => p.slug === slug);

  if (i < 0) {
    document.title = "Project not found, Thangavelu S";
    main.innerHTML = `<section class="cs-hero"><div class="wrap"><a class="back" href="index.html#work">Back to all work</a>
      <h1 class="cs-title">Project not found</h1>
      <p class="cs-summary">That project link doesn't match anything. Pick a project from the work list instead.</p></div></section>`;
    U.initChrome();
    return;
  }

  const p = S.projects[i], next = S.projects[(i + 1) % S.projects.length];
  document.title = `${p.title}, case study by ${S.name}`;
  document.querySelector('meta[name="description"]').setAttribute("content", p.summary);

  const links = [
    p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noreferrer">Live site</a>` : "",
    p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noreferrer">GitHub</a>` : ""
  ].filter(Boolean).join(", ");

  const section = (label, body) => `<section class="cs-section"><div class="wrap"><div class="grid section-grid">
      <h2 class="section-label">${label}</h2><div class="section-body">${body}</div></div></div></section>`;

  main.innerHTML = `
    <section class="cs-hero"><div class="wrap">
      <a class="back" href="index.html#work">${U.arrowSm.replace("<svg", '<svg style="width:14px;height:14px;transform:rotate(-135deg)"')} All work</a>
      <h1 class="cs-title">${esc(p.title)}</h1>
      <p class="cs-summary">${esc(p.summary)}</p>
      <dl class="cs-meta">
        <div><dt>Type</dt><dd>${esc(p.kind)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Links</dt><dd>${links || "Coming soon"}</dd></div>
      </dl>
    </div></section>
    <div class="cs-plate">${U.plate(p.plate).replace("slice", "meet")}</div>
    ${section("Overview", p.overview.map((t) => `<p class="t-lead" style="max-width:34ch">${esc(t)}</p>`).join(""))}
    ${section("How it fits together", `<ol class="flow" style="--n:${p.flow.length}">${p.flow.map((f) => `<li><strong>${esc(f.name)}</strong><span>${esc(f.note)}</span></li>`).join("")}</ol>`)}
    ${section("What I built", `<ul class="points">${p.points.map((x) => `<li><strong>${esc(x.title)}</strong><p class="t-body">${esc(x.text)}</p></li>`).join("")}</ul>`)}
    ${section("Stack", `<ul class="tags" style="margin-top:0">${p.stack.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>`)}
    <section class="next"><div class="wrap">
      <p class="t-label" style="margin-bottom:14px">Next project</p>
      <div class="work-list" style="border-top:0">${U.projectRow(next)}</div>
    </div></section>`;

  U.initChrome();
  U.initRules();
})();
