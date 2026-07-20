/* ============================================================================
   MORONES LAB — MOTOR DEL SITIO
   No necesitas editar este archivo. Toma el contenido de data.js y lo dibuja,
   más las interacciones (filtros, contadores, partículas, reveal, temas).
   ========================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* --- Textos de interfaz ------------------------------------------------ */
  const UI = {
    en: {
      "skip": "Skip to content",
      "nav.research": "Research", "nav.publications": "Publications", "nav.outreach": "Outreach", "nav.team": "Team",
      "nav.news": "News", "nav.join": "Join", "nav.contact": "Contact", "nav.joinCta": "Join the lab",
      "nav.production": "Output", "nav.career": "Career", "nav.patents": "Patents", "nav.funding": "Funding", "nav.awards": "Awards", "nav.editorial": "Editorial", "nav.stays": "Stays",
      "cta.join": "Join the lab", "cta.research": "Read our science",
      "about.kicker": "01 · The lab",
      "research.kicker": "02 · Research", "research.title": "What we work on",
      "featured.kicker": "Flagship work", "featured.title": "Flagship research", "featured.sub": "The lab's most-cited original research articles.",
      "pub.kicker": "03 · Output", "pub.title": "Publications",
      "outreach.kicker": "04 · Outreach", "outreach.title": "Science communication",
      "patents.kicker": "Intellectual property", "patents.title": "Patents",
      "awards.kicker": "Recognition", "awards.title": "Awards & honors",
      "funding.kicker": "Funding", "funding.title": "Grants & funded projects",
      "editorial.kicker": "Service", "editorial.title": "Editorial & service roles",
      "stays.kicker": "Global", "stays.title": "International research stays",
      "news.kicker": "05 · Updates", "news.title": "News",
      "team.kicker": "06 · People", "team.title": "The team",
      "join.kicker": "07 · Join", "join.title": "Join the lab",
      "affil.kicker": "Affiliations & collaborators",
      "contact.kicker": "08 · Contact", "contact.title": "Get in touch",
      "groups": { postdoc: "Postdoctoral researchers", phd: "PhD students", msc: "MSc students", undergrad: "Undergraduate researchers", alumni: "Alumni" },
      "all": "All", "abstract": "Abstract", "whyMatters": "Why it matters", "featuredBadge": "Featured",
      "results": (n) => `${n} paper${n === 1 ? "" : "s"}`,
      "instLabel": "Institution", "addrLabel": "Address", "emailLabel": "Email", "phoneLabel": "Phone", "mapLabel": "View on map",
      "writeUs": "Write to us", "updated": "Updated", "inNews": "In the news",
    },
    es: {
      "skip": "Saltar al contenido",
      "nav.research": "Investigación", "nav.publications": "Publicaciones", "nav.outreach": "Divulgación", "nav.team": "Equipo",
      "nav.news": "Noticias", "nav.join": "Únete", "nav.contact": "Contacto", "nav.joinCta": "Únete al lab",
      "nav.production": "Producción", "nav.career": "Trayectoria", "nav.patents": "Patentes", "nav.funding": "Financiamiento", "nav.awards": "Premios", "nav.editorial": "Editorial", "nav.stays": "Estancias",
      "cta.join": "Únete al laboratorio", "cta.research": "Conoce nuestra ciencia",
      "about.kicker": "01 · El laboratorio",
      "research.kicker": "02 · Investigación", "research.title": "En qué trabajamos",
      "featured.kicker": "Trabajo insignia", "featured.title": "Trabajos insignia", "featured.sub": "Los artículos de investigación original más citados del laboratorio.",
      "pub.kicker": "03 · Producción", "pub.title": "Publicaciones",
      "outreach.kicker": "04 · Divulgación", "outreach.title": "Divulgación científica",
      "patents.kicker": "Propiedad intelectual", "patents.title": "Patentes",
      "awards.kicker": "Reconocimientos", "awards.title": "Premios y distinciones",
      "funding.kicker": "Financiamiento", "funding.title": "Proyectos financiados",
      "editorial.kicker": "Servicio", "editorial.title": "Roles editoriales y de servicio",
      "stays.kicker": "Global", "stays.title": "Estancias de investigación",
      "news.kicker": "05 · Novedades", "news.title": "Noticias",
      "team.kicker": "06 · Personas", "team.title": "El equipo",
      "join.kicker": "07 · Únete", "join.title": "Únete al laboratorio",
      "affil.kicker": "Afiliaciones y colaboradores",
      "contact.kicker": "08 · Contacto", "contact.title": "Contáctanos",
      "groups": { postdoc: "Investigadores posdoctorales", phd: "Estudiantes de doctorado", msc: "Estudiantes de maestría", undergrad: "Estudiantes de licenciatura", alumni: "Egresados" },
      "all": "Todas", "abstract": "Resumen", "whyMatters": "Por qué importa", "featuredBadge": "Destacado",
      "results": (n) => `${n} artículo${n === 1 ? "" : "s"}`,
      "instLabel": "Institución", "addrLabel": "Dirección", "emailLabel": "Correo", "phoneLabel": "Teléfono", "mapLabel": "Ver en el mapa",
      "writeUs": "Escríbenos", "updated": "Actualizado", "inNews": "En las noticias",
    },
  };

  const GROUP_ORDER = ["postdoc", "phd", "msc", "undergrad", "alumni"];
  let lang = localStorage.getItem("mlab-lang") || SITE.defaultLang || "en";
  let activeFilter = "__all__";
  const PUB_LIMIT = 9;
  let countersDone = false;

  /* --- Utilidades -------------------------------------------------------- */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const t = (v) => (v && typeof v === "object" ? (v[lang] ?? v.en ?? "") : (v ?? ""));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const initials = (name) => name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const boldLab = (authors) => esc(authors).replace(/Morones(?:-Ramírez)?,\s*J\.\s*R\./g, (m) => `<strong>${m}</strong>`);

  function avatar(name, photo, cls) {
    if (photo) { const img = el("img", cls); img.src = "assets/img/" + photo; img.alt = name; img.loading = "lazy"; img.decoding = "async"; return img; }
    const d = el("div", cls + " avatar-fallback", esc(initials(name))); d.setAttribute("aria-hidden", "true"); return d;
  }

  const ICON = {
    email: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 3 1 9l11 6 9-4.9V17h2V9z"/><path d="M6 12.5V17c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8.5 8.2v.01M8.5 11v5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5a3 3 0 0 0-.9-2.6c3-.3 6-1.5 6-6.6a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12 12 0 0 0-6.4 0C6.6 1 5.5 1.3 5.5 1.3a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 4 8.4c0 5 3 6.3 6 6.6a3 3 0 0 0-.9 2.4V21"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 4l16 16M20 4L4 20"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="13" height="13"><path d="M7 17 17 7M9 7h8v8"/></svg>',
  };
  function profileLinks(links, cls) {
    const wrap = el("ul", cls || "profile-links"); let any = false;
    ["email", "scholar", "orcid", "linkedin", "github", "twitter"].forEach((k) => {
      const url = links && links[k]; if (!url) return; any = true;
      const href = k === "email" ? (url.startsWith("mailto:") ? url : "mailto:" + url) : url;
      const li = el("li"); const a = el("a", null, ICON[k]); a.href = href; a.setAttribute("aria-label", k);
      if (k !== "email") { a.target = "_blank"; a.rel = "noopener"; }
      li.appendChild(a); wrap.appendChild(li);
    });
    return any ? wrap : null;
  }
  const pubHref = (p) => (p.doi ? "https://doi.org/" + p.doi : p.url || "");

  /* ====================================================================== */
  function render() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((n) => { const k = n.getAttribute("data-i18n"); if (UI[lang][k]) n.textContent = UI[lang][k]; });
    $("#langLabel").textContent = lang === "en" ? "ES" : "EN";

    $("#heroEyebrow").textContent = SITE.hero.eyebrow;
    $("#heroTitle").textContent = t(SITE.hero.headline);
    $("#heroSub").textContent = t(SITE.hero.sub);
    const pill = $("#recruitingPill");
    if (SITE.hero.recruiting) { pill.innerHTML = '<span class="dot"></span>' + esc(t(SITE.hero.recruiting)); pill.hidden = false; }
    else pill.hidden = true;

    // Hero photo (duotono) si hay imagen
    const hp = $("#heroPhoto");
    if (SITE.hero.image) { hp.style.backgroundImage = `url("assets/img/${SITE.hero.image}")`; hp.classList.add("has-photo"); }

    renderStats();
    $("#aboutBody").textContent = t(SITE.about.body);
    renderPI();
    renderResearch();
    renderFeatured();
    renderPublications();
    renderColumn();
    renderOutreach();
    renderPatents();
    renderTimeline("fundingList", "funding");
    renderTimeline("awardsList", "awards");
    renderTimeline("editorialList", "editorial");
    renderTimeline("staysList", "stays");
    renderNews();
    renderTeam();
    renderJoin();
    renderAffiliations();
    renderContact();

    $("#footerInst").textContent = t(SITE.contact.institution);
    $("#footerYear").textContent = "2026";
    const fu = $("#footerUpdated");
    fu.textContent = SITE.contact.lastUpdated ? " · " + UI[lang].updated + " " + SITE.contact.lastUpdated : "";
    renderFooterSocial();

    revealInit();
  }

  function renderStats() {
    const row = $("#statRow"); row.innerHTML = "";
    (SITE.stats || []).forEach((s) => {
      const item = el("div", "stat reveal");
      const num = el("span", "stat-value"); num.dataset.target = s.value; num.dataset.suffix = s.suffix || "";
      num.textContent = countersDone ? s.value + (s.suffix || "") : "0" + (s.suffix || "");
      item.appendChild(num);
      item.appendChild(el("span", "stat-label mono", esc(t(s.label))));
      row.appendChild(item);
    });
  }

  function renderPI() {
    const pi = SITE.pi, card = $("#piCard"); card.innerHTML = "";
    card.appendChild(avatar(pi.name, pi.photo, "pi-photo"));
    const body = el("figcaption", "pi-caption");
    body.appendChild(el("h3", "pi-name", esc(pi.name)));
    body.appendChild(el("p", "pi-role mono", esc(t(pi.role))));
    body.appendChild(el("p", "pi-bio", esc(t(pi.bio))));
    const piFoot = el("div", "pi-foot");
    const links = profileLinks(pi.links, "profile-links pi-links"); if (links) piFoot.appendChild(links);
    if (pi.cv) { const cvBtn = el("a", "pi-cv mono", (lang === "es" ? "Descargar CV" : "Download CV")); cvBtn.href = pi.cv; cvBtn.target = "_blank"; cvBtn.rel = "noopener"; piFoot.appendChild(cvBtn); }
    body.appendChild(piFoot);
    card.appendChild(body);
  }

  function renderResearch() {
    const host = $("#researchBento"); host.innerHTML = "";
    (SITE.research || []).forEach((r, i) => {
      const cell = el("article", "bento-cell reveal" + (r.featured ? " bento-lg" : ""));
      if (r.image) { const im = el("div", "bento-img"); im.style.backgroundImage = `url("assets/img/${r.image}")`; cell.appendChild(im); }
      cell.appendChild(el("span", "bento-num mono", String(i + 1).padStart(2, "0")));
      cell.appendChild(el("h3", "bento-title", esc(t(r.title))));
      cell.appendChild(el("p", "bento-summary", esc(t(r.summary))));
      if (r.tags && r.tags.length) {
        const tags = el("ul", "tag-row");
        r.tags.forEach((tag) => tags.appendChild(el("li", "tag mono", esc(tag))));
        cell.appendChild(tags);
      }
      host.appendChild(cell);
    });
  }

  function renderFeatured() {
    const host = $("#featuredCard"); host.innerHTML = "";
    const pubs = (SITE.publications || []).filter((p) => p.citations).sort((a, b) => b.citations - a.citations);
    if (!pubs.length) { $("#featured").hidden = true; return; }
    const grid = el("div", "insignia-grid");
    pubs.forEach((p) => {
      const href = pubHref(p);
      const thumb = (typeof PUB_IMAGES !== "undefined" && p.doi && PUB_IMAGES[p.doi.toLowerCase()]) || p.image || null;
      const card = el("article", "insignia-card reveal");
      const media = el(href ? "a" : "div", "insignia-media");
      if (href) { media.href = href; media.target = "_blank"; media.rel = "noopener"; }
      if (thumb) {
        const img = el("img"); img.src = thumb.indexOf("/") >= 0 ? thumb : ("assets/img/pubthumbs/" + thumb);
        img.alt = p.title; img.loading = "lazy"; img.decoding = "async";
        img.addEventListener("error", () => { img.remove(); media.classList.add("no-img"); addPubPlaceholder(media, p); });
        media.appendChild(img);
      } else { media.classList.add("no-img"); addPubPlaceholder(media, p); }
      const cites = el("div", "insignia-cites");
      cites.appendChild(el("b", null, p.citations.toLocaleString(lang === "es" ? "es-MX" : "en-US")));
      cites.appendChild(el("span", "mono", lang === "es" ? "citas" : "citations"));
      media.appendChild(cites);
      card.appendChild(media);
      const body = el("div", "insignia-body");
      const h = el("h3", "insignia-title");
      const ha = el(href ? "a" : "span", null, esc(p.title));
      if (href) { ha.href = href; ha.target = "_blank"; ha.rel = "noopener"; }
      h.appendChild(ha); body.appendChild(h);
      body.appendChild(el("p", "insignia-authors", boldLab(p.authors)));
      const meta = el("div", "insignia-meta");
      meta.appendChild(el("span", "insignia-venue mono", esc(p.venue + " · " + p.year)));
      if (href) { const a = el("a", "pub-link mono", "DOI " + ICON.ext); a.href = href; a.target = "_blank"; a.rel = "noopener"; meta.appendChild(a); }
      body.appendChild(meta);
      card.appendChild(body);
      grid.appendChild(card);
    });
    host.appendChild(grid);
  }

  function renderPublications() {
    // Filtros
    const counts = {};
    (SITE.publications || []).forEach((p) => (p.tags || []).forEach((tg) => (counts[tg] = (counts[tg] || 0) + 1)));
    const topTags = Object.keys(counts).filter((k) => counts[k] >= 2).sort((a, b) => counts[b] - counts[a]).slice(0, 8);
    const filters = $("#pubFilters"); filters.innerHTML = "";
    const mkChip = (val, label) => {
      const b = el("button", "chip mono" + (activeFilter === val ? " is-active" : ""), esc(label));
      b.dataset.filter = val; b.setAttribute("aria-pressed", activeFilter === val ? "true" : "false");
      return b;
    };
    filters.appendChild(mkChip("__all__", UI[lang].all));
    topTags.forEach((tg) => filters.appendChild(mkChip(tg, tg)));

    // Cuadrícula de tarjetas, reciente → antiguo. Las primeras PUB_LIMIT se ven;
    // el resto queda oculto tras "Ver todos los artículos".
    const host = $("#pubList"); host.innerHTML = ""; host.classList.add("pub-grid");
    const pubs = (SITE.publications || []).slice().sort((a, b) => (b.year || 0) - (a.year || 0));
    pubs.forEach((p, i) => {
      const href = pubHref(p);
      const thumb = (typeof PUB_IMAGES !== "undefined" && p.doi && PUB_IMAGES[p.doi.toLowerCase()]) || p.image || null;
      const card = el("article", "pub-card reveal" + (i >= PUB_LIMIT ? " pub-extra" : ""));
      card.dataset.tags = (p.tags || []).join("|");

      const media = el(href ? "a" : "div", "pub-card-media");
      if (href) { media.href = href; media.target = "_blank"; media.rel = "noopener"; }
      if (thumb) {
        const img = el("img"); img.src = thumb.indexOf("/") >= 0 ? thumb : ("assets/img/pubthumbs/" + thumb);
        img.alt = p.title; img.loading = "lazy"; img.decoding = "async";
        img.addEventListener("error", () => { img.remove(); media.classList.add("no-img"); addPubPlaceholder(media, p); });
        media.appendChild(img);
      } else { media.classList.add("no-img"); addPubPlaceholder(media, p); }
      media.appendChild(el("span", "pub-card-year mono", esc(p.year)));
      if (p.featured) media.appendChild(el("span", "pub-card-star", "★"));
      card.appendChild(media);

      const body = el("div", "pub-card-body");
      body.appendChild(el("span", "pub-card-venue mono", esc(p.venue)));
      const h = el("h4", "pub-card-title");
      const ha = el(href ? "a" : "span", null, esc(p.title));
      if (href) { ha.href = href; ha.target = "_blank"; ha.rel = "noopener"; }
      h.appendChild(ha); body.appendChild(h);
      body.appendChild(el("p", "pub-card-authors", boldLab(p.authors)));

      const links = el("div", "pub-card-links");
      if (href) { const a = el("a", "pub-link mono", (p.doi ? "DOI" : "Link") + " " + ICON.ext); a.href = href; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
      if (p.pdf) { const a = el("a", "pub-link mono", "PDF " + ICON.ext); a.href = p.pdf; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
      const relNews = (SITE.news || []).filter((n) => n.paperDoi && p.doi && n.paperDoi === p.doi);
      if (relNews.length || (p.press || []).length) links.appendChild(el("span", "pub-card-news mono", lang === "es" ? "En noticias" : "In news"));
      body.appendChild(links);
      card.appendChild(body);
      host.appendChild(card);
    });

    // Botón "Ver todos / Ver menos"
    let btn = $("#pubMore");
    if (pubs.length > PUB_LIMIT) {
      if (!btn) { btn = el("button", "pub-more-btn mono"); btn.id = "pubMore"; btn.type = "button"; host.parentNode.appendChild(btn); }
      pubMoreLabel(btn, pubs.length);
      btn.onclick = () => {
        const expanded = document.body.classList.toggle("pubs-all");
        pubMoreLabel(btn, pubs.length);
        applyFilter();
        const target = expanded ? $("#pubList .pub-extra") : $("#publications");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    } else if (btn) { btn.hidden = true; }
    applyFilter();
  }

  function pubMoreLabel(btn, total) {
    btn.textContent = document.body.classList.contains("pubs-all")
      ? (lang === "es" ? "Ver menos" : "Show less")
      : (lang === "es" ? "Ver todos los artículos (" : "See all articles (") + total + ")";
  }

  function addPubPlaceholder(media, p) {
    const ph = el("div", "pub-card-ph");
    let s = 0; const v = p.venue || ""; for (let k = 0; k < v.length; k++) s = (s + v.charCodeAt(k)) % 70;
    ph.style.setProperty("--ph-shift", (s - 35) + "deg");
    ph.appendChild(el("span", "pub-card-ph-venue mono", esc(v.split(",")[0])));
    media.appendChild(ph);
  }

  function applyFilter() {
    const all = activeFilter === "__all__";
    const expanded = document.body.classList.contains("pubs-all") || !all;
    let shown = 0;
    $$("#pubList .pub-card").forEach((c) => {
      const tags = (c.dataset.tags || "").split("|");
      const matchTag = all || tags.indexOf(activeFilter) !== -1;
      const hiddenExtra = c.classList.contains("pub-extra") && !expanded;
      c.style.display = (matchTag && !hiddenExtra) ? "" : "none";
      if (matchTag) shown++;
    });
    $("#pubCount").textContent = UI[lang].results(shown);
    const btn = $("#pubMore"); if (btn) btn.hidden = !all;
  }

  function renderColumn() {
    const host = $("#columnBanner"); if (!host) return;
    const c = SITE.column;
    if (!c) { host.hidden = true; return; }
    host.innerHTML = "";
    const card = el("div", "column-card reveal");
    const head = el("div", "column-head");
    const left = el("div", "column-head-txt");
    left.appendChild(el("span", "column-kicker mono", esc((t(c.cadence) || "") + " · " + c.outlet)));
    left.appendChild(el("h3", "column-name", esc(c.name)));
    if (c.description) left.appendChild(el("p", "column-desc", esc(t(c.description))));
    head.appendChild(left);
    if (c.url) {
      const cta = el("a", "column-cta mono", (lang === "es" ? "Leer la columna" : "Read the column") + " " + ICON.ext);
      cta.href = c.url; cta.target = "_blank"; cta.rel = "noopener";
      head.appendChild(cta);
    }
    card.appendChild(head);
    const entries = c.entries || [];
    if (entries.length) {
      card.appendChild(el("span", "column-recent-label mono", lang === "es" ? "Entregas recientes" : "Recent columns"));
      const list = el("ul", "column-entries");
      entries.slice(0, 6).forEach((e) => {
        const li = el("li", "column-entry");
        const a = el("a", "column-entry-link");
        a.href = e.url; a.target = "_blank"; a.rel = "noopener";
        const d = e.date ? new Date(e.date + "T00:00:00") : null;
        const ds = d && !isNaN(d) ? d.toLocaleDateString(lang === "es" ? "es-MX" : "en-US", { year: "numeric", month: "short", day: "numeric" }) : (e.date || "");
        if (ds) a.appendChild(el("time", "column-entry-date mono", esc(ds)));
        a.appendChild(el("span", "column-entry-title", esc(e.title)));
        li.appendChild(a); list.appendChild(li);
      });
      card.appendChild(list);
    }
    host.appendChild(card);
  }

  function renderOutreach() {
    const host = $("#outreachList"); if (!host) return;
    host.innerHTML = "";
    const items = (SITE.outreach || []).slice().sort((a, b) => (b.year || 0) - (a.year || 0));
    if (!items.length) { const s = $("#outreach"); if (s) s.hidden = true; return; }
    const years = [...new Set(items.map((p) => p.year))];
    years.forEach((yr) => {
      const group = el("div", "pub-year-group reveal");
      group.appendChild(el("span", "pub-year mono", esc(yr)));
      const ul = el("ul", "pub-items");
      items.filter((p) => p.year === yr).forEach((p) => {
        const li = el("li", "pub-item");
        li.appendChild(el("p", "pub-authors", boldLab(p.authors)));
        li.appendChild(el("h4", "pub-title", esc(p.title)));
        li.appendChild(el("p", "pub-venue", esc(p.venue)));
        const oHref = p.doi ? ("https://doi.org/" + p.doi) : (p.url || "");
        if (oHref) {
          const links = el("div", "pub-links");
          const a = el("a", "pub-link mono", (p.doi ? "DOI " : "Link ") + ICON.ext); a.href = oHref; a.target = "_blank"; a.rel = "noopener";
          links.appendChild(a); li.appendChild(links);
        }
        ul.appendChild(li);
      });
      group.appendChild(ul);
      host.appendChild(group);
    });
  }

  function renderPatents() {
    const host = $("#patentsList"); if (!host) return;
    host.innerHTML = "";
    const items = (SITE.patents || []).slice().sort((a, b) => (b.year || 0) - (a.year || 0));
    if (!items.length) { const s = $("#patents"); if (s) s.hidden = true; return; }
    const years = [...new Set(items.map((p) => p.year))];
    years.forEach((yr) => {
      const group = el("div", "pub-year-group reveal");
      group.appendChild(el("span", "pub-year mono", esc(yr)));
      const ul = el("ul", "pub-items");
      items.filter((p) => p.year === yr).forEach((p) => {
        const li = el("li", "pub-item");
        li.appendChild(el("span", "pub-featured mono", esc(t(p.status))));
        li.appendChild(el("h4", "pub-title", esc(p.title)));
        const meta = el("p", "pub-venue patent-num", esc(p.number) + (p.inventors ? " · " + esc(p.inventors) : ""));
        li.appendChild(meta);
        const plinks = el("div", "pub-links");
        if (p.url) { const a = el("a", "pub-link mono", (lang === "es" ? "Ver patente" : "View patent") + " " + ICON.ext); a.href = p.url; a.target = "_blank"; a.rel = "noopener"; plinks.appendChild(a); }
        if (p.doc) { const a = el("a", "pub-link mono", (lang === "es" ? "Documento oficial" : "Official document") + " " + ICON.ext); a.href = p.doc; a.target = "_blank"; a.rel = "noopener"; plinks.appendChild(a); }
        if (plinks.children.length) li.appendChild(plinks);
        ul.appendChild(li);
      });
      group.appendChild(ul); host.appendChild(group);
    });
  }

  // Render genérico para secciones tipo línea de tiempo (premios, financiamiento, roles, estancias)
  function renderTimeline(hostId, key) {
    const host = $("#" + hostId); if (!host) return;
    host.innerHTML = "";
    const items = (SITE[key] || []).slice();
    if (!items.length) { const s = host.closest("section"); if (s) s.hidden = true; return; }
    const yr = (it) => String(it.year || it.date || "").slice(0, 4);
    const years = [...new Set(items.map(yr))].sort((a, b) => b.localeCompare(a));
    years.forEach((y) => {
      const group = el("div", "pub-year-group reveal");
      group.appendChild(el("span", "pub-year mono", esc(y)));
      const ul = el("ul", "pub-items");
      items.filter((it) => yr(it) === y).forEach((it) => {
        const li = el("li", "pub-item");
        if (it.badge) li.appendChild(el("span", "pub-featured mono", esc(t(it.badge))));
        li.appendChild(el("h4", "pub-title", esc(t(it.title))));
        if (it.detail) li.appendChild(el("p", "pub-venue patent-num", esc(t(it.detail))));
        const links = el("div", "pub-links");
        if (it.url) { const a = el("a", "pub-link mono", (lang === "es" ? "Fuente" : "Source") + " " + ICON.ext); a.href = it.url; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); }
        (it.docs || []).forEach((d) => { const a = el("a", "pub-link mono", esc(d.label || (lang === "es" ? "Documento" : "Document")) + " " + ICON.ext); a.href = d.url; a.target = "_blank"; a.rel = "noopener"; links.appendChild(a); });
        if (links.children.length) li.appendChild(links);
        ul.appendChild(li);
      });
      group.appendChild(ul); host.appendChild(group);
    });
  }

  function renderNews() {
    const host = $("#newsList"); host.innerHTML = "";
    const items = (SITE.news || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (!items.length) { $("#news").hidden = true; return; }
    const LIMIT = 12;
    items.forEach((n, i) => {
      const li = el("li", "news-item reveal" + (i >= LIMIT ? " news-extra" : ""));
      const d = new Date(n.date + "T00:00:00");
      const fmt = isNaN(d) ? n.date : d.toLocaleDateString(lang === "es" ? "es-MX" : "en-US", { year: "numeric", month: "short", day: "numeric" });
      li.appendChild(el("time", "news-date mono", esc(fmt)));
      const body = el("div", "news-body" + (n.image ? " has-thumb" : ""));
      if (n.image) {
        const fig = el("a", "news-thumb");
        const href = n.url || (n.paperDoi ? "https://doi.org/" + n.paperDoi : "");
        if (href) { fig.href = href; fig.target = "_blank"; fig.rel = "noopener"; }
        const img = el("img"); img.src = n.image; img.alt = t(n.title); img.loading = "lazy"; img.decoding = "async";
        img.addEventListener("error", () => { fig.style.display = "none"; });
        fig.appendChild(img); body.appendChild(fig);
      }
      const txt = el("div", "news-txt");
      txt.appendChild(el("h3", "news-title", esc(t(n.title))));
      txt.appendChild(el("p", "news-text", esc(t(n.body))));
      const nlinks = el("div", "news-links");
      if (n.url) { const a = el("a", "news-source mono", (lang === "es" ? "Fuente" : "Source") + " " + ICON.ext); a.href = n.url; a.target = "_blank"; a.rel = "noopener"; nlinks.appendChild(a); }
      if (n.paperDoi) { const a = el("a", "news-source mono", (lang === "es" ? "Ver artículo" : "See paper") + " " + ICON.ext); a.href = "https://doi.org/" + n.paperDoi; a.target = "_blank"; a.rel = "noopener"; nlinks.appendChild(a); }
      (n.docs || []).forEach((d) => { const a = el("a", "news-source mono", esc(d.label || (lang === "es" ? "Documento" : "Document")) + " " + ICON.ext); a.href = d.url; a.target = "_blank"; a.rel = "noopener"; nlinks.appendChild(a); });
      if (nlinks.children.length) txt.appendChild(nlinks);
      body.appendChild(txt);
      li.appendChild(body); host.appendChild(li);
    });
    let btn = $("#newsMore");
    if (items.length > LIMIT) {
      if (!btn) { btn = el("button", "news-more-btn mono"); btn.id = "newsMore"; host.parentNode.appendChild(btn); }
      btn.textContent = (lang === "es" ? "Ver todas las noticias (" : "See all news (") + items.length + ")";
      btn.hidden = document.body.classList.contains("news-all");
      btn.onclick = () => { document.body.classList.add("news-all"); btn.hidden = true; };
    } else if (btn) { btn.hidden = true; }
  }

  function renderTeam() {
    const host = $("#teamGroups"); host.innerHTML = "";
    const members = SITE.team || [];
    GROUP_ORDER.forEach((g) => {
      const inGroup = members.filter((m) => m.group === g); if (!inGroup.length) return;
      const block = el("div", "team-group reveal");
      block.appendChild(el("h3", "team-group-title mono", esc(UI[lang].groups[g] || g)));
      const grid = el("ul", "team-grid");
      inGroup.forEach((m) => {
        const li = el("li", "member");
        li.appendChild(avatar(m.name, m.photo, "member-photo"));
        const info = el("div", "member-info");
        info.appendChild(el("h4", "member-name", esc(m.name)));
        info.appendChild(el("p", "member-role mono", esc(t(m.role))));
        if (m.focus) info.appendChild(el("p", "member-focus", esc(t(m.focus))));
        const links = profileLinks(m.links, "profile-links member-links"); if (links) info.appendChild(links);
        li.appendChild(info); grid.appendChild(li);
      });
      block.appendChild(grid); host.appendChild(block);
    });
  }

  function renderJoin() {
    const j = SITE.join || {};
    const st = $("#joinStatus");
    st.innerHTML = '<span class="dot"></span>' + esc(t(j.status)) + (j.statusDate ? ' · ' + esc(j.statusDate) : "");
    $("#joinIntro").textContent = t(j.intro);
    const host = $("#joinPathways"); host.innerHTML = "";
    (j.pathways || []).forEach((p) => {
      const card = el("div", "pathway reveal");
      card.appendChild(el("h3", "pathway-title", esc(t(p.audience))));
      card.appendChild(el("p", "pathway-text", esc(t(p.text))));
      host.appendChild(card);
    });
  }

  function renderAffiliations() {
    const host = $("#affilRow"); host.innerHTML = "";
    (SITE.affiliations || []).forEach((a) => {
      const li = el("li", "affil");
      if (a.url) { const link = el("a", null, esc(a.name)); link.href = a.url; link.target = "_blank"; link.rel = "noopener"; li.appendChild(link); }
      else li.textContent = a.name;
      host.appendChild(li);
    });
  }

  function renderContact() {
    const dl = $("#contactDetails"); dl.innerHTML = "";
    const row = (label, value) => { if (!value) return; dl.appendChild(el("dt", "mono", esc(label))); dl.appendChild(el("dd", null, value)); };
    row(UI[lang].instLabel, esc(t(SITE.contact.institution)));
    row(UI[lang].addrLabel, esc(t(SITE.contact.address)));
    if (SITE.contact.email) row(UI[lang].emailLabel, '<a href="mailto:' + esc(SITE.contact.email) + '">' + esc(SITE.contact.email) + "</a>");
    if (SITE.contact.phone) row(UI[lang].phoneLabel, '<a href="tel:' + esc(SITE.contact.phone.replace(/[^+\d]/g, "")) + '">' + esc(SITE.contact.phone) + "</a>");
    if (SITE.contact.mapUrl) { dl.appendChild(el("dd", "contact-map", '<a href="' + esc(SITE.contact.mapUrl) + '" target="_blank" rel="noopener">' + esc(UI[lang].mapLabel) + "</a>")); }

    const cta = $("#contactCta"); cta.innerHTML = "";
    const box = el("div", "join-box");
    box.appendChild(el("p", "join-box-lead", esc(t(SITE.join.intro))));
    const mail = SITE.contact.email || (SITE.pi.links && SITE.pi.links.email);
    if (mail) { const a = el("a", "btn btn-primary", esc(UI[lang].writeUs)); a.href = "mailto:" + esc(mail); box.appendChild(a); }
    cta.appendChild(box);
  }

  function renderFooterSocial() {
    const host = $("#footerSocial"); host.innerHTML = "";
    ["scholar", "orcid", "linkedin", "twitter", "github"].forEach((k) => {
      const url = SITE.social && SITE.social[k]; if (!url) return;
      const li = el("li"); const a = el("a", null, ICON[k] || k); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", k);
      li.appendChild(a); host.appendChild(li);
    });
  }

  /* --- Reveal + contadores ---------------------------------------------- */
  let revealObserver;
  function revealInit() {
    if (reduceMotion()) { $$(".reveal").forEach((n) => n.classList.add("is-visible")); runCounters(); return; }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObserver.unobserve(e.target); if (e.target.id === "statBand" || e.target.querySelector(".stat-value")) runCounters(); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((n) => revealObserver.observe(n));
  }
  function runCounters() {
    if (countersDone) return; countersDone = true;
    $$(".stat-value").forEach((node) => {
      const target = parseFloat(node.dataset.target) || 0, suffix = node.dataset.suffix || "";
      if (reduceMotion()) { node.textContent = node.dataset.target + suffix; return; }
      const dur = 1100, start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        node.textContent = Math.round(target * ease) + suffix;
        if (p < 1) requestAnimationFrame(step); else node.textContent = node.dataset.target + suffix;
      };
      requestAnimationFrame(step);
      // Respaldo: garantiza el valor final aunque rAF se pause (p. ej. pestaña en segundo plano).
      setTimeout(() => { node.textContent = node.dataset.target + suffix; }, dur + 300);
    });
  }

  /* --- Campo de partículas del hero ------------------------------------- */
  function particles() {
    const canvas = $("#heroParticles"); if (!canvas || reduceMotion()) return;
    const ctx = canvas.getContext("2d"); let w, h, pts = [], raf = null, visible = true;
    const brand = getComputedStyle(document.documentElement).getPropertyValue("--particle").trim() || "#3a8fd6";
    function resize() {
      const hero = $("#hero"); const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = hero.offsetWidth; h = hero.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr; canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.round((w * h) / 16000));
      pts = Array.from({ length: count }, (_, i) => ({
        x: ((i * 97) % w), y: ((i * 173) % h),
        vx: (((i * 41) % 100) / 100 - 0.5) * 0.28, vy: (((i * 71) % 100) / 100 - 0.5) * 0.28,
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < 15000) {
            ctx.globalAlpha = (1 - d2 / 15000) * 0.28;
            ctx.strokeStyle = brand; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 0.9;
      for (const p of pts) { ctx.fillStyle = brand; ctx.beginPath(); ctx.arc(p.x, p.y, 1.5, 0, 6.283); ctx.fill(); }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    resize(); frame();
    window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); if (visible) frame(); });
    new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !raf) frame(); else if (!visible && raf) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0 }).observe($("#hero"));
  }

  /* --- Barra de progreso de scroll -------------------------------------- */
  function scrollProgress() {
    const bar = $("#scrollProgress");
    const on = () => {
      const st = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? st / max : 0) + ")";
    };
    window.addEventListener("scroll", on, { passive: true }); on();
  }

  /* --- Micro-interacción magnética -------------------------------------- */
  function magnetic() {
    if (!window.matchMedia("(pointer:fine)").matches || reduceMotion()) return;
    $$(".nav-cta, #heroJoin").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.18 + "px," + (e.clientY - r.top - r.height / 2) * 0.28 + "px)";
      });
      btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
    });
  }

  /* --- Temas / idioma / nav --------------------------------------------- */
  function applyTheme(mode) { document.documentElement.setAttribute("data-theme", mode); localStorage.setItem("mlab-theme", mode); }
  function initTheme() { const s = localStorage.getItem("mlab-theme"); const d = window.matchMedia("(prefers-color-scheme: dark)").matches; applyTheme(s || (d ? "dark" : "light")); }

  function bind() {
    $("#themeToggle").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    $("#langToggle").addEventListener("click", () => { lang = lang === "en" ? "es" : "en"; localStorage.setItem("mlab-lang", lang); render(); });
    const navToggle = $("#navToggle"), navLinks = $("#navLinks");
    navToggle.addEventListener("click", () => { const o = document.body.classList.toggle("nav-open"); navToggle.setAttribute("aria-expanded", o ? "true" : "false"); });
    navLinks.addEventListener("click", (e) => { if (e.target.tagName === "A") { document.body.classList.remove("nav-open"); navToggle.setAttribute("aria-expanded", "false"); $$(".nav-group.open").forEach((g) => g.classList.remove("open")); } });
    // Menús desplegables del nav
    $$(".nav-group-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const group = btn.parentNode;
        const open = group.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        $$(".nav-group").forEach((g) => { if (g !== group) { g.classList.remove("open"); const b = g.querySelector(".nav-group-btn"); if (b) b.setAttribute("aria-expanded", "false"); } });
      });
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav-group")) $$(".nav-group.open").forEach((g) => { g.classList.remove("open"); const b = g.querySelector(".nav-group-btn"); if (b) b.setAttribute("aria-expanded", "false"); }); });
    $("#pubFilters").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      activeFilter = b.dataset.filter;
      $$("#pubFilters .chip").forEach((c) => { const on = c.dataset.filter === activeFilter; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", on ? "true" : "false"); });
      applyFilter();
    });
    const header = $("#siteHeader");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  /* --- Arranque ---------------------------------------------------------- */
  initTheme();
  const noFx = /[?&]nofx/.test(location.search); // bandera de depuración (desactiva animaciones continuas)
  document.addEventListener("DOMContentLoaded", () => {
    render(); bind(); scrollProgress(); magnetic();
    if (!noFx) particles();
  });
})();
