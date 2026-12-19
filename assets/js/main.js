/* Portfolio behaviour: no frameworks, no dependencies. Content lives in data.js. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* ------------------------------------------------------------ Icons (Lucide, MIT) */
  const ICONS = {
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "arrow-left": '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    award: '<path d="m15.48 12.89 1.51 8.53a.5.5 0 0 1-.81.47l-3.58-2.69a1 1 0 0 0-1.2 0l-3.59 2.69a.5.5 0 0 1-.81-.47l1.52-8.53"/><circle cx="12" cy="8" r="6"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    "file-text": '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    sparkles: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
    play: '<path d="M6 3l14 9-14 9V3z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>'
  };
  const LINK_ICON = { live: "globe", code: "github", paper: "file-text", "3d": "cube", video: "play" };
  const CAT_LABEL = { robotics: "Robotics", software: "Software", ai: "AI / ML" };

  const svg = (name, cls = "icon") =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

  function hydrateIcons(root = document) {
    root.querySelectorAll("[data-icon]").forEach((el) => {
      el.outerHTML = svg(el.dataset.icon, el.getAttribute("class") || "icon");
    });
  }

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const isExternal = (href) => /^https?:\/\//.test(href);
  const linkAttrs = (href) => (isExternal(href) ? ' target="_blank" rel="noopener"' : "");

  const DATA = (window.PORTFOLIO && window.PORTFOLIO.projects) || [];
  const hasCaseStudy = (p) => p.caseStudy !== false;
  const projectUrl = (p) => `project-details.html?id=${encodeURIComponent(p.id)}`;

  /* Featured first (by rank), then everything else in file order. */
  const ordered = DATA.map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.featured ?? 999) - (b.p.featured ?? 999) || a.i - b.i)
    .map((x) => x.p);

  /* ------------------------------------------------------------ Cards */
  function coverGen(p) {
    const cat = (p.categories || []).map((c) => CAT_LABEL[c]).join(" · ");
    return `<div class="cover-gen" aria-hidden="true"><span class="mono">${esc(cat)}</span><strong>${esc(p.title)}</strong></div>`;
  }

  function card(p) {
    const cs = hasCaseStudy(p);
    const primary = cs ? projectUrl(p) : (p.links && p.links[0] ? p.links[0].href : "#");
    const media = p.cover
      ? `<img src="${esc(p.cover.src)}" alt="" loading="lazy" decoding="async" width="800" height="500">`
      : coverGen(p);
    const badge = p.badge ? `<span class="card-badge">${svg("award")}${esc(p.badge)}</span>` : "";
    const secondary = cs
      ? (p.links || []).filter((l) => ["live", "code", "paper"].includes(l.kind))
      : [];
    const linksHtml = secondary
      .map((l) => `<a href="${esc(l.href)}"${linkAttrs(l.href)}>${svg(LINK_ICON[l.kind] || "external")}${esc(l.label)}</a>`)
      .join("");
    const moreLabel = cs
      ? `Case study ${svg("arrow-right")}`
      : `${esc(p.links && p.links[0] ? p.links[0].label : "Open")} ${svg("external")}`;
    const tags = (p.stack || []).slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join("");

    return `
      <article class="card" data-cats="${esc((p.categories || []).join(" "))}">
        <div class="card-media">${media}${badge}</div>
        <div class="card-body">
          <p class="card-cats">${esc((p.categories || []).map((c) => CAT_LABEL[c]).join(" · "))}</p>
          <h3 class="card-title"><a href="${esc(primary)}"${cs ? "" : linkAttrs(primary)}>${esc(p.title)}</a></h3>
          <p class="card-summary">${esc(p.summary)}</p>
          <ul class="tags" aria-label="Technologies">${tags}</ul>
          <div class="card-foot">
            <span class="card-more" aria-hidden="true">${moreLabel}</span>
            ${linksHtml ? `<div class="card-links">${linksHtml}</div>` : ""}
          </div>
        </div>
      </article>`;
  }

  function renderGrid(grid, list) {
    grid.innerHTML = list.length
      ? list.map(card).join("")
      : `<p class="empty">No projects in this category yet.</p>`;
    observeReveal(grid);
  }

  /* Filterable grid. mode = "featured" (homepage) or "all" (projects page). */
  function initProjectGrid() {
    const grid = document.querySelector("[data-project-grid]");
    if (!grid) return;
    const mode = grid.dataset.projectGrid;
    const pool = mode === "featured" ? ordered.filter((p) => p.featured) : ordered;
    const filterBar = document.querySelector("[data-filters]");
    const cats = ["all", "robotics", "software", "ai"];
    const syncUrl = mode === "all";

    let current = "all";
    if (syncUrl) {
      const q = new URLSearchParams(location.search).get("filter");
      if (cats.includes(q)) current = q;
    }

    const count = (c) => (c === "all" ? pool.length : pool.filter((p) => p.categories.includes(c)).length);

    if (filterBar) {
      filterBar.innerHTML = cats
        .map((c) => `<button type="button" class="filter" data-filter="${c}" aria-pressed="${c === current}">${c === "all" ? "All" : CAT_LABEL[c]}<span class="count">${count(c)}</span></button>`)
        .join("");
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        current = btn.dataset.filter;
        filterBar.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        apply();
        if (syncUrl) {
          const url = new URL(location.href);
          if (current === "all") url.searchParams.delete("filter");
          else url.searchParams.set("filter", current);
          history.replaceState(null, "", url);
        }
      });
    }

    function apply() {
      renderGrid(grid, current === "all" ? pool : pool.filter((p) => p.categories.includes(current)));
      const status = document.querySelector("[data-filter-status]");
      if (status) status.textContent = `Showing ${grid.querySelectorAll(".card").length} projects`;
    }
    apply();
  }

  /* ------------------------------------------------------------ Case study page */
  function initCaseStudy() {
    const root = document.querySelector("[data-case-study]");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id");
    const studies = ordered.filter(hasCaseStudy);
    const idx = studies.findIndex((p) => p.id === id);
    const p = studies[idx];

    if (!p) {
      root.innerHTML = `
        <div class="container page-head">
          <a class="back-link" href="projects.html">${svg("arrow-left")}All projects</a>
          <h1>Project not found</h1>
          <p class="section-lede">That project link may have changed. Browse the full list instead.</p>
          <p style="margin-top:24px"><a class="btn btn-primary" href="projects.html">View all projects</a></p>
        </div>`;
      document.title = "Project not found · Rasheduzzaman Imran";
      return;
    }

    document.title = `${p.title} · Rasheduzzaman Imran`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", p.summary);

    const sections = [];
    const add = (id, title, html) => html && sections.push({ id, title, html });

    add("overview", "Overview", p.overview && `<p>${esc(p.overview)}</p>`);
    add("problem", "The problem", p.problem && `<p>${esc(p.problem)}</p>`);
    add("role", "What I did", p.contributions && p.contributions.length &&
      `<ul class="cs-list">${p.contributions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`);
    add("system", "How it works", p.system && p.system.length &&
      `<div class="cs-features">${p.system.map((s) => `<div class="cs-feature"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("")}</div>`);
    add("model", "3D model", p.embed &&
      `<div class="media-frame"><iframe src="${esc(p.embed.src)}" title="${esc(p.embed.title)}" loading="lazy"></iframe></div>`);
    add("demo", "Demo", p.video &&
      `<div class="media-frame"><video src="${esc(p.video.src)}" controls preload="metadata" playsinline title="${esc(p.video.title)}"></video></div>`);
    add("results", "Results", p.results && p.results.length &&
      `<ul class="cs-list">${p.results.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`);
    add("gallery", "Gallery", p.gallery && p.gallery.length > 1 &&
      `<div class="gallery">${p.gallery.map((g, i) => `<button type="button" data-lightbox="${i}" aria-label="Enlarge: ${esc(g.alt)}"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" decoding="async" width="400" height="300"><span>${esc(g.caption)}</span></button>`).join("")}</div>`);

    const actions = (p.links || [])
      .map((l, i) => `<a class="btn ${i === 0 ? "btn-primary" : ""}" href="${esc(l.href)}"${linkAttrs(l.href)}>${svg(LINK_ICON[l.kind] || "external")}${esc(l.label)}</a>`)
      .join("");

    const prev = studies[(idx - 1 + studies.length) % studies.length];
    const next = studies[(idx + 1) % studies.length];

    root.innerHTML = `
      <header class="container cs-head">
        <a class="back-link" href="projects.html">${svg("arrow-left")}All projects</a>
        ${p.badge ? `<p class="cs-badge">${svg("award")}${esc(p.badge)}</p>` : ""}
        <p class="eyebrow">${esc(p.categories.map((c) => CAT_LABEL[c]).join(" · "))}</p>
        <h1>${esc(p.title)}</h1>
        <p class="cs-summary">${esc(p.summary)}</p>
        <dl class="cs-meta">
          <div><dt>My role</dt><dd>${esc(p.role)}</dd></div>
          <div><dt>Context</dt><dd>${esc(p.context)}</dd></div>
          <div><dt>Stack</dt><dd>${esc((p.stack || []).join(", "))}</dd></div>
        </dl>
        ${actions ? `<div class="cs-actions">${actions}</div>` : ""}
      </header>
      <div class="container">
        ${p.cover ? `<figure class="cs-cover"><img src="${esc(p.cover.src)}" alt="${esc(p.cover.alt)}" width="1600" height="900"></figure>` : ""}
        <div class="cs-layout">
          <nav aria-label="On this page"><ul class="cs-toc">${sections.map((s) => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join("")}</ul></nav>
          <div class="cs-body">
            ${sections.map((s) => `<section class="cs-section" id="${s.id}" aria-labelledby="${s.id}-h"><h2 id="${s.id}-h">${esc(s.title)}</h2>${s.html}</section>`).join("")}
          </div>
        </div>
        <nav class="cs-next" aria-label="More projects">
          <a href="${projectUrl(prev)}"><small>Previous</small><span>${esc(prev.title)}</span></a>
          <a class="next" href="${projectUrl(next)}"><small>Next</small><span>${esc(next.title)}</span></a>
        </nav>
      </div>`;

    /* Don't upscale low-resolution covers into a blurry full-width banner. */
    const cover = root.querySelector(".cs-cover img");
    if (cover) {
      const check = () => cover.naturalWidth && cover.naturalWidth < 900 && cover.parentElement.classList.add("is-small");
      cover.complete ? check() : cover.addEventListener("load", check, { once: true });
    }

    if (p.gallery && p.gallery.length > 1) initLightbox(root, p.gallery);
  }

  /* ------------------------------------------------------------ Lightbox */
  function initLightbox(root, items) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Image viewer");
    dlg.innerHTML = `
      <button type="button" class="icon-btn lightbox-close" aria-label="Close">${svg("x")}</button>
      <img alt=""><p></p>`;
    document.body.appendChild(dlg);
    const img = dlg.querySelector("img");
    const cap = dlg.querySelector("p");
    let i = 0;
    const show = (n) => {
      i = (n + items.length) % items.length;
      img.src = items[i].src;
      img.alt = items[i].alt;
      cap.textContent = `${items[i].caption}  (${i + 1}/${items.length})`;
    };
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lightbox]");
      if (!b) return;
      show(Number(b.dataset.lightbox));
      if (typeof dlg.showModal === "function") dlg.showModal();
      else window.open(items[i].src, "_blank", "noopener");
    });
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg || e.target.closest(".lightbox-close")) dlg.close();
    });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(i + 1);
      if (e.key === "ArrowLeft") show(i - 1);
    });
  }

  /* ------------------------------------------------------------ Nav */
  function initNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");

    const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && links) {
      const setOpen = (open) => {
        links.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        toggle.innerHTML = svg(open ? "x" : "menu");
      };
      toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
      links.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
      document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
    }

    /* Highlight the section in view (homepage only). */
    const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    if (navAnchors.length && "IntersectionObserver" in window) {
      const map = new Map();
      navAnchors.forEach((a) => {
        const s = document.querySelector(a.getAttribute("href"));
        if (s) map.set(s, a);
      });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            navAnchors.forEach((a) => a.removeAttribute("aria-current"));
            map.get(en.target)?.setAttribute("aria-current", "true");
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      map.forEach((_, s) => io.observe(s));
    }

    /* Close résumé menus on outside click / Escape. */
    const menus = [...document.querySelectorAll("details.menu")];
    document.addEventListener("click", (e) => menus.forEach((m) => !m.contains(e.target) && m.removeAttribute("open")));
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      menus.forEach((m) => {
        if (m.open) { m.removeAttribute("open"); m.querySelector("summary").focus(); }
      });
    });
  }

  /* ------------------------------------------------------------ Reveal on scroll */
  /* Content must never stay hidden: if the observer never reports (old browser,
     headless renderer, print), everything is shown after a short grace period. */
  let revealIO = null;
  let revealAlive = false;
  const revealAll = () => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  function observeReveal(root = document) {
    const els = root.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) { revealAll(); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(
        (entries) => {
          revealAlive = true;
          entries.forEach((en) => {
            if (en.isIntersecting) { en.target.classList.add("is-visible"); revealIO.unobserve(en.target); }
          });
        },
        { rootMargin: "0px 0px -40px 0px" }
      );
      setTimeout(() => { if (!revealAlive) revealAll(); }, 1500);
      window.addEventListener("beforeprint", revealAll);
    }
    els.forEach((el) => revealIO.observe(el));
  }

  /* ------------------------------------------------------------ Copy email */
  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      const status = document.querySelector(btn.dataset.status || "");
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        let ok = false;
        try { await navigator.clipboard.writeText(text); ok = true; } catch { ok = false; }
        if (status) status.textContent = ok ? "Email copied to clipboard." : `Copy failed. Email: ${text}`;
        btn.innerHTML = `${svg(ok ? "check" : "copy")}<span>${ok ? "Copied" : "Copy"}</span>`;
        setTimeout(() => { btn.innerHTML = `${svg("copy")}<span>Copy</span>`; }, 2000);
      });
    });
  }

  /* ------------------------------------------------------------ 3D & motion
     Every effect checks these first: no motion for people who ask for less,
     and no pointer-driven tilt on touch screens. */
  const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

  /* Hero photo stack: fans in on load, tilts with the mouse, click to shuffle. */
  function initStack() {
    const stack = document.querySelector("[data-stack]");
    if (!stack) return;
    const wrap = stack.parentElement;
    const cards = [...stack.querySelectorAll(".stack-card")];
    let order = cards.map((_, i) => i); // order[depth] = card index

    const layout = () => {
      order.forEach((cardIndex, depth) => {
        const card = cards[cardIndex];
        card.style.setProperty("--d", depth);
        card.classList.toggle("is-front", depth === 0);
        if (depth === 0) card.setAttribute("aria-current", "true");
        else card.removeAttribute("aria-current");
      });
    };

    stack.addEventListener("click", (e) => {
      const card = e.target.closest(".stack-card");
      if (!card) return;
      const index = cards.indexOf(card);
      order = order[0] === index
        ? [...order.slice(1), index]                // front card: send it to the back
        : [index, ...order.filter((i) => i !== index)]; // any other: bring it forward
      layout();
    });

    layout();

    if (motionOK) {
      order.forEach((cardIndex, depth) => cards[cardIndex].style.setProperty("--i", cards.length - 1 - depth));
      stack.classList.add("is-intro");
      requestAnimationFrame(() => requestAnimationFrame(() => {
        stack.classList.remove("is-intro");
        stack.classList.add("is-playing");
        setTimeout(() => stack.classList.remove("is-playing"), 1400);
      }));
    }

    if (motionOK && finePointer) {
      let frame = null;
      wrap.addEventListener("pointermove", (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = null;
          const r = wrap.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          stack.style.setProperty("--tilt-y", `${(x * 14).toFixed(2)}deg`);
          stack.style.setProperty("--tilt-x", `${(-y * 10).toFixed(2)}deg`);
        });
      });
      wrap.addEventListener("pointerleave", () => {
        stack.style.setProperty("--tilt-y", "0deg");
        stack.style.setProperty("--tilt-x", "0deg");
      });
    }
  }

  /* Title flips through the three roles once, then settles on the combined title. */
  function initRoleFlip() {
    const el = document.querySelector("[data-role-flip]");
    if (!el || !motionOK) return;
    const word = el.querySelector(".role-word");
    const words = el.dataset.roleFlip.split("|");
    const show = async (text, isKey) => {
      word.classList.add("is-out");
      await sleep(230);
      word.textContent = text;
      word.classList.toggle("is-key", isKey);
      word.classList.remove("is-out");
      word.classList.add("is-in-start");
      void word.offsetWidth; // commit the start position before animating in
      word.classList.remove("is-in-start");
      await sleep(380);
    };
    (async () => {
      await sleep(900);
      for (let i = 0; i < words.length; i++) {
        const last = i === words.length - 1;
        await show(words[i], !last);
        if (!last) await sleep(1000);
      }
    })();
  }

  /* Line-follower robot drives along the hero track as the page scrolls. */
  function initTrack() {
    const svg = document.querySelector(".track");
    if (!svg) return;
    const line = svg.querySelector(".track-line");
    const driven = svg.querySelector(".track-driven");
    const bot = svg.querySelector(".track-bot");
    const hero = svg.closest(".hero");
    if (!line.getTotalLength) { hero.classList.add("no-track"); return; }
    const len = line.getTotalLength();
    driven.style.strokeDasharray = `${len} ${len}`;

    const place = (p) => {
      const at = Math.min(len, Math.max(0.5, p * len));
      const pt = line.getPointAtLength(at);
      const ahead = line.getPointAtLength(Math.min(len, at + 1));
      const behind = line.getPointAtLength(Math.max(0, at - 1));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
      bot.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      driven.style.strokeDashoffset = String(len - at);
    };

    if (!motionOK) { place(0.4); return; }

    // Starts off-screen, drives in to its resting point, then follows the scroll.
    const targetFromScroll = () => 0.18 + 0.82 * Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.85)));
    let current = 0;
    let target = targetFromScroll();
    let frame = null;
    const tick = () => {
      current += (target - current) * 0.08;
      if (Math.abs(target - current) < 0.0005) current = target;
      place(current);
      frame = current === target ? null : requestAnimationFrame(tick);
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick); };
    window.addEventListener("scroll", () => { target = targetFromScroll(); kick(); }, { passive: true });
    setTimeout(kick, 600);
    place(0);
  }

  /* Project cards lean a few degrees toward the cursor. */
  function initCardTilt() {
    if (!motionOK || !finePointer) return;
    let active = null;
    let frame = null;
    const reset = (card) => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    };
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest ? e.target.closest(".card") : null;
      if (active && active !== card) reset(active);
      active = card;
      if (!card || frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add("is-tilting");
        card.style.setProperty("--ry", `${(x * 6).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      });
    }, { passive: true });
    document.addEventListener("pointerleave", () => active && reset(active));
  }

  /* ------------------------------------------------------------ Boot */
  document.addEventListener("DOMContentLoaded", () => {
    initProjectGrid();
    initCaseStudy();
    hydrateIcons();
    initNav();
    initCopy();
    initStack();
    initRoleFlip();
    initTrack();
    initCardTilt();
    document.querySelectorAll(".section-head, .page-head h1").forEach((el) => el.classList.add("reveal", "reveal-3d"));
    observeReveal();
    document.querySelectorAll("[data-project-count]").forEach((el) => { el.textContent = DATA.length; });
    document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  });
})();
