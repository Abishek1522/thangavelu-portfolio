(function () {
  const S = window.SITE, U = window.UI, $ = (id) => document.getElementById(id);

  $("chrome").outerHTML = U.header("home");
  $("contact-mount").outerHTML = U.contact();

  $("hero-lead").textContent = S.lead;
  $("hero-meta").innerHTML = [
    ["Status", `<span class="status">${U.esc(S.status)}</span>`],
    ["Studying", U.esc(S.studying)],
    ["Based in", U.esc(S.location)]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  $("statement").innerHTML = S.statement.map((t) => `<p>${U.esc(t)}</p>`).join("");
  $("facts").innerHTML = S.facts.map((f) => `<div><dt>${U.esc(f.label)}</dt><dd>${U.esc(f.value)}</dd></div>`).join("");

  $("work-count").textContent = `${S.projects.length} projects, each with a case study`;
  $("work-list").innerHTML = S.projects.map(U.projectRow).join("");
  $("xp-list").innerHTML = S.experience.map(U.experienceRow).join("");
  $("skill-list").innerHTML = S.skills.map(U.skillRow).join("");
  $("edu-list").innerHTML = S.education.map(U.educationRow).join("");
  $("cert-list").innerHTML = S.certifications.map(U.certRow).join("");

  U.initChrome();
  U.initRules();
  U.initWordmark($("wordmark"));
  U.initStatement($("statement"));
  U.initPreview($("work-list"), S.projects);
})();
