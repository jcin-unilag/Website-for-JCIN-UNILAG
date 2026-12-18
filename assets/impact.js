/* Builds impact-report.html from window.IMPACT (content/impact-2025-26.js)
   and window.SITE.projects (content/site-data.js).
   Layout modelled on jci.cc/reports/2026-impact-report:
   hero with chapter cards → the report → year at a glance → REACH →
   chapters (navy opener + project stories) → what stays behind →
   partners → looking ahead → closing band.
   Must load before assets/site.js so site.js can fill the partner logos. */
(function () {
  var S = window.SITE || {}, I = window.IMPACT;
  var root = document.getElementById("impact");
  if (!I || !root) return;
  var LIVE = !S.showPrototypeBanner;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function slug(s) { return String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function bg(url, pos) { return url ? ' style="background-image:url(' + esc(url) + ');background-position:' + (pos || "center") + '"' : ""; }

  var projects = S.projects || [];
  var reportUrl = (S.links || {}).impactReport || "";
  function inCat(cat) { return projects.filter(function (p) { return p.category === cat; }); }

  function factStrip(facts) {
    return '<dl class="ir-facts">' + facts.map(function (f) {
      return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>";
    }).join("") + "</dl>";
  }

  /* ---------- 1. Hero with chapter cards ---------- */
  var cards = [{ href: "#glance", label: "Year at a glance", img: "assets/photos/induction.jpg", pos: "center 35%" }];
  I.chapters.forEach(function (c) {
    var first = inCat(c.category)[0];
    cards.push({ href: "#" + c.id, label: c.eyebrow, img: first && first.photo });
  });
  cards.push({ href: "#legacy", label: "What stays behind", img: "assets/projects/blood-and-wellness-drive.jpg" });

  var html = "";
  html +=
    '<section class="page-hero ir-hero">' +
    '<img class="ripple" src="assets/ripple-arcs.svg" alt="">' +
    '<div class="wrap"><div class="inner">' +
    '<div class="crumb"><a href="index.html">Home</a> / <a href="about.html">About</a> / Impact Report</div>' +
    "<h1>" + esc(I.title) + "</h1>" +
    '<div class="hero-bar"></div>' +
    "<p>" + esc(I.intro) + "</p>" +
    "</div>" +
    '<div class="ir-cards">' + cards.map(function (c) {
      return '<a class="ir-card" href="' + c.href + '"><span class="ir-card-img"' + bg(c.img, c.pos) + "></span><span class=\"ir-card-label\">" + esc(c.label) + "</span></a>";
    }).join("") + "</div>" +
    "</div></section>";

  /* ---------- 2. The report: page-turning flipbook (like jci.cc/#ebook) + PDF ---------- */
  var EB = I.ebook || null;
  var bookPages = "";
  if (EB && EB.pages) {
    for (var pg = 1; pg <= EB.pages; pg++) {
      bookPages += '<div class="page"' + (pg === 1 || pg === EB.pages ? ' data-density="hard"' : "") + '><img src="' + esc(EB.path + pad(pg) + EB.ext) + '" alt="Page ' + pg + ' of the ' + esc(I.year) + ' Impact Report"' + (pg > 3 ? ' loading="lazy"' : "") + "></div>";
    }
  }
  var pdf = (EB && EB.pdf) || reportUrl;
  html +=
    '<section id="ebook" class="ir-report"><div class="wrap">' +
    '<div class="eyebrow" style="color:var(--blue)">The report</div>' +
    '<h2 class="ir-h2">Read the ' + esc(I.year) + " Impact Report</h2>" +
    (EB && EB.note ? '<p class="ir-book-note">' + esc(EB.note) + "</p>" : "") +
    '<div class="ir-report-panel">' +
    (bookPages
      ? '<div class="ir-book-wrap"><div class="ir-book" id="ir-book">' + bookPages + "</div></div>" +
        '<div class="ir-book-controls">' +
        '<button type="button" class="ir-book-btn" id="ir-prev" aria-label="Previous page"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg></button>' +
        '<span class="ir-book-count" id="ir-count" aria-live="polite">Cover</span>' +
        '<button type="button" class="ir-book-btn" id="ir-next" aria-label="Next page"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button>' +
        "</div>"
      : '<img class="ir-cover" src="' + esc(I.cover) + '" alt="Cover of the JCIN UNILAG ' + esc(I.year) + ' Impact Report">') +
    (pdf
      ? '<div class="ir-book-actions"><a class="btn btn-blue" href="' + esc(pdf) + '" download>Download the PDF</a><a class="btn ir-btn-outline" href="' + esc(pdf) + '" target="_blank" rel="noopener">Open in a new tab</a></div>'
      : '<p class="ir-soon">The full designed report is being finalised and will be published here.' + (LIVE ? "" : ' <span class="tbc">Add link in site-data.js → links.impactReport</span>') + "</p>") +
    "</div></div></section>";

  /* ---------- 3. Year at a glance + REACH ---------- */
  html +=
    '<section id="glance" class="ir-opener"><div class="wrap">' +
    '<div class="eyebrow">Year at a glance</div>' +
    '<h2>Twelve projects, one year</h2>' +
    '<div class="ir-pills">' + I.chapters.map(function (c) { return '<a class="ir-pill" href="#' + c.id + '">' + esc(c.eyebrow) + "</a>"; }).join("") + "</div>" +
    factStrip(I.glance.map(function (g) { return [g.label, g.value]; })) +
    "</div></section>";

  html +=
    '<section class="ir-reach"><div class="wrap ir-two">' +
    '<div class="ir-side"><div class="eyebrow" style="color:var(--blue)">Our framework</div><p>How every project was planned and judged in ' + esc(I.year) + ".</p></div>" +
    '<div><p class="ir-lead">Every project this year advanced at least one pillar of the REACH Agenda.</p>' +
    '<div class="ir-reach-grid">' + I.reach.map(function (r) {
      return '<div class="ir-reach-card"><span class="ir-letter">' + esc(r.letter) + "</span><h3>" + esc(r.name) + "</h3><p>" + esc(r.text) + "</p></div>";
    }).join("") + "</div></div>" +
    "</div></section>";

  /* ---------- 4. Chapters ---------- */
  I.chapters.forEach(function (c) {
    var list = inCat(c.category);
    html +=
      '<section id="' + c.id + '" class="ir-opener"><div class="wrap">' +
      '<div class="eyebrow">' + esc(c.eyebrow) + "</div>" +
      "<h2>" + esc(c.title) + "</h2>" +
      '<p class="ir-opener-intro">' + esc(c.intro) + "</p>" +
      '<div class="ir-pills">' + list.map(function (p, i) {
        return '<a class="ir-pill' + (i === 0 ? " on" : "") + '" href="#' + slug(p.name) + '">' + esc(p.name) + "</a>";
      }).join("") + "</div>" +
      factStrip(c.facts) +
      "</div></section>";

    html += '<section class="ir-chapter"><div class="wrap">';
    list.forEach(function (p, i) {
      var x = (I.projects || {})[p.name] || {};
      var meta = [["When", p.date], ["Where", x.where], ["Led by", p.chairs]].filter(function (m) { return m[1]; });
      html +=
        '<article class="ir-proj" id="' + slug(p.name) + '">' +
        '<div class="ir-two">' +
        '<div class="ir-side">' +
        '<div class="ir-num">' + pad(i + 1) + "</div>" +
        "<h3>" + esc(p.name) + "</h3>" +
        '<dl class="ir-meta">' + meta.map(function (m) { return "<div><dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl>" +
        "</div>" +
        "<div>" +
        '<p class="ir-lead">' + esc(x.lead || p.summary) + "</p>" +
        (x.body ? '<p class="ir-body">' + esc(x.body) + "</p>" : "") +
        (x.facts && x.facts.length ? '<dl class="ir-rows">' + x.facts.map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
        "</div></div>" +
        (p.photo ? '<figure class="ir-photo"' + bg(p.photo) + ' role="img" aria-label="' + esc(p.name) + '"></figure>' : "") +
        "</article>";
    });
    html += "</div></section>";
  });

  /* ---------- 5. What stays behind ---------- */
  html +=
    '<section id="legacy" class="ir-legacy"><div class="wrap">' +
    '<div class="ir-numhead"><span class="ir-bignum">' + pad(I.chapters.length + 1) + '</span><div><div class="eyebrow" style="color:var(--blue)">Lasting impact</div><h2>What stays behind</h2></div></div>' +
    '<p class="ir-lead" style="max-width:640px">The projects ended; these did not. Four things still working for the people we served.</p>' +
    '<div class="ir-leg-grid">' + I.legacies.map(function (l) {
      return '<div class="ir-leg' + (l.featured ? " ir-dark" : "") + '"><div class="ir-leg-num">' + esc(l.value) + ' <span>' + esc(l.label) + "</span></div><p>" + esc(l.text) + "</p></div>";
    }).join("") + "</div>" +
    "</div></section>";

  /* ---------- 6. Partners ---------- */
  html +=
    '<section class="ir-partners"><div class="wrap">' +
    '<div class="sec-head"><div class="eyebrow" style="color:var(--blue)">With thanks</div><h2>The partners who made it <strong>possible</strong></h2>' +
    "<p>Sponsors, NGOs, companies and fellow youth organisations gave funding, products, speakers and hands on the day.</p></div>" +
    '<div class="logos" data-render="partners"></div>' +
    "</div></section>";

  /* ---------- 7. Looking ahead ---------- */
  html +=
    '<section class="ir-ahead"><div class="wrap ir-two">' +
    '<div class="ir-side"><div class="eyebrow" style="color:var(--blue)">Looking ahead</div><h2 class="ir-h2" style="font-size:clamp(28px,3vw,38px)">What we\'re carrying into 2026/27</h2></div>' +
    '<ol class="ir-ahead-list">' + I.ahead.map(function (a, i) {
      return "<li><span>" + pad(i + 1) + "</span><div><h3>" + esc(a[0]) + "</h3><p>" + esc(a[1]) + "</p></div></li>";
    }).join("") + "</ol>" +
    "</div></section>";

  /* ---------- 8. Closing band ---------- */
  html +=
    '<section class="ir-close"><div class="wrap">' +
    '<div><div class="eyebrow" style="color:#E7F6FD">' + esc(I.title) + "</div>" +
    "<h2>Be part of next year's story.</h2></div>" +
    '<div class="ir-close-btns">' +
    (reportUrl ? '<a class="btn ir-btn-dark" href="' + esc(reportUrl) + '" target="_blank" rel="noopener">Read the full report</a>' : "") +
    '<a class="btn ir-btn-dark" href="join.html">Become a Member</a>' +
    '<a class="btn btn-white" href="partner.html">Partner with us</a>' +
    "</div></div></section>";

  root.innerHTML = html;

  /* Flipbook: StPageFlip (assets/vendor/page-flip.browser.js). Without it, the pages stack as images. */
  (function () {
    var el = document.getElementById("ir-book");
    if (!el) return;
    var count = document.getElementById("ir-count");
    var total = el.querySelectorAll(".page").length;
    if (!(window.St && window.St.PageFlip)) { el.classList.add("ir-book-static"); if (count) count.textContent = total + " pages"; return; }
    var book = new window.St.PageFlip(el, {
      width: 460, height: 651, size: "stretch",
      minWidth: 260, maxWidth: 460, minHeight: 368, maxHeight: 651,
      showCover: true, usePortrait: true, mobileScrollSupport: false,
      maxShadowOpacity: 0.35, drawShadow: true, flippingTime: 700
    });
    book.loadFromHTML(el.querySelectorAll(".page"));
    function label() {
      var i = book.getCurrentPageIndex(), o = book.getOrientation();
      if (!count) return;
      if (i === 0) { count.textContent = "Cover"; return; }
      if (o === "landscape" && i + 1 < total) { count.textContent = "Pages " + (i + 1) + "–" + (i + 2) + " of " + total; return; }
      count.textContent = "Page " + (i + 1) + " of " + total;
    }
    book.on("flip", label); book.on("changeOrientation", label);
    document.getElementById("ir-prev").addEventListener("click", function () { book.flipPrev(); });
    document.getElementById("ir-next").addEventListener("click", function () { book.flipNext(); });
    el.setAttribute("tabindex", "0");
    el.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { book.flipNext(); e.preventDefault(); }
      if (e.key === "ArrowLeft") { book.flipPrev(); e.preventDefault(); }
    });
    label();
  })();
  if (location.hash === "#ebook") { var eb = document.getElementById("ebook"); if (eb) setTimeout(function () { eb.scrollIntoView(); }, 50); }

})();
