(() => {
  const S = window.SITE;
  const C = window.CASTLE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Palette (content.js, or ?palette=garden to preview) ── */
  const qp = new URLSearchParams(location.search).get("palette");
  document.documentElement.dataset.palette = qp || S.palette || "sorbet";

  /* ── Icons ───────────────────────────────────────────── */
  const ICON = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="M8.5 13.5L7 22l5-3 5 3-1.5-8.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    castle: '<path d="M4 21V9h3v3h3V9h4v3h3V9h3v12z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'
  };
  const ic = (name, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

  /* ── Project cover illustrations ─────────────────────── */
  const COVERS = {
    chart: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <rect x="20" y="14" width="280" height="152" rx="14" class="ill-fill"/>
      <circle cx="38" cy="30" r="3.5" class="ill-muted"/><circle cx="50" cy="30" r="3.5" class="ill-muted"/><circle cx="62" cy="30" r="3.5" class="ill-muted"/>
      <rect x="38" y="46" width="70" height="8" rx="4" class="ill-muted"/>
      <text x="38" y="80" font-family="Fraunces, serif" font-size="22" class="ill-accent">$214.80</text>
      <rect x="38" y="88" width="46" height="6" rx="3" class="ill-muted"/>
      <g class="ill-line" stroke-width="1"><path d="M140 150h140M140 120h140M140 90h140M140 60h140"/></g>
      <g class="ill-muted">
        <rect x="146" y="118" width="14" height="32" rx="3"/><rect x="166" y="108" width="14" height="42" rx="3"/>
        <rect x="186" y="96" width="14" height="54" rx="3"/>
      </g>
      <g class="ill-accent" opacity=".85">
        <rect x="206" y="88" width="14" height="62" rx="3"/><rect x="226" y="76" width="14" height="74" rx="3"/>
        <rect x="246" y="66" width="14" height="84" rx="3"/><rect x="266" y="58" width="14" height="92" rx="3"/>
      </g>
      <path d="M153 112 L173 102 L193 90 L213 80 L233 68 L253 58 L273 50" fill="none" class="ill-ink" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
      <rect x="38" y="112" width="84" height="38" rx="8" class="ill-muted" opacity=".6"/>
      <text x="48" y="128" font-family="Inter, sans-serif" font-size="9" fill="currentColor" opacity=".6">WACC</text>
      <text x="48" y="143" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="currentColor">9.4%</text>
    </svg>`,
    units: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <rect x="20" y="14" width="280" height="152" rx="14" class="ill-fill"/>
      <rect x="38" y="30" width="90" height="10" rx="5" class="ill-muted"/>
      <rect x="236" y="28" width="46" height="14" rx="7" class="ill-accent" opacity=".85"/>
      ${Array.from({ length: 10 }, (_, i) => {
        const x = 38 + (i % 5) * 50, y = 56 + Math.floor(i / 5) * 54;
        const late = i === 3 || i === 7;
        return `<g transform="translate(${x} ${y})">
          <rect width="44" height="46" rx="8" class="ill-muted" opacity=".55"/>
          <path d="M12 22 L22 14 L32 22 V34 H12 Z" fill="none" class="ill-ink" stroke-width="1.6" stroke-linejoin="round"/>
          <circle cx="36" cy="8" r="4" ${late ? 'class="ill-accent"' : 'fill="#5FB07A"'}/>
        </g>`;
      }).join("")}
    </svg>`,
    globe: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <rect x="20" y="14" width="280" height="152" rx="14" class="ill-fill"/>
      <circle cx="160" cy="90" r="60" class="ill-muted" opacity=".55"/>
      <g fill="none" class="ill-line" stroke-width="1.2">
        <circle cx="160" cy="90" r="60"/>
        <ellipse cx="160" cy="90" rx="26" ry="60"/><ellipse cx="160" cy="90" rx="50" ry="60"/>
        <path d="M100 90h120M108 60h104M108 120h104"/>
      </g>
      <path d="M138 64 L174 78 L188 106 L150 118 L132 96 Z M138 64 L188 106 M174 78 L150 118"
        fill="none" class="ill-accent" stroke-width="1.8" stroke-linejoin="round"/>
      <g class="ill-accent"><circle cx="138" cy="64" r="4"/><circle cx="174" cy="78" r="4"/><circle cx="188" cy="106" r="4"/><circle cx="150" cy="118" r="4"/><circle cx="132" cy="96" r="4"/></g>
      <g class="ill-ink" stroke-width="1.6" stroke-linecap="round" fill="none">
        <path d="M252 38v22"/><path d="M244 66l-8-6M244 72l-9 2M260 66l8-6M260 72l9 2"/>
      </g>
      <ellipse cx="252" cy="68" rx="8" ry="10" fill="currentColor"/>
    </svg>`,
    default: `<svg viewBox="0 0 320 180" aria-hidden="true">
      <rect x="60" y="24" width="200" height="132" rx="14" class="ill-fill"/>
      <rect x="80" y="48" width="100" height="10" rx="5" class="ill-muted"/>
      <rect x="80" y="70" width="160" height="6" rx="3" class="ill-muted" opacity=".6"/>
      <rect x="80" y="84" width="130" height="6" rx="3" class="ill-muted" opacity=".6"/>
      <rect x="80" y="112" width="60" height="22" rx="11" class="ill-accent" opacity=".85"/>
    </svg>`
  };
  const cover = (p) => p.image
    ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">`
    : (COVERS[p.cover] || COVERS.default);

  /* ── Header nav ──────────────────────────────────────── */
  $(".nav").innerHTML =
    S.rooms.map((r) => `<a href="#${r.id}">${esc(r.label)}</a>`).join("") +
    `<a href="#resume" class="nav-all">View all</a>`;

  /* ── Castle (home) ───────────────────────────────────── */
  const pos = (x, y) => `left:${((x + C.OX) / C.W) * 100}%;top:${(y / C.H) * 100}%`;
  $(".castle-view").innerHTML = `
    <div class="castle-stage castle">
      <div class="castle-intro">
        <h1>${esc(S.name)}</h1>
        <p class="castle-sub">${esc(S.castle.subtitle)}</p>
      </div>
      <div class="castle-scene">
        ${C.svg(S.rooms)}
        ${S.rooms.map((r) => {
          const l = C.DOORS[r.id] && C.DOORS[r.id].label;
          return l ? `<a class="door-label at-${l.pos}" href="#${r.id}" data-room="${r.id}" style="${pos(l.x, l.y)}" tabindex="-1" aria-hidden="true">
            <b>${esc(r.label)}</b></a>` : "";
        }).join("")}
      </div>
    </div>
    <nav class="door-list wrap" aria-label="Rooms">
      ${S.rooms.map((r) => `<a href="#${r.id}" data-room="${r.id}"><b>${esc(r.label)}</b>${ic("arrow")}</a>`).join("")}
    </nav>`;

  const castleSvg = $(".castle-scene svg");

  // Light up a door's label when its door is hovered, and vice versa.
  const castleView = $(".castle-view");
  castleView.addEventListener("pointerover", (e) => {
    const a = e.target.closest("[data-room]");
    $$(".castle-view [data-room]").forEach((el) => el.classList.toggle("hot", !!a && el.dataset.room === a.dataset.room));
  });
  castleView.addEventListener("pointerleave", () => $$(".castle-view .hot").forEach((el) => el.classList.remove("hot")));

  // Zoom into the door, then open the room.
  const stage = $(".castle-stage");
  castleView.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-room]");
    if (!a || reduceMotion || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const door = C.DOORS[a.dataset.room];
    if (!door || !stage.offsetParent) return;
    e.preventDefault();
    const r = castleSvg.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const vx = (door.x + C.OX) / C.W;
    stage.style.transformOrigin = `${r.left - s.left + vx * r.width}px ${r.top - s.top + (door.y / C.H) * r.height}px`;
    const anim = stage.animate(
      [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(2.6)", opacity: 0 }],
      { duration: 650, easing: "cubic-bezier(.55,0,.8,.2)", fill: "forwards" }
    );
    anim.onfinish = () => { location.hash = a.dataset.room; anim.cancel(); };
  });

  /* ── Rooms ───────────────────────────────────────────── */
  const ROOM = Object.fromEntries(S.rooms.map((r) => [r.id, r]));
  const roomHead = (id, title, aside = "") => `
    <div class="section-head">
      <div><h2 id="${id}-h">${title}</h2></div>${aside}
    </div>`;

  const BODY = {};

  BODY.about = `
    <div class="about-room">
      <div>
        <h2 id="about-h" class="display">${S.hero.title}</h2>
        <p class="lede">${esc(S.hero.lede)}</p>
        <p class="about-text">${esc(S.about)}</p>
        ${S.interests && S.interests.length ? `<p class="interests"><span>Interests</span>${S.interests.map(esc).join('<i aria-hidden="true">·</i>')}</p>` : ""}
        <div class="actions">
          <a class="btn btn-primary" href="#experience">See my experience ${ic("arrow", "arrow")}</a>
          ${S.resumeUrl ? `<a class="btn btn-ghost" href="${esc(S.resumeUrl)}" download>${ic("download")} Download résumé</a>` : ""}
        </div>
      </div>
      <aside class="fact-card" aria-label="Quick facts">
        <div class="fact-head">
          <div class="avatar" aria-hidden="true">${esc(S.name.split(" ").map((w) => w[0]).join(""))}</div>
          <div><strong>${esc(S.name)}</strong><span>${esc(S.headline)}</span></div>
        </div>
        <dl>${S.facts.map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>
      </aside>
    </div>`;

  const SHOW = 3; // bullets visible before "Show more"
  BODY.experience = roomHead("experience", "Where I've worked") +
    S.experience.map((c) => `
      <article class="company">
        <div class="company-head">
          <div class="company-logo" aria-hidden="true">${esc(c.company[0])}</div>
          <div><h3>${esc(c.company)}</h3>${c.summary ? `<p>${esc(c.summary)}</p>` : ""}</div>
          <span class="chip tint-butter">${c.roles.length} ${c.roles.length === 1 ? "role" : "roles"}</span>
        </div>
        <ol class="timeline">
          ${c.roles.map((r, i) => `
            <li class="role">
              <div class="role-head">
                <h4>${esc(r.title)} <span class="org">· ${esc(r.org)}</span></h4>
                <time>${esc(r.dates)}</time>
              </div>
              <ul id="role-${i}">${r.highlights.map((h, j) => `<li${j >= SHOW ? ' class="extra"' : ""}>${esc(h)}</li>`).join("")}</ul>
              ${r.highlights.length > SHOW
                ? `<button class="more-btn" type="button" aria-expanded="false" aria-controls="role-${i}">Show ${r.highlights.length - SHOW} more ${ic("down")}</button>`
                : ""}
            </li>`).join("")}
        </ol>
      </article>`).join("");

  BODY.skills = roomHead("skills", "What I work with") + `
    <div class="skills-grid">
      ${S.skills.map((s) => `
        <div class="skill tint-${esc(s.tint)}">
          <h3>${esc(s.name)}</h3>
          <ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        </div>`).join("")}
    </div>`;

  const cred = (kind, icon, tint, e) => `
    <div class="cred">
      <div class="cred-icon ${tint}">${ic(icon)}</div>
      <div><small>${kind}</small><h3>${esc(e.title)}</h3><p>${esc(e.org)} · ${esc(e.dates)}</p></div>
    </div>`;
  BODY.credentials = roomHead("credentials", "Education &amp; certifications") + `
    <div class="creds">
      ${S.education.map((e) => cred("Education", "cap", "tint-sky", e)).join("")}
      ${S.certifications.map((e) => cred("Certification", "badge", "tint-lilac", e)).join("")}
    </div>`;

  BODY.projects = roomHead("projects", "Things I've built",
    `<p>Side projects where I take what I know about finance and turn it into something people can use.</p>`) + `
    <div class="projects-grid">
      ${S.projects.map((p) => `
        <a class="project" href="#projects/${esc(p.slug)}">
          <div class="cover tint-${esc(p.tint)}">${cover(p)}</div>
          <div class="project-body">
            <div class="project-meta"><span>${esc(p.year)}</span><span aria-hidden="true">·</span><span>${esc(p.status)}</span></div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.tagline)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            <span class="read">Read more ${ic("arrow")}</span>
          </div>
        </a>`).join("")}
      ${S.projects.length % 2 ? `<div class="project coming"><p><b>More on the way.</b><br>New projects will show up here.</p></div>` : ""}
    </div>`;

  BODY.contact = `
    <div class="contact-card">
      <h2 id="contact-h">Let's work together.</h2>
      <p>Whether it's a role, a project, or a question about one of my tools, I'd love to hear from you.</p>
      <div class="actions">
        <a class="btn btn-primary" href="mailto:${esc(S.email)}">${ic("mail")} Email me</a>
        <a class="btn btn-ghost" href="${esc(S.linkedin)}" target="_blank" rel="noopener">${ic("linkedin")} LinkedIn</a>
        <button class="btn btn-ghost copy-email" type="button">${ic("copy")} Copy email</button>
      </div>
      <p class="copy-note" aria-live="polite"></p>
    </div>`;

  $(".rooms").innerHTML = S.rooms.map((r, i) => {
    const prev = S.rooms[i - 1], next = S.rooms[i + 1];
    return `
    <section class="room wrap" data-room="${r.id}" aria-labelledby="${r.id}-h">
      <a class="back-link" href="#">${ic("back")} Back to the castle</a>
      ${BODY[r.id] || ""}
      <nav class="room-nav" aria-label="More rooms">
        ${prev ? `<a href="#${prev.id}">${ic("back")}<span>${esc(prev.label)}</span></a>` : `<a href="#">${ic("back")}<span>Castle</span></a>`}
        ${next ? `<a href="#${next.id}" class="next"><span>${esc(next.label)}</span>${ic("arrow")}</a>` : `<a href="#" class="next"><span>Castle</span>${ic("castle")}</a>`}
      </nav>
    </section>`;
  }).join("");

  $(".footer-inner").innerHTML = `
    <span>© ${new Date().getFullYear()} ${esc(S.name)} · ${esc(S.location)}</span>
    <nav aria-label="Footer">
      <a href="mailto:${esc(S.email)}">Email</a>
      <a href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
      <a href="#">Castle</a>
    </nav>`;

  /* ── Interactions ────────────────────────────────────── */

  // Show more / less on roles
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".more-btn");
    if (!b) return;
    const role = b.closest(".role");
    const open = role.classList.toggle("open");
    const n = role.querySelectorAll("li.extra").length;
    b.setAttribute("aria-expanded", open);
    b.innerHTML = `${open ? "Show less" : `Show ${n} more`} ${ic("down")}`;
  });

  // Copy email
  $(".copy-email").addEventListener("click", async () => {
    const note = $(".copy-note");
    try { await navigator.clipboard.writeText(S.email); note.textContent = `Copied ${S.email}`; }
    catch { note.textContent = S.email; }
  });

  // Day / night follows sunrise and sunset in San Francisco (sfIsNight is defined in index.html).
  // ?theme=light or ?theme=dark forces one, for previewing.
  const root = document.documentElement;
  const forced = new URLSearchParams(location.search).get("theme");
  const applyDaylight = () => {
    root.dataset.theme = forced === "light" || forced === "dark" ? forced : (window.sfIsNight() ? "dark" : "light");
  };
  applyDaylight();
  setInterval(applyDaylight, 60 * 1000);

  // Header border on scroll
  const header = $(".site-header");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });

  /* ── Project detail (#projects/<slug>) ───────────────── */
  const dlg = $(".project-dialog");
  let lastScroll = 0;

  function openProject(slug) {
    const p = S.projects.find((x) => x.slug === slug);
    if (!p) return;
    dlg.innerHTML = `
      <button class="icon-btn dlg-close" type="button" aria-label="Close">${ic("close")}</button>
      <div class="dlg-cover tint-${esc(p.tint)}">${cover(p)}</div>
      <div class="dlg-body">
        <p class="project-meta"><span>${esc(p.year)}</span><span aria-hidden="true">·</span><span>${esc(p.status)}</span></p>
        <h2 id="dlg-title">${esc(p.title)}</h2>
        <p class="tagline">${esc(p.tagline)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        ${p.sections.map((s) => `
          <section class="dlg-section">
            <h3>${esc(s.heading)}</h3>
            ${s.text ? `<p>${esc(s.text)}</p>` : ""}
            ${s.list ? `<ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
          </section>`).join("")}
        ${p.links && p.links.length ? `<div class="dlg-links">${p.links.map((l, i) =>
          `<a class="btn ${i ? "btn-ghost" : "btn-primary"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ${ic("external")}</a>`).join("")}</div>` : ""}
      </div>`;
    if (!dlg.open) { lastScroll = scrollY; dlg.showModal(); }
    dlg.scrollTop = 0;
    document.title = `${p.title} · ${S.name}`;
  }
  dlg.addEventListener("close", () => {
    if (location.hash.startsWith("#projects/")) {
      history.replaceState(null, "", "#projects");
      document.title = `${ROOM.projects.label} · ${S.name}`;
      scrollTo({ top: lastScroll, behavior: "instant" });
    }
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest(".dlg-close")) dlg.close();
  });

  /* ── Routing: #  = castle, #<room>, #projects/<slug>, #resume = everything ── */
  const body = document.body;
  function show(view, room = "") {
    const changed = body.dataset.view !== view || body.dataset.room !== room;
    const fromRoom = body.dataset.view && body.dataset.view !== "castle";
    body.dataset.view = view;
    body.dataset.room = room;
    $$(".room").forEach((el) => el.classList.toggle("current", el.dataset.room === room));
    $$(".nav a").forEach((a) => a.classList.toggle("active", a.hash === "#" + (view === "all" ? "resume" : room)));
    document.title = view === "room" ? `${ROOM[room].label} · ${S.name}` : view === "all" ? `Résumé · ${S.name}` : S.name;
    if (changed) scrollTo({ top: 0, behavior: "instant" });
    if (view === "castle" && fromRoom && !reduceMotion) {
      stage.style.transformOrigin = "50% 60%";
      stage.animate([{ transform: "scale(1.12)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)" });
    }
  }
  function route() {
    const [id, slug] = decodeURIComponent(location.hash.slice(1)).split("/");
    if (id === "main" && body.dataset.view) return; // "Skip to content" link
    if (id === "resume") show("all");
    else if (ROOM[id]) show("room", id);
    else show("castle");
    if (id === "projects" && slug) openProject(slug);
    else if (dlg.open) dlg.close();
  }
  addEventListener("hashchange", route);
  route();
})();
