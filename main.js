/* ============================================================
   main.js: builds the page from data.js (no need to edit)
   ============================================================ */
const S = SITE, P = SITE.profile;
const $ = (sel) => document.querySelector(sel);

/* Reusable section heading */
const head = (kicker, title) =>
  `<p class="kicker">${kicker}</p><h2 class="section-title">${title}</h2>`;

const STATUS = { published: "Published", presented: "Presented",
                 review: "Under review", preparation: "In preparation" };

/* ---------- HERO ---------- */
$("#hero").innerHTML = `
  <div class="hero-grid">
    <div class="hero-text">
      ${P.status ? `<span class="status-pill"><span class="dot"></span>${P.status}</span>` : ""}
      <h1>${P.name}</h1>
      <p class="hero-role">${P.role}<br>${P.org}</p>
      <p class="hero-hook">${P.hook}</p>
      <div class="hero-btns">
        <a class="btn btn-primary" href="#research">See my research</a>
        <a class="btn" href="${P.cv}" target="_blank" rel="noopener"><i class="fa-solid fa-file-arrow-down"></i> CV</a>
      </div>
      <div class="icon-links">
        ${S.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener" title="${l.label}" aria-label="${l.label}"><i class="${l.icon}"></i></a>`).join("")}
      </div>
    </div>
    <div class="hero-photo"><img src="${P.photo}" alt="${P.name}" width="1200" height="1500"></div>
  </div>
  <div class="pulse-card" id="pulse"></div>`;

/* ---------- PULSE SLIDER (signature interactive) ---------- */
(function pulseWidget() {
  const steps = [6, 12, 18, 24, 30, 36, 54, 60];
  const notes = { 24: "e-Prime 2025 · 24-pulse star rectifier",
                  30: "IEEE PEEIACON 2026 · ML-optimized 30-pulse",
                  36: "60-pulse fallback mode after switch failure",
                  54: "JEST 2026 · passive pulse tripling",
                  60: "Under review · fault-tolerant 60-pulse" };
  const box = $("#pulse");
  box.innerHTML = `
    <div class="pulse-top">
      <div><p class="kicker">Interactive</p><h3>Why more pulses?</h3>
        <p class="muted small">Drag to raise the pulse number. DC ripple and input-current THD fall (ideal waveforms).</p></div>
      <div class="pulse-stats">
        <div><span id="pN">6</span><small>pulses</small></div>
        <div><span id="pT">–</span><small>ideal THD</small></div>
        <div><span id="pR">–</span><small>DC ripple</small></div>
      </div>
    </div>
    <svg id="pSvg" viewBox="0 0 600 120" preserveAspectRatio="none"><path id="pPath"/></svg>
    <input type="range" id="pIn" min="0" max="${steps.length - 1}" value="0" aria-label="Pulse number">
    <p class="pulse-note" id="pNote"></p>`;

  // THD of ideal n-pulse input current: harmonics at k·n ± 1 with amplitude 1/h
  const thd = n => { let s = 0; for (let k = 1; k < 4000; k++) s += 1/((k*n-1)**2) + 1/((k*n+1)**2); return Math.sqrt(s) * 100; };

  function draw(n) {
    const lo = Math.cos(Math.PI / 6);            // fixed scale = 6-pulse minimum
    let d = "";
    for (let i = 0; i <= 600; i++) {
      const th = (i / 600) * 4 * Math.PI;        // two mains cycles
      const seg = 2 * Math.PI / n;
      const v = Math.cos((th % seg) - seg / 2);  // envelope of n-pulse output
      const y = 110 - ((v - lo) / (1 - lo)) * 100;
      d += (i ? "L" : "M") + i + "," + y.toFixed(1);
    }
    $("#pPath").setAttribute("d", d);
    $("#pN").textContent = n;
    $("#pT").textContent = thd(n).toFixed(1) + "%";
    $("#pR").textContent = ((1 - Math.cos(Math.PI / n)) * 100).toFixed(2) + "%";
    $("#pNote").innerHTML = notes[n] ? `<i class="fa-solid fa-file-lines"></i> ${notes[n]}` : "&nbsp;";
  }
  $("#pIn").addEventListener("input", e => draw(steps[e.target.value]));
  draw(6);
})();

/* ---------- AT A GLANCE ---------- */
$("#glance").innerHTML = `<div class="glance-grid">
  ${S.glance.map(g => `<div class="glance-item"><span class="num">${g.num}</span><span class="label">${g.label}</span></div>`).join("")}
</div>`;

/* ---------- NEWS ---------- */
$("#news").innerHTML = head("Latest", "News") + `<ul class="news-list">
  ${S.news.map(n => `<li><span class="news-date">${n.date}</span><span>${n.text}</span></li>`).join("")}
