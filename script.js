/* Renders the content in data.js and runs the small interactions:
   menu, active nav link, gallery drag + lightbox, reveal on scroll. */
(() => {
  "use strict";
  const C = window.CLUB || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const TBD = '<span class="tbd">To be added</span>';

  const svg = (body, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
  const ICON = {
    leaf: svg('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14z"/><path d="M5.5 18.5 14 10"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17"/>'),
    facebook: svg('<path d="M15 3.5h-2.2A3.8 3.8 0 0 0 9 7.3V10H6.5v3.6H9V21h3.7v-7.4h2.6l.6-3.6h-3.2V7.8c0-.6.4-1 1-1H15z"/>'),
    youtube: svg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.3v5.4l4.6-2.7z" fill="currentColor"/>'),
  };
  const LABEL = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook", youtube: "YouTube" };

  // Dates are written YYYY-MM-DD in data.js and shown as DD/MM/YYYY.
  const fmtDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; };
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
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
  const CARD_SIZES = "(max-width: 660px) calc(100vw - 40px), (max-width: 1200px) 50vw, 380px";

  // ---------- Data ----------
  const people = (list) => (list || []).filter((p) => p && (p.name || p.role));
  const coreTeam = people(C.coreTeam);
  const board = people(C.board);
  const members = (C.members || []).map((m) => (typeof m === "string" ? m : m && m.name)).filter(Boolean).sort((a, b) => a.localeCompare(b));
  const projects = (C.projects || []).filter((p) => p && p.title).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const gallery = (C.gallery || []).filter((g) => g && g.src);
  const presidents = [...new Set([...coreTeam, ...board].filter((p) => p.name && /^president$/i.test(String(p.role).trim())).map((p) => p.name))];
  const memberCount = new Set([...coreTeam, ...board].map((p) => p.name).concat(members).filter(Boolean).map((n) => n.trim().toLowerCase())).size;

  // ---------- Plain fields and links ----------
  // Chartered as YYYY-MM-DD shows as "15/08/2021 · 5 years ago"
  const charteredText = (() => {
    const d = fmtDate(C.chartered);
    if (!d) return C.chartered;
    const [y, m, day] = C.chartered.split("-").map(Number);
    let years = now.getFullYear() - y;
    if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < day)) years--;
    return years > 0 ? `${d} · ${years} year${years === 1 ? "" : "s"} ago` : d;
  })();
  const fields = { ...C, chartered: charteredText, president: presidents.join(" & ") };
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

  $("[data-hero]").innerHTML = C.heroImage
    ? img(C.heroImage, "Members of the Rotaract Club of Thane Greenspans", "(max-width: 900px) calc(100vw - 40px), 560px", 'fetchpriority="high"')
    : ICON.leaf;

  // ---------- Projects ----------
  const projectGrid = $("[data-list=projects]");
  projectGrid.innerHTML = projects.length
    ? projects.map((p) => `
        <article class="project-card reveal">
          <div class="project-media">${p.image ? img(p.image, p.title, CARD_SIZES) : ICON.leaf}${p.date && p.date >= today ? '<span class="badge">Upcoming</span>' : ""}</div>
          <div class="project-body">
            ${p.avenue || p.date ? `<p class="project-meta">${p.avenue ? `<span class="chip">${esc(p.avenue)}</span>` : ""}${p.date ? `<time datetime="${esc(p.date)}">${fmtDate(p.date)}</time>` : ""}</p>` : ""}
            <h3>${esc(p.title)}</h3>
            ${p.blurb ? `<p>${esc(p.blurb)}</p>` : ""}
            ${p.link ? `<a class="more" href="${esc(p.link)}" target="_blank" rel="noopener">Read more <span aria-hidden="true">→</span></a>` : ""}
          </div>
        </article>`).join("")
    : Array.from({ length: 3 }, () => `
        <article class="project-card placeholder reveal">
          <div class="project-media">${ICON.leaf}</div>
          <div class="project-body">
            <p class="project-meta"><span class="chip">Avenue</span><span>DD/MM/YYYY</span></p>
            <h3>Project name</h3>
            <p><span class="tbd">To be added:</span> the project's name, date, avenue, a two-line write-up and a photo.</p>
          </div>
        </article>`).join("");

  // ---------- Gallery ----------
  const track = $("[data-list=gallery]");
  track.innerHTML = gallery.length
    ? gallery.map((g, i) => `<button type="button" class="g-item" data-i="${i}" aria-label="Open photo${g.alt ? `: ${esc(g.alt)}` : ` ${i + 1}`}">
        <span class="g-frame">${img(g.src, g.alt || "")}</span><span class="g-cap">${g.caption ? esc(g.caption) : "&nbsp;"}</span></button>`).join("")
    : Array.from({ length: 6 }, (_, i) => `<div class="g-item ph"><span class="g-frame">${ICON.leaf}</span><span class="g-cap">Photo ${i + 1}</span></div>`).join("");

  // ---------- Team ----------
  const personCard = (p) => `
    <article class="person reveal">
      <div class="person-photo">${p.photo ? img(p.photo, p.name || p.role) : p.name ? `<span aria-hidden="true">${esc(initials(p.name))}</span>` : ICON.leaf}</div>
      <h3>${p.name ? esc(p.name) : '<span class="tbd">Name to be added</span>'}</h3>
      <p>${esc(p.role)}</p>
    </article>`;
  $("[data-list=coreTeam]").innerHTML = coreTeam.map(personCard).join("");
  $("[data-list=board]").innerHTML = board.map(personCard).join("");

  if (members.length) {
    $("[data-list=members]").innerHTML = members.map((n) => `<li><span class="avatar-sm" aria-hidden="true">${esc(initials(n))}</span>${esc(n)}</li>`).join("");
  } else {
    $("[data-members-block]").remove();
  }

  // ---------- Footer socials ----------
  const socials = Object.entries(C.social || {}).filter(([key, url]) => url && ICON[key]);
  $("[data-list=social]").innerHTML = socials.length
    ? socials.map(([key, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${LABEL[key]}">${ICON[key]}</a>`).join("")
    : TBD;

  // ---------- Header: solid on scroll, mobile menu ----------
  const header = $(".site-header");
  const toggle = $(".nav-toggle");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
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
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    }), { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  // ---------- Gallery: drag with the mouse (touch swipes natively) ----------
  let down = false, moved = false, startX = 0, startLeft = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
  });
  track.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add("dragging"); track.setPointerCapture(e.pointerId); }
    if (moved) track.scrollLeft = startLeft - dx;
  });
  const endDrag = () => { down = false; track.classList.remove("dragging"); };
  track.addEventListener("pointerup", endDrag);
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener("dragstart", (e) => e.preventDefault());
  const atEnd = () => track.classList.toggle("at-end", track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  atEnd();
  track.addEventListener("scroll", atEnd, { passive: true });

  // Lightbox
  const lb = $(".lightbox");
  if (gallery.length && lb.showModal) {
    const lbImg = $("img", lb), lbCap = $("figcaption", lb);
    track.addEventListener("click", (e) => {
      const item = e.target.closest(".g-item[data-i]");
      if (!item) return;
      const g = gallery[Number(item.dataset.i)];
      lbImg.src = g.full || g.src; lbImg.alt = g.alt || ""; lbCap.textContent = g.caption || "";
      lb.showModal();
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lb-close")) lb.close(); });
  }

  // ---------- Reveal on scroll ----------
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${(siblings.indexOf(el) % 5) * 70}ms`;
      el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
      io.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }
})();
