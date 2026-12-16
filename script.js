/* Renders the content in data.js and runs the small interactions: hero slideshow, stats count-up,
   projects carousel + pop-up, gallery drag + lightbox, menu, active nav link, WhatsApp button, reveal on scroll. */
(() => {
  "use strict";
  const C = window.CLUB || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const TBD = '<span class="tbd">To be added</span>';
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasIO = "IntersectionObserver" in window;

  const svg = (body, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
  const ICON = {
    leaf: svg('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14z"/><path d="M5.5 18.5 14 10"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"/>'),
    facebook: svg('<path d="M15 3.5h-2.2A3.8 3.8 0 0 0 9 7.3V10H6.5v3.6H9V21h3.7v-7.4h2.6l.6-3.6h-3.2V7.8c0-.6.4-1 1-1H15z"/>'),
    youtube: svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor"/>'),
    phone: svg('<path d="M5 3.5h3.5l1.8 4.6-2.4 1.5a11 11 0 0 0 6.5 6.5l1.5-2.4 4.6 1.8V19a2 2 0 0 1-2 2A17.5 17.5 0 0 1 3 5.5a2 2 0 0 1 2-2z"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    whatsapp: svg('<path d="M3.5 20.5l1.3-4.3a8.6 8.6 0 1 1 3.2 3.1z"/><path d="M9.2 8.3c-.4.9-.2 2.3 1 3.7 1.2 1.4 2.6 2.1 3.6 1.9l.9-1.2-1.6-1-.8.6c-.6-.3-1.3-1-1.6-1.6l.6-.8-1-1.6z" fill="currentColor" stroke-width="1.2"/>'),
    google: svg('<path d="M19.5 12h-7"/><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/>', 'stroke-width="2.6"'),
  };
  const LABEL = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", youtube: "YouTube" };

  // Dates are written YYYY-MM-DD in data.js and shown as DD/MM/YYYY.
  const fmtDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const yearsSince = (iso) => {
    if (!fmtDate(iso)) return 0;
    const [y, m, d] = iso.split("-").map(Number);
    let years = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) years--;
    return Math.max(0, years);
  };
  const initials = (name) => {
    const w = String(name || "").trim().split(/\s+/).filter(Boolean);
    return w.length ? (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase() : "";
  };
  // Images named *-1200.jpg have a *-640.jpg copy, and *-1600.jpg a *-900.jpg copy: offer both and let the browser pick.
  const VARIANTS = { 1200: [640, 1200], 1600: [900, 1600] };
  const srcset = (src) => {
    const m = /-(1200|1600)\.(jpe?g|webp)$/i.exec(src || "");
    return m ? VARIANTS[m[1]].map((w) => `${src.replace(/-\d+\.(\w+)$/, `-${w}.$1`)} ${w}w`).join(", ") : "";
  };
  const img = (src, alt, sizes = "", extra = 'loading="lazy"') => {
    const set = sizes && srcset(src);
    return `<img src="${esc(src)}"${set ? ` srcset="${esc(set)}" sizes="${sizes}"` : ""} alt="${esc(alt)}" decoding="async" ${extra}>`;
  };
  const CARD_SIZES = "(max-width: 600px) 270px, 340px";
  const HERO_SIZES = "(max-width: 900px) calc(100vw - 40px), 560px";

  // ---------- Data ----------
  // Every member's name shows with the prefix from data.js ("Rtr. Rishi Kotak"); initials still use the bare name.
  const PREFIX = String(C.namePrefix || "").trim();
  const rtr = (name) => (name && PREFIX && !String(name).startsWith(PREFIX) ? `${PREFIX} ${name}` : name);
  const people = (list) => (list || []).filter((p) => p && (p.name || p.role));
  const coreTeam = people(C.coreTeam);
  const board = people(C.board);
  const isPresident = (p) => /^president$/i.test(String(p.role || "").trim());
  const members = (C.members || []).map((m) => (typeof m === "string" ? m : m && m.name)).filter(Boolean).sort((a, b) => a.localeCompare(b));
  const projects = (C.projects || []).filter((p) => p && p.title).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const gallery = (C.gallery || []).filter((g) => g && g.src);
  const heroes = (C.heroImages || (C.heroImage ? [C.heroImage] : [])).map((h) => (typeof h === "string" ? { src: h } : h)).filter((h) => h && h.src);
  const avenues = (C.avenues || []).filter((a) => a && a.name);
  const presidents = [...new Set([...coreTeam, ...board].filter((p) => p.name && isPresident(p)).map((p) => p.name))];
  const memberCount = new Set([...coreTeam, ...board].map((p) => p.name).concat(members).filter(Boolean).map((n) => n.trim().toLowerCase())).size;
  const charterYears = yearsSince(C.chartered);

  // ---------- Plain fields and links ----------
  // Chartered as YYYY-MM-DD shows as "15/08/2021 · 5 years ago"
  const charteredText = !fmtDate(C.chartered) ? C.chartered
    : charterYears > 0 ? `${fmtDate(C.chartered)} · ${charterYears} year${charterYears === 1 ? "" : "s"} ago` : fmtDate(C.chartered);
  const fields = { ...C, chartered: charteredText, president: presidents.map(rtr).join(" & ") };
  $$("[data-club]").forEach((el) => { const v = fields[el.dataset.club]; if (v) el.textContent = v; else el.innerHTML = TBD; });
  if (presidents.length > 1) $$("[data-president-label]").forEach((el) => (el.textContent = "Presidents"));

  const links = {
    email: C.email && `mailto:${C.email}`,
    phone: C.phone && `tel:${String(C.phone).replace(/[^\d+]/g, "")}`,
    whatsapp: C.whatsapp && `https://wa.me/${String(C.whatsapp).replace(/\D/g, "")}`,
    contactForm: C.contactForm,
    map: C.mapUrl,
  };
  $$("[data-href]").forEach((el) => {
    const href = links[el.dataset.href];
    if (href) { el.href = href; return; }
    if (el.hasAttribute("data-optional")) { el.remove(); return; }
    el.removeAttribute("href");
    el.removeAttribute("target");
    el.classList.add("is-tbd");
    el.setAttribute("aria-disabled", "true");
    el.title = "Link to be added";
  });

  const counts = { members: memberCount, projects: projects.length };
  $$("[data-count]").forEach((el) => {
    const n = counts[el.dataset.count];
    if (n) el.textContent = n;
    else (el.closest("[data-hide-empty]") || el).remove();
  });
  $$("[data-year]").forEach((el) => (el.textContent = now.getFullYear()));

  // ---------- Hero slideshow ----------
  // The first photo loads straight away; each next one only loads just before it is shown.
  const heroFrame = $("[data-hero]");
  if (!heroes.length) {
    heroFrame.innerHTML = ICON.leaf;
  } else {
    heroFrame.innerHTML = heroes.map((h, i) => i === 0
      ? img(h.src, h.alt || "Members of the Rotaract Club of Thane Greenspans", HERO_SIZES, 'class="hero-slide is-on" fetchpriority="high"')
      : `<img class="hero-slide" data-src="${esc(h.src)}" data-srcset="${esc(srcset(h.src))}" sizes="${HERO_SIZES}" alt="${esc(h.alt || "")}" decoding="async" aria-hidden="true">`).join("");
  }
  if (heroes.length > 1) {
    const slides = $$(".hero-slide", heroFrame);
    const dots = $("[data-hero-dots]");
    dots.innerHTML = heroes.map((_, i) => `<button type="button" aria-label="Photo ${i + 1} of ${heroes.length}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("");
    dots.hidden = false;
    const dotBtns = $$("button", dots);
    let cur = 0, timer = null, inView = true, hovered = false;
    const prime = (k) => {
      const im = slides[k % slides.length];
      if (!im.dataset.src) return;
      if (im.dataset.srcset) im.srcset = im.dataset.srcset;
      im.src = im.dataset.src;
      delete im.dataset.src;
    };
    const show = (i) => {
      const next = (i + slides.length) % slides.length;
      prime(next);
      const target = slides[next];
      const apply = () => {
        cur = next;
        slides.forEach((im, k) => { im.classList.toggle("is-on", k === cur); if (k === cur) im.removeAttribute("aria-hidden"); else im.setAttribute("aria-hidden", "true"); });
        dotBtns.forEach((b, k) => { if (k === cur) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
        prime(cur + 1);
      };
      if (target.complete && target.naturalWidth) apply(); else target.addEventListener("load", apply, { once: true });
    };
    const tick = () => { if (inView && !hovered && !document.hidden) show(cur + 1); };
    const start = () => { if (!reduceMotion && !timer) timer = setInterval(tick, 3000); };
    dotBtns.forEach((b, k) => b.addEventListener("click", () => { clearInterval(timer); timer = null; show(k); start(); }));
    const photo = heroFrame.parentElement;
    photo.addEventListener("mouseenter", () => (hovered = true));
    photo.addEventListener("mouseleave", () => (hovered = false));
    if (hasIO) new IntersectionObserver(([e]) => (inView = e.isIntersecting)).observe(photo);
    const begin = () => { prime(1); start(); };
    if (document.readyState === "complete") begin(); else window.addEventListener("load", begin, { once: true });
  }

  // ---------- Stats band ----------
  const stats = (C.stats || [])
    .map((s) => ({ label: s && s.label, value: String((s && s.value) ?? "").replace("{years}", charterYears > 0 ? String(charterYears) : "") }))
    .filter((s) => s.label && s.value);
  if (stats.length) {
    $("[data-list=stats]").innerHTML = stats.map((s) => `
      <div class="stat reveal spin"><span class="stat-num" data-value="${esc(s.value)}">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`).join("");
  } else {
    $("[data-stats-band]").remove();
  }
  // Count up from 0 the first time a number scrolls into view ("1,000+" keeps its comma and plus sign).
  const countUp = (el) => {
    const m = /^(\D*)([\d,]+)(.*)$/.exec(el.dataset.value || "");
    if (!m) return;
    const target = Number(m[2].replace(/,/g, ""));
    const t0 = performance.now(), dur = 1300;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = p < 1 ? m[1] + Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN") + m[3] : el.dataset.value;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (hasIO && !reduceMotion) {
    const statIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countUp(e.target);
      statIO.unobserve(e.target);
    }), { threshold: 0.6 });
    $$(".stat-num").forEach((el) => statIO.observe(el));
  }

  // ---------- Avenues of service ----------
  if (avenues.length) {
    $("[data-list=avenues]").innerHTML = avenues.map((a, i) => `
      <details class="avenue" name="avenues"${i === 0 ? " open" : ""}>
        <summary><span class="av-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><span class="av-name">${esc(a.name)}</span><span class="av-icon" aria-hidden="true"></span></summary>
        <div class="av-body">
          ${a.blurb ? `<p>${esc(a.blurb)}</p>` : ""}
          ${a.lead ? `<p class="av-lead"><strong>Led by</strong> ${esc(a.lead)}</p>` : ""}
        </div>
      </details>`).join("");
  } else {
    $("[data-avenues-block]").remove();
  }

  // ---------- Projects: carousel + pop-up ----------
  const metaHtml = (p) => `${p.avenue ? `<span class="chip">${esc(p.avenue)}</span>` : ""}${p.date ? `<time datetime="${esc(p.date)}">${fmtDate(p.date)}</time>` : ""}`;
  const hasDetails = (p) => Boolean(p.blurb || p.link || p.date || p.avenue);
  const projTrack = $("[data-list=projects]");
  projTrack.innerHTML = projects.length
    ? projects.map((p, i) => `
        <article class="project-card" data-cursor="View">
          <div class="project-media">${p.image ? img(p.image, p.title, CARD_SIZES) : ICON.leaf}${p.date && p.date >= today ? '<span class="badge">Upcoming</span>' : ""}</div>
          <div class="project-body">
            ${p.avenue || p.date ? `<p class="project-meta">${metaHtml(p)}</p>` : ""}
            <h3>${esc(p.title)}</h3>
            ${p.blurb ? `<p class="project-blurb">${esc(p.blurb)}</p>` : ""}
            ${p.image || hasDetails(p) ? `<button type="button" class="more" data-p="${i}">${hasDetails(p) ? "More info" : "View photo"}<span class="sr-only">: ${esc(p.title)}</span> <span aria-hidden="true">→</span></button>` : ""}
          </div>
        </article>`).join("")
    : Array.from({ length: 3 }, () => `
        <article class="project-card placeholder">
          <div class="project-media">${ICON.leaf}</div>
          <div class="project-body">
            <p class="project-meta"><span class="chip">Avenue</span><span>DD/MM/YYYY</span></p>
            <h3>Project name</h3>
            <p><span class="tbd">To be added:</span> the project's name, date, avenue, a two-line write-up and a photo.</p>
          </div>
        </article>`).join("");

  const pm = $(".project-modal");
  if (projects.length && pm.showModal) {
    let pmIndex = 0;
    const showProject = (i) => {
      pmIndex = (i + projects.length) % projects.length;
      const p = projects[pmIndex];
      $(".pm-media", pm).innerHTML = p.image ? img(p.image, p.title, "(max-width: 720px) calc(100vw - 36px), 680px", "") : ICON.leaf;
      const meta = $(".pm-meta", pm);
      meta.innerHTML = metaHtml(p);
      meta.hidden = !meta.innerHTML;
      $("#pm-title").textContent = p.title;
      const blurb = $(".pm-blurb", pm);
      blurb.textContent = p.blurb || "";
      blurb.hidden = !p.blurb;
      const link = $(".pm-link", pm);
      if (p.link) { link.href = p.link; link.hidden = false; } else { link.removeAttribute("href"); link.hidden = true; }
      $(".pm-count", pm).textContent = `${pmIndex + 1} / ${projects.length}`;
    };
    projTrack.addEventListener("click", (e) => {
      const b = e.target.closest(".more[data-p]");
      if (!b) return;
      showProject(Number(b.dataset.p));
      pm.showModal();
    });
    $$(".pm-nav [data-step]", pm).forEach((b) => b.addEventListener("click", () => showProject(pmIndex + Number(b.dataset.step))));
    pm.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") showProject(pmIndex + 1);
      if (e.key === "ArrowLeft") showProject(pmIndex - 1);
    });
    pm.addEventListener("click", (e) => { if (e.target === pm || e.target.closest(".pm-close")) pm.close(); });
  }

  // ---------- Gallery ----------
  const track = $("[data-list=gallery]");
  track.innerHTML = gallery.length
    ? gallery.map((g, i) => `<button type="button" class="g-item" data-i="${i}" style="--i:${Math.min(i, 9)}" data-cursor="View" aria-label="Open photo${g.alt ? `: ${esc(g.alt)}` : ` ${i + 1}`}">
        <span class="g-frame">${img(g.src, g.alt || "")}</span><span class="g-cap">${g.caption ? esc(g.caption) : "&nbsp;"}</span></button>`).join("")
    : Array.from({ length: 6 }, (_, i) => `<div class="g-item ph"><span class="g-frame">${ICON.leaf}</span><span class="g-cap">Photo ${i + 1}</span></div>`).join("");

  // ---------- Team: core team as big photo cards (president first and largest), board as slim cards ----------
  const photoHtml = (p, src = p.photo) => (src ? img(src, rtr(p.name) || p.role) : p.name ? `<span aria-hidden="true">${esc(initials(p.name))}</span>` : ICON.leaf);
  const nameHtml = (p) => (p.name ? esc(rtr(p.name)) : '<span class="tbd">Name to be added</span>');
  const personCard = (p) => `
    <article class="person reveal">
      <div class="person-photo">${photoHtml(p)}</div>
      <div class="person-text"><h3>${nameHtml(p)}</h3><p>${esc(p.role)}</p></div>
    </article>`;
  const coreCard = (p, lead) => `
    <article class="core-card${lead ? " core-lead" : ""} reveal spin" data-cursor="Hi!">
      <div class="core-photo">${photoHtml(p, (lead && p.photoLarge) || p.photo)}</div>
      <div class="core-text">${lead
        ? `<span class="sticker">${esc(p.role)}${C.rotaryYear ? `, ${esc(C.rotaryYear)}` : ""}</span><h3>${nameHtml(p)}</h3>`
        : `<h3>${nameHtml(p)}</h3><p>${esc(p.role)}</p>`}</div>
    </article>`;
  const leads = coreTeam.filter(isPresident);
  const restCore = coreTeam.filter((p) => !isPresident(p));
  $("[data-list=coreTeam]").innerHTML = `<div class="core-grid${leads.length ? " has-lead" : ""}">${leads.map((p) => coreCard(p, true)).join("")}${restCore.map((p) => coreCard(p, false)).join("")}</div>`;
  $("[data-list=board]").innerHTML = board.map(personCard).join("");

  if (members.length) {
    $("[data-list=members]").innerHTML = members.map((n) => `<li><span class="avatar-sm" aria-hidden="true">${esc(initials(n))}</span>${esc(rtr(n))}</li>`).join("");
  } else {
    $("[data-members-block]").remove();
  }

  // ---------- Footer "Reach us": one icon button per way to reach the club ----------
  const socials = Object.entries(C.social || {}).filter(([key, url]) => url && ICON[key]);
  const reach = [
    links.phone && { href: links.phone, label: `Call ${C.phone}`, icon: ICON.phone },
    links.email && { href: links.email, label: `Email ${C.email}`, icon: ICON.mail },
    ...socials.map(([key, url]) => ({ href: url, label: `${LABEL[key]}`, icon: ICON[key], ext: true })),
    links.contactForm && { href: links.contactForm, label: "Contact form (Google Form)", icon: ICON.google, ext: true },
    links.whatsapp && { href: links.whatsapp, label: "Chat on WhatsApp", icon: ICON.whatsapp, ext: true },
  ].filter(Boolean);
  $("[data-list=reach]").innerHTML = reach.length
    ? reach.map((r) => `<a class="reach-btn" href="${esc(r.href)}"${r.ext ? ' target="_blank" rel="noopener"' : ""} aria-label="${esc(r.label)}" data-tip="${esc(r.label)}">${r.icon}</a>`).join("")
    : TBD;

  // ---------- Header: solid on scroll, mobile menu ----------
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  const wa = $(".wa-float");
  let waNearEnd = false;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
    if (wa) wa.classList.toggle("show", window.scrollY > 480 && !waNearEnd);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  // The floating WhatsApp button steps aside where the page already shows the WhatsApp link (Join and footer).
  if (wa && hasIO) {
    const seen = new Set();
    const endIO = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      waNearEnd = seen.size > 0;
      onScroll();
    });
    ["#join", ".site-footer"].forEach((sel) => { const el = $(sel); if (el) endIO.observe(el); });
  }
  const setOpen = (open) => {
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setOpen(!header.classList.contains("open")));
  $$("#nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("click", (e) => { if (header.classList.contains("open") && !header.contains(e.target)) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  // Highlight the nav link of the section in view
  const navLinks = $$('#nav a[href^="#"]:not(.btn)');
  if (hasIO) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    }), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  // ---------- Sideways strips: drag with the mouse (touch swipes natively) ----------
  const dragScroll = (el) => {
    let down = false, moved = false, startX = 0, startLeft = 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    });
    el.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; el.classList.add("dragging"); el.setPointerCapture(e.pointerId); }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    const endDrag = () => { down = false; el.classList.remove("dragging"); };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
    el.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    el.addEventListener("dragstart", (e) => e.preventDefault());
    const atEnd = () => el.classList.toggle("at-end", el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    atEnd();
    el.addEventListener("scroll", atEnd, { passive: true });
    window.addEventListener("resize", atEnd);
  };
  dragScroll(track);
  dragScroll(projTrack);

  // ---------- Moving strips: projects and gallery drift sideways on their own, in a seamless loop ----------
  // The set of cards is copied once so the strip can wrap around without a visible jump. The drift pauses
  // while the pointer is over the strip, while it is touched or focused, when a pop-up is open and when it is
  // off screen; it is off entirely for visitors who ask for reduced motion.
  const autoDrift = (el, speed) => {
    const items = [...el.children];
    if (reduceMotion || items.length < 2 || items[0].classList.contains("placeholder") || items[0].classList.contains("ph")) return null;
    items.forEach((it) => {
      const copy = it.cloneNode(true);
      copy.classList.add("is-clone");
      copy.setAttribute("aria-hidden", "true");
      [copy, ...copy.querySelectorAll("a, button")].forEach((f) => { if (f.matches("a, button")) f.tabIndex = -1; });
      el.appendChild(copy);
    });
    const gap = () => parseFloat(getComputedStyle(el).columnGap) || 0;
    let width = 0, looping = false;
    const measure = () => {
      const a = items[0], b = items[items.length - 1];
      width = b.offsetLeft + b.offsetWidth + gap() - a.offsetLeft;
      looping = width > el.clientWidth + 1;
      el.classList.toggle("is-looping", looping);
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);

    let pos = el.scrollLeft, last = 0, holdUntil = 0, hover = false, focused = false, touching = false, inView = false, running = false;
    const hold = (ms) => (holdUntil = Math.max(holdUntil, performance.now() + ms));
    const paused = () => hover || focused || touching || performance.now() < holdUntil || document.hidden || Boolean(document.querySelector("dialog[open]"));
    const frame = (t) => {
      if (!inView) { running = false; last = 0; return; }
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (!looping || paused()) {
        pos = el.scrollLeft;
      } else {
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // someone scrolled it by hand
        pos += speed * dt;
        if (pos >= width) pos -= width;
        el.scrollLeft = pos;
      }
      requestAnimationFrame(frame);
    };
    const run = () => { if (!running && inView) { running = true; requestAnimationFrame(frame); } };
    if (hasIO) new IntersectionObserver(([e]) => { inView = e.isIntersecting; run(); }).observe(el);
    else { inView = true; run(); }
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hover = true; });
    el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") hover = false; });
    el.addEventListener("touchstart", () => (touching = true), { passive: true });
    el.addEventListener("touchend", () => { touching = false; hold(3000); }, { passive: true });
    el.addEventListener("touchcancel", () => { touching = false; hold(3000); }, { passive: true });
    el.addEventListener("wheel", () => hold(3000), { passive: true });
    el.addEventListener("focusin", () => (focused = true));
    el.addEventListener("focusout", () => (focused = false));
    return { hold, isLooping: () => looping, width: () => width };
  };
  const projLoop = autoDrift(projTrack, 0.065);
  autoDrift(track, 0.075);

  // Project arrows: step one card at a time; on a looping strip they wrap around.
  const arrows = $("[data-arrows]");
  const [prevBtn, nextBtn] = $$(".car-btn", arrows);
  const cardStep = () => {
    const card = $(".project-card", projTrack);
    return card ? card.getBoundingClientRect().width + (parseFloat(getComputedStyle(projTrack).columnGap) || 24) : projTrack.clientWidth * 0.8;
  };
  const updateArrows = () => {
    if (projLoop && projLoop.isLooping()) { arrows.hidden = false; prevBtn.disabled = nextBtn.disabled = false; return; }
    const max = projTrack.scrollWidth - projTrack.clientWidth - 4;
    arrows.hidden = max <= 0;
    prevBtn.disabled = projTrack.scrollLeft <= 4;
    nextBtn.disabled = projTrack.scrollLeft >= max;
  };
  [prevBtn, nextBtn].forEach((b) => b.addEventListener("click", () => {
    const dir = Number(b.dataset.dir), step = cardStep();
    let x = projTrack.scrollLeft;
    if (projLoop && projLoop.isLooping()) {
      projLoop.hold(4000);
      const w = projLoop.width();
      if (dir < 0 && x - step < 0) x += w;
      else if (dir > 0 && x + step > 2 * w - projTrack.clientWidth) x -= w;
      projTrack.scrollLeft = x;
    }
    projTrack.scrollTo({ left: (Math.round(x / step) + dir) * step, behavior: reduceMotion ? "auto" : "smooth" });
  }));
  projTrack.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  // Lightbox with previous / next
  const lb = $(".lightbox");
  if (gallery.length && lb.showModal) {
    const lbImg = $("img", lb), lbCap = $("figcaption", lb), lbCount = $(".lb-count", lb);
    let lbIndex = 0;
    const showPhoto = (i) => {
      lbIndex = (i + gallery.length) % gallery.length;
      const g = gallery[lbIndex];
      lbImg.src = g.full || g.src;
      lbImg.alt = g.alt || "";
      lbCap.textContent = g.caption || "";
      lbCap.hidden = !g.caption;
      lbCount.textContent = `${lbIndex + 1} / ${gallery.length}`;
    };
    track.addEventListener("click", (e) => {
      const item = e.target.closest(".g-item[data-i]");
      if (!item) return;
      showPhoto(Number(item.dataset.i));
      lb.showModal();
    });
    $$(".lb-nav [data-step]", lb).forEach((b) => b.addEventListener("click", () => showPhoto(lbIndex + Number(b.dataset.step))));
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
      if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb-close")) lb.close(); });
  }

  // =====================================================================================================
  // Fun layer: ribbons, bouncy name, throwable stickers, confetti, scroll effects, dealt polaroids,
  // custom cursor and magnetic buttons. Motion is skipped for visitors who ask for reduced motion.
  // =====================================================================================================
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Ribbons: repeat the phrase so the strip is long enough, then double it for a seamless CSS loop.
  $$("[data-ribbon]").forEach((t) => {
    const half = `<span>${esc(`${t.dataset.ribbon} `.repeat(6))}</span>`;
    t.innerHTML = half + half;
  });

  // Bouncy letters in the club name (screen readers get the plain word).
  $$("[data-split]").forEach((el) => {
    const text = el.textContent;
    el.innerHTML = `<span class="sr-only">${esc(text)}</span><span class="letters" aria-hidden="true">${[...text].map((ch, i) => `<span class="ltr" style="--i:${i}">${esc(ch)}</span>`).join("")}</span>`;
  });

  // "Est. 2021" sticker from the charter date.
  const est = $("[data-est]");
  if (est) {
    const y = /^(\d{4})/.exec(C.chartered || "");
    if (y) $("span", est).textContent = y[1]; else est.remove();
  }

  // Throwable stickers: drag them anywhere in the hero, let go and they glide and bounce off the edges.
  const heroSec = $(".hero");
  const throwable = (el) => {
    el.classList.add("throwable");
    el.dataset.cursor = "Drag";
    let x = 0, y = 0, vx = 0, vy = 0, lx = 0, ly = 0, lt = 0, held = false, raf = 0;
    const put = () => (el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`);
    const keepIn = () => {
      const b = heroSec.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (r.left < b.left + 4) { x += b.left + 4 - r.left; vx = Math.abs(vx) * 0.55; }
      if (r.right > b.right - 4) { x -= r.right - (b.right - 4); vx = -Math.abs(vx) * 0.55; }
      if (r.top < b.top + 96) { y += b.top + 96 - r.top; vy = Math.abs(vy) * 0.55; }
      if (r.bottom > b.bottom - 4) { y -= r.bottom - (b.bottom - 4); vy = -Math.abs(vy) * 0.55; }
    };
    const glide = () => {
      vx *= 0.94; vy *= 0.94; x += vx; y += vy;
      keepIn(); put();
      raf = Math.abs(vx) + Math.abs(vy) > 0.3 ? requestAnimationFrame(glide) : 0;
    };
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      cancelAnimationFrame(raf);
      held = true; vx = vy = 0;
      el.setPointerCapture(e.pointerId);
      el.classList.add("grabbed");
      lx = e.clientX; ly = e.clientY; lt = performance.now();
    });
    el.addEventListener("pointermove", (e) => {
      if (!held) return;
      const t = performance.now(), dx = e.clientX - lx, dy = e.clientY - ly, dt = Math.max(8, t - lt);
      x += dx; y += dy; vx = (dx / dt) * 16; vy = (dy / dt) * 16;
      lx = e.clientX; ly = e.clientY; lt = t;
      put();
    });
    const drop = () => {
      if (!held) return;
      held = false;
      el.classList.remove("grabbed");
      if (reduceMotion) { keepIn(); put(); } else raf = requestAnimationFrame(glide);
    };
    el.addEventListener("pointerup", drop);
    el.addEventListener("pointercancel", drop);
  };
  if (heroSec) $$(".hero-photo .sticker, .float-sticker").forEach(throwable);

  // Confetti (lime bits and little leaves) from every "Join" button.
  const confetti = (x0, y0) => {
    if (reduceMotion) return;
    const cv = document.createElement("canvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.className = "confetti";
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d");
    ctx.scale(dpr, dpr);
    const colors = ["#c5f23a", "#ffffff", "#0b3b2a", "#e6f4d7", "#b3e01f", "#14573e"];
    const bits = Array.from({ length: 150 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI, v = 6 + Math.random() * 12;
      return { x: x0, y: y0, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        w: 6 + Math.random() * 8, h: 4 + Math.random() * 6, c: colors[(Math.random() * colors.length) | 0], leaf: Math.random() < 0.35 };
    });
    const t0 = performance.now();
    const draw = (t) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      bits.forEach((b) => {
        b.vy += 0.3; b.vx *= 0.985; b.vy *= 0.985; b.x += b.vx; b.y += b.vy; b.r += b.vr;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r);
        ctx.fillStyle = b.c; ctx.strokeStyle = "#0d1f17"; ctx.lineWidth = 1.4;
        if (b.leaf) { ctx.beginPath(); ctx.ellipse(0, 0, b.w * 0.9, b.w * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        else { ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.strokeRect(-b.w / 2, -b.h / 2, b.w, b.h); }
        ctx.restore();
      });
      if (t - t0 < 2400) requestAnimationFrame(draw); else cv.remove();
    };
    requestAnimationFrame(draw);
  };
  $$('a[href="#join"], .btn[data-href="contactForm"]').forEach((a) => a.addEventListener("click", (e) => {
    const r = a.getBoundingClientRect();
    confetti(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2);
  }));

  // Scroll effects: progress bar, ribbons pushed sideways, floating stickers, jelly headings.
  const root = document.documentElement;
  const progress = $(".scroll-progress");
  const ribbons = $$(".ribbon");
  const floaters = $$(".float-sticker, .hero-photo .s-place, .hero-photo .s-year").map((el, i) => ({ el, k: [-0.22, 0.14, -0.12, 0.18, -0.16][i % 5] }));
  let lastY = window.scrollY, vel = 0, skew = 0, skewing = false, queued = false;
  const skewLoop = () => {
    skew += (vel - skew) * 0.2;
    vel *= 0.82;
    root.style.setProperty("--skew", `${skew.toFixed(2)}deg`);
    if (Math.abs(skew) > 0.05 || Math.abs(vel) > 0.05) requestAnimationFrame(skewLoop);
    else { skewing = false; root.style.setProperty("--skew", "0deg"); }
  };
  const onScrollFx = () => {
    queued = false;
    const y = window.scrollY, max = root.scrollHeight - innerHeight;
    if (progress) progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : "0");
    if (reduceMotion) return;
    ribbons.forEach((r) => {
      const b = r.parentElement.getBoundingClientRect();
      if (b.top < -300 || b.top > innerHeight + 300) return;
      // Ribbons are 160vw wide (30vw spare each side), so keep the push inside that on narrow screens.
      const lim = innerWidth * 0.25, k = 0.4 * Math.min(1, innerWidth / 1200);
      const d = Math.max(-lim, Math.min(lim, (b.top - innerHeight / 2) * k));
      r.style.setProperty("--shift", `${(r.classList.contains("is-reverse") ? -d : d).toFixed(1)}px`);
    });
    if (y < innerHeight * 1.5) floaters.forEach(({ el, k }) => (el.style.transform = `translateY(${(y * k).toFixed(1)}px)`));
    vel = Math.max(-14, Math.min(14, (y - lastY) * 0.3));
    lastY = y;
    if (!skewing && Math.abs(vel) > 0.2) { skewing = true; requestAnimationFrame(skewLoop); }
  };
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScrollFx); } }, { passive: true });
  onScrollFx();

  // Polaroids get dealt onto the table the first time the gallery scrolls into view.
  if (!reduceMotion && hasIO) {
    track.classList.add("deal-ready");
    const dealIO = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      track.classList.add("dealt");
      dealIO.disconnect();
    }, { threshold: 0.2 });
    dealIO.observe(track);
  }

  // Custom cursor (lime ring that grows and talks over photos and stickers) and magnetic buttons: mouse only.
  if (finePointer && !reduceMotion) {
    projTrack.dataset.cursor = "Drag";
    track.dataset.cursor = "Drag";
    const ring = document.createElement("div"), dot = document.createElement("div");
    ring.className = "cursor";
    ring.innerHTML = '<span class="cursor-label"></span>';
    dot.className = "cursor-dot";
    document.body.append(ring, dot);
    root.classList.add("has-cursor", "cursor-away"); // hidden until the mouse first moves
    const label = ring.firstChild;
    let mx = -100, my = -100, cx = -100, cy = -100, following = false;
    const follow = () => {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      ring.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
      if (Math.abs(mx - cx) + Math.abs(my - cy) > 0.3) requestAnimationFrame(follow); else following = false;
    };
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      root.classList.toggle("cursor-off", Boolean(document.querySelector("dialog[open]")));
      root.classList.remove("cursor-away");
      const t = e.target.closest ? e.target.closest("[data-cursor], a, button, summary") : null;
      const text = t && t.dataset.cursor ? t.dataset.cursor : "";
      label.textContent = text;
      ring.classList.toggle("is-label", Boolean(text));
      ring.classList.toggle("is-link", Boolean(t) && !text);
      if (!following) { following = true; requestAnimationFrame(follow); }
    }, { passive: true });
    document.addEventListener("pointerdown", () => ring.classList.add("is-down"));
    document.addEventListener("pointerup", () => ring.classList.remove("is-down"));
    root.addEventListener("mouseleave", () => root.classList.add("cursor-away"));

    $$(".btn, .car-btn, .reach-btn").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = b.getBoundingClientRect();
        b.style.translate = `${((e.clientX - r.left - r.width / 2) * 0.3).toFixed(1)}px ${((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1)}px`;
      });
      b.addEventListener("pointerleave", () => (b.style.translate = ""));
    });
  }

  // ---------- Reveal on scroll ----------
  const reveals = $$(".reveal");
  const marks = $$("mark");
  if (hasIO) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      // cards that spin in go back to normal hover speed afterwards
      if (e.target.classList.contains("spin")) setTimeout(() => e.target.classList.remove("spin"), 1400);
    }), { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${(siblings.indexOf(el) % 5) * 70}ms`;
      el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
      io.observe(el);
    });
    // marker highlights draw themselves in
    const markIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      markIO.unobserve(e.target);
    }), { rootMargin: "0px 0px -12% 0px" });
    marks.forEach((m) => markIO.observe(m));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
    marks.forEach((m) => m.classList.add("in"));
  }
})();