</ul>`;

/* ---------- ABOUT + SKILLS ---------- */
$("#about").innerHTML = head("About", "Who I am") + `
  <div class="about-grid">
    <img class="avatar" src="${P.avatar}" alt="${P.name}" width="800" height="800" loading="lazy">
    <div>
      <p class="bio">${P.bio}</p>
      <div class="skills">
        ${Object.entries(S.skills).map(([group, items]) => `
          <div class="skill-group"><h4>${group}</h4>
            <div class="chips">${items.map(i => `<span class="chip">${i}</span>`).join("")}</div></div>`).join("")}
      </div>
    </div>
  </div>`;

/* ---------- RESEARCH ---------- */
$("#research").innerHTML = head("Research", "Publications & projects") +
  `<p class="muted small">Click a card to see the problem, method and results.</p>` +
  S.research.map(r => `
  <details class="paper" id="${r.id}">
    <summary>
      <div class="paper-head">
        <span class="status status-${r.status}">${STATUS[r.status]}</span>
        <h3>${r.title}</h3>
        <p class="venue">${r.venue}</p>
        <p class="paper-summary">${r.summary}</p>
      </div>
      <div class="paper-metric"><span>${r.metric}</span><i class="fa-solid fa-chevron-down"></i></div>
    </summary>
    <div class="paper-body">
      <div class="paper-text">
        <p class="authors">${r.authors}</p>
        <h4>Problem</h4><p>${r.problem}</p>
        <h4>Approach</h4><p>${r.approach}</p>
        ${r.results.length ? `<div class="results">${r.results.map(([v, l]) => `<div><span>${v}</span><small>${l}</small></div>`).join("")}</div>` : ""}
        ${r.doi ? `<a class="btn btn-small" href="https://doi.org/${r.doi}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> doi: ${r.doi}</a>` : ""}
      </div>
      ${r.images.length ? `<div class="paper-figs">${r.images.map(im => `
        <figure><img class="zoom" src="${im.src}" alt="${im.caption}" loading="lazy"><figcaption>${im.caption}</figcaption></figure>`).join("")}</div>` : ""}
    </div>
  </details>`).join("");

/* ---------- HARDWARE ---------- */
$("#hardware").innerHTML = head("Hardware lab", "Built and tested on the bench") +
  `<div class="hw-grid">${S.hardware.map(h => `
    <article class="hw-card">
      <div class="hw-img"><img class="zoom" src="${h.img}" alt="${h.title}" loading="lazy"><span class="hw-tag">${h.tag}</span></div>
      <div class="hw-info">
        <h3>${h.title}</h3><p>${h.text}</p>
        <dl>${h.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
      </div>
    </article>`).join("")}</div>`;

/* ---------- EXPERIENCE + EDUCATION ---------- */
const timeline = (items, titleKey) => `<ol class="timeline">${items.map(x => `
  <li class="${x.current ? "current" : ""}">
    <span class="tl-date">${x.date}</span>
    <h3>${x[titleKey]}</h3>
    <p class="tl-org">${x.org}${x.place ? " · " + x.place : ""}</p>
    ${x.text ? `<p class="muted">${x.text}</p>` : ""}
  </li>`).join("")}</ol>`;

$("#experience").innerHTML = head("Career", "Experience & education") + `
  <div class="two-col">
    <div><h4 class="col-title">Experience</h4>${timeline(S.experience, "role")}</div>
    <div><h4 class="col-title">Education</h4>${timeline(S.education, "degree")}</div>
  </div>`;

/* ---------- HONORS ---------- */
$("#honors").innerHTML = head("Recognition", "Honors & awards") + `
  <div class="honors-grid">
    <ul class="honor-list">${S.honors.map(h => `
      <li><span class="honor-year">${h.year}</span><div><h3>${h.title}</h3><p class="muted">${h.text}</p></div></li>`).join("")}
    </ul>
    <figure class="honor-photo"><img class="zoom" src="${S.honorPhoto.src}" alt="${S.honorPhoto.caption}" loading="lazy">
      <figcaption>${S.honorPhoto.caption}</figcaption></figure>
  </div>`;

/* ---------- CONTACT ---------- */
const email = S.links[0].url.replace("mailto:", "");
$("#contact").innerHTML = head("Contact", "Let's talk research") + `
  <div class="contact-card">
    <p class="muted">${S.contact.address}</p>
    <div class="contact-actions">
      <a class="btn btn-primary" href="mailto:${email}"><i class="fa-solid fa-envelope"></i> ${email}</a>
      <button class="btn" id="copyEmail"><i class="fa-regular fa-copy"></i> Copy email</button>
    </div>
    <div class="link-grid">${S.links.slice(1).map(l => `
      <a href="${l.url}" target="_blank" rel="noopener"><i class="${l.icon}"></i>${l.label}</a>`).join("")}</div>
  </div>`;

$("#copyEmail").addEventListener("click", e => {
  navigator.clipboard.writeText(email);
  e.currentTarget.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
});

/* ---------- FOOTER ---------- */
$(".footer").innerHTML = `<p>© ${new Date().getFullYear()} ${P.name} · Last updated ${S.contact.updated}</p>`;

/* ============ BEHAVIOUR ============ */

/* Mobile menu */
$(".nav-toggle").addEventListener("click", () => $(".nav").classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a =>
  a.addEventListener("click", () => $(".nav").classList.remove("open")));

/* Highlight current section in the menu */
const spy = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  document.querySelectorAll(".nav-links a").forEach(a =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main > section").forEach(s => spy.observe(s));

/* Fade sections in as you scroll */
const reveal = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); reveal.unobserve(en.target); }
}), { threshold: 0.1 });
document.querySelectorAll("main > section").forEach(s => { s.classList.add("reveal"); reveal.observe(s); });

/* Click any image with class "zoom" to enlarge it */
const lb = document.createElement("div");
lb.className = "lightbox";
lb.innerHTML = `<img alt=""><button aria-label="Close"><i class="fa-solid fa-xmark"></i></button>`;
document.body.appendChild(lb);
document.addEventListener("click", e => {
  if (e.target.classList.contains("zoom")) {
    lb.querySelector("img").src = e.target.src;
    lb.classList.add("open");
  } else if (lb.contains(e.target)) lb.classList.remove("open");
});
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("open"); });