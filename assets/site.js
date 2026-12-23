/* JCIN UNILAG website: shared layout and content rendering.
   Content lives in content/site-data.js. You shouldn't need to edit this file. */
(function () {
  var S = window.SITE || {};
  var page = document.body.getAttribute("data-page") || "home";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var TBC = '<span class="tbc">TBC</span>';
  var LIVE = !S.showPrototypeBanner;   // public site: hide unfinished bits
  function val(x) { return x ? esc(x) : TBC; }
  function linkOr(url, label, cls) {
    return url
      ? '<a href="' + esc(url) + '"' + (cls ? ' class="' + cls + '"' : "") + ">" + esc(label) + "</a>"
      : (LIVE ? "" : esc(label) + " " + TBC);
  }

  /* ---------- Prototype banner (switch in content/site-data.js) ---------- */
  if (S.showPrototypeBanner) {
    var pb = document.createElement("div");
    pb.className = "proto";
    pb.innerHTML = 'Website preview · <b>Yellow "TBC" tags</b> mark content we\'re still waiting on';
    document.body.insertBefore(pb, document.body.firstChild);
  } else {
    // Live site: hide the yellow "TBC" tags that mark missing content
    document.documentElement.classList.add("live");
  }

  /* ---------- Header ---------- */
  /* Mega-menus, modelled on jci.cc: each column = heading + photo + links.
     Photos come from SITE.menuPhotos in content/site-data.js. */
  var nav = [
    ["about", "About", "about.html", [
      { t: "Who We Are", img: "whoWeAre", links: [["Mission and Vision", "about.html#mission"], ["Our Creed", "about.html#creed"], ["Our Purposes", "about.html#purposes"]] },
      { t: "Legacy", img: "legacy", links: [["Our History", "about.html#history"], ["Past Presidents", "leadership.html#past-presidents"], ["40th Anniversary", "index.html#anniversary"]] },
      { t: "Leadership", img: "leadership", links: [["Board of Directors", "leadership.html#board"], ["Organisational Structure", "leadership.html#structure"]] },
      { t: "Our Impact", img: "impact", links: [["Impact Report 2025/26", "impact-report.html"], ["Projects & Impact", "projects.html"], ["Member Stories", "join.html#stories"]] }
    ]],
    ["projects", "What We Do", "projects.html", [
      { t: "Individual Development", img: "individual", links: [["Trainings & Mentorship", "individual-development.html"]] },
      { t: "Business & Entrepreneurship", img: "business", links: [["Career Clinics & Internships", "business-entrepreneurship.html"]] },
      { t: "Community Impact", img: "community", links: [["Community Projects", "community-impact.html"], ["All Projects", "projects.html"]] },
      { t: "International Cooperation", img: "international", links: [["Conventions & Competitions", "international-cooperation.html"]] },
      { t: "Meetings & Events", img: "events", links: [["Upcoming Events", "events.html#upcoming"], ["Convention & Investiture", "events.html#convention"], ["IMPACT Summit", "events.html#impact-summit"]] }
    ]],
    ["join", "Join", "join.html"],
    ["partner", "Partners", "partner.html"],
    ["events", "News & Events", "events.html"],
    ["contact", "Contact", "contact.html"]
  ];
  var sectionOf = { leadership: "about", impact: "about", events: "events", area: "projects" };
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="wrap nav" id="nav">' +
      '<a href="index.html" class="logo" aria-label="JCI Nigeria UNILAG home"><picture><source srcset="assets/logo-inverted.png" media="(prefers-color-scheme: dark) and (pointer: coarse)"><img src="assets/logo.png" alt="JCI Nigeria UNILAG"></picture></a>' +
      "<ul>" +
      nav.map(function (n) {
        var active = n[0] === page || sectionOf[page] === n[0];
        var link = '<a href="' + n[2] + '"' + (active ? ' class="active"' : "") + ">" + n[1] + (n[3] ? ' <span class="caret">▾</span>' : "") + "</a>";
        var photos = S.menuPhotos || {};
        var sub = n[3] ? '<div class="mega" style="--cols:' + n[3].length + '">' + n[3].map(function (c) {
          var ph = photos[c.img];
          return '<div class="mcol"><div class="mtitle">' + c.t + "</div>" +
            (ph ? '<img class="mimg" src="' + esc(ph) + '" alt="">' : '<div class="mimg mimg-empty"><span>Photo</span></div>') +
            "<ul>" + c.links.map(function (l) { return '<li><a href="' + l[1] + '"><span class="arr" aria-hidden="true"></span>' + l[0] + "</a></li>"; }).join("") + "</ul></div>";
        }).join("") + "</div>" : "";
        return '<li' + (n[3] ? ' class="has-dd"' : "") + ">" + link + sub + "</li>";
      }).join("") +
      "</ul>" +
      '<a href="join.html" class="btn btn-blue">Become a Member</a>' +
      '<button class="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>' +
      "</div>";
    var btn = header.querySelector(".menu-btn");
    btn.addEventListener("click", function () {
      var el = document.getElementById("nav");
      var open = el.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "✕" : "☰";
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.documentElement.classList.toggle("menu-open", open);
    });
    // close the phone menu when a link inside it is tapped (e.g. a #section on the same page)
    header.addEventListener("click", function (e) {
      if (e.target.closest(".nav.open ul a")) {
        document.getElementById("nav").classList.remove("open");
        document.documentElement.classList.remove("menu-open");
        btn.textContent = "☰"; btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* ---------- Footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    var c = S.contact || {};
    footer.innerHTML =
      '<div class="wrap"><div class="f-grid">' +
      '<div><img class="flogo" src="assets/logo-inverted.png" alt="JCI Nigeria UNILAG">' +
      '<p style="max-width:300px">The University of Lagos local organisation of JCI Nigeria. Developing leaders for a changing world.</p></div>' +
      '<div><h4>Explore</h4><ul>' +
      [["About", "about.html"], ["Leadership", "leadership.html"], ["Projects", "projects.html"], ["Impact Report", "impact-report.html"], ["Events", "events.html"], ["Join", "join.html"], ["Partners", "partner.html"], ["Contact", "contact.html"]]
        .map(function (n) { return '<li><a href="' + n[1] + '">' + n[0] + "</a></li>"; }).join("") +
      "</ul></div>" +
      "<div><h4>Contact</h4><ul>" +
      "<li>" + (c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : "Email " + TBC) + "</li>" +
      (c.phone ? "<li>" + esc(c.phone) + "</li>" : "") +
      "<li>" + esc(c.address || "") + "</li>" +
      '<li><a href="contact.html">Send us a message</a></li></ul></div>' +
      "<div><h4>Follow</h4><ul>" +
      (S.socials || []).map(function (s) { return "<li>" + linkOr(s.url, s.name) + "</li>"; }).join("") +
      '</ul><h4 style="margin-top:20px">Network</h4><ul>' +
      "<li>" + linkOr((S.links || {}).jci, "JCI") + "</li>" +
      "<li>" + linkOr((S.links || {}).jciNigeria, "JCI Nigeria") + "</li></ul></div>" +
      "</div>" +
      '<div class="f-bottom"><span>© ' + new Date().getFullYear() + " JCIN UNILAG. Part of Junior Chamber International.</span>" +
      "<span>Built by the EVP office, 2026/27</span></div></div>";
  }

  /* ---------- Renderers: any element with data-render="name" ---------- */
  function initials(n) {
    if (!n) return "?";
    var parts = n.replace(/^JCI \(Sen\)\s+/, "").trim().split(/\s+/);
    return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  /* Round headshots use a face-centred square version of each board photo
     (same file name ending in -sq.jpg). If there isn't one, the full photo is used. */
  function sqPhoto(src) { return /\/board\/.+\.jpg$/.test(src) && !/-sq\.jpg$/.test(src) ? src.replace(/\.jpg$/, "-sq.jpg") : src; }
  function roundImg(src, cls, alt) {
    var sq = sqPhoto(src);
    return '<img class="' + cls + '" src="' + esc(sq) + '" alt="' + esc(alt) + '"' +
      (sq !== src ? ' onerror="this.onerror=null;this.src=\'' + esc(src) + '\'"' : "") + ">";
  }
  function avatar(b, size) {
    var cls = "hs " + (size || "");
    return b.photo
      ? roundImg(b.photo, cls, b.name || b.title)
      : '<div class="' + cls + ' hs-empty" aria-hidden="true">' + initials(b.name) + "</div>";
  }
  function nameOr(b) { return b.name ? esc(b.name) : "Name " + TBC; }
  function card(b) {
    return '<article class="bcard" id="' + esc(b.id) + '">' + avatar(b, "lg") + "<h3>" + nameOr(b) + '</h3><p class="btitle">' + esc(b.title) + "</p>" +
      (b.bio ? '<p class="bbio">' + esc(b.bio) + "</p>" : "") +
      (b.linkedin ? '<a class="link" href="' + esc(b.linkedin) + '">LinkedIn →</a>' : "") + "</article>";
  }
  function node(b, cls) {
    return '<a class="org-node ' + (cls || "") + '" href="#' + esc(b.id) + '">' + avatar(b, "sm") +
      "<span><b>" + (b.name ? esc(b.name) : "Name TBC") + "</b><em>" + esc(b.title) + "</em></span></a>";
  }

  var R = {
    stats: function () {
      return (S.stats || []).map(function (s) {
        return '<div class="stat"><div class="num' + (s.highlight ? " y" : "") + '">' + esc(s.value) + "</div><p>" + esc(s.label) + "</p></div>";
      }).join("");
    },
    events: function () {
      var tones = { teal: "teal", dark: "dark", blue: "" };
      var evs = (S.events || []).slice().sort(function (x, y) { return (x.past ? 1 : 0) - (y.past ? 1 : 0); });
      return evs.map(function (e) {
        var img = e.image
          ? '<div class="ph photo" style="background:url(' + esc(e.image) + ') center/cover"></div>'
          : '<div class="ph ' + (tones[e.tone] || "") + '">' + (LIVE ? "" : "<small>Photo: " + esc(e.title) + "</small>") + "</div>";
        var date = LIVE
          ? (e.date ? esc(e.date) + (e.dateConfirmed ? "" : " (to be confirmed)") : "Date to be announced")
          : (e.date ? esc(e.date) : "Date") + (e.dateConfirmed ? "" : " · " + TBC);
        var b = e.button || {};
        var button = b.url
          ? '<a href="' + esc(b.url) + '" class="btn btn-blue"' + (/^https?:/.test(b.url) ? ' target="_blank" rel="noopener"' : "") + ">" + esc(b.label) + "</a>"
          : (LIVE ? "" : '<span class="btn btn-blue" style="opacity:.55;cursor:default">' + esc(b.label || "Details") + "</span>");
        if (e.past) date = '<span class="ev-tag">Recap</span> Held ' + esc(e.date);
        return '<article class="ev' + (e.past ? " past" : "") + '"' + (e.id ? ' id="' + esc(e.id) + '"' : "") + '>' + img + '<div class="body"><div class="date">' + date + "</div><h3>" + esc(e.title) +
          "</h3><p>" + esc(e.description) + "</p>" + button + "</div></article>";
      }).join("");
    },
    testimonials: function () {
      var t = S.testimonials || [];
      if (!t.length) {
        if (LIVE) return "";
        t = [
          { quote: "A short quote from a member about what JCI changed for them goes here.", name: "Member name", detail: "Department · Year joined" },
          { quote: "A second member on the project they led, and the skill they gained from it.", name: "Member name", detail: "Department · Year joined" },
          { quote: "An alumnus on where JCIN UNILAG took them after graduation.", name: "Alumni name", detail: "Role · Class of" }
        ];
      }
      return t.map(function (x) {
        var av = x.photo ? '<img class="av" src="' + esc(x.photo) + '" alt="" style="object-fit:cover">' : '<div class="av"></div>';
        return '<figure class="t"><q>' + esc(x.quote) + '</q><figcaption class="who">' + av + "<div><b>" + esc(x.name) + "</b><span>" + esc(x.detail) + "</span></div></figcaption></figure>";
      }).join("");
    },
    testimonialsNote: function () {
      return ((S.testimonials || []).length || LIVE) ? "" : '<p>Testimonials ' + TBC + " from Membership &amp; Growth. These are sample layouts only.</p>";
    },
    partners: function () {
      var p = S.partners || [];
      if (!p.length) {
        var out = "";
        for (var i = 0; i < 6; i++) out += "<div>Partner logo</div>";
        return out;
      }
      return p.map(function (x) {
        var inner = x.logo ? '<img src="' + esc(x.logo) + '" alt="' + esc(x.name) + '">' : esc(x.name);
        return '<div class="partner-logo">' + (x.url ? '<a href="' + esc(x.url) + '">' + inner + "</a>" : inner) + "</div>";
      }).join("");
    },
    partnersNote: function () {
      return (S.partners || []).length ? "Organisations we've worked with" : "Organisations we've worked with " + TBC;
    },
    milestones: function () {
      var m = S.milestones || [];
      if (!m.length && LIVE) return "";
      if (!m.length) return '<div class="item"><b>Founded ' + val(S.foundedYear) + '</b><span>Milestones from our history ' + TBC + "</span></div>";
      return m.map(function (x) { return '<div class="item"><b>' + esc(x.year) + "</b><span>" + esc(x.text) + "</span></div>"; }).join("");
    },
    founded: function () { return val(S.foundedYear); },
    statsYear: function () { return esc(S.statsYear || ""); },
    impactReport: function () {
      return '<a href="impact-report.html" class="link">Read the ' + esc(S.statsYear) + " Impact Report →</a>";
    },
    recruitWindow: function () { return val((S.recruitment || {}).window); },
    inductionDate: function () { return val((S.recruitment || {}).inductionDate); },
    nextWindow: function () { return val((S.recruitment || {}).nextWindow); },
    dues: function () { return val((S.recruitment || {}).dues); },
    applyButton: function () { return joinBtn("btn-white", "Apply to join"); },
    applyButtonBlue: function () { return joinBtn("btn-blue", "Apply now"); },
    waitlistLink: function () {
      var w = (S.links || {}).waitlist;
      return w ? '<a href="' + esc(w) + '" class="link" target="_blank" rel="noopener">Join the WhatsApp group for the next batch</a>' : '<a href="contact.html?topic=membership" class="link">Register your interest</a>';
    },
    email: function () {
      var e = (S.contact || {}).email;
      return e ? '<a href="mailto:' + esc(e) + '">' + esc(e) + "</a>" : TBC;
    },
    phone: function () { return val((S.contact || {}).phone); },
    projectsEmail: function () {
      var e = (S.contact || {}).projectsEmail;
      return e ? '<a href="mailto:' + esc(e) + '">' + esc(e) + "</a>" : TBC;
    },
    address: function () { return esc((S.contact || {}).address || ""); },
    pastPresidents: function () {
      var list = S.pastPresidents || [];
      if (!list.length) return '<p style="color:var(--grey)">List ' + TBC + "</p>";
      return '<div class="pp-track">' + list.map(function (p) {
        var face = p.photo ? '<img class="pp-photo" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy" draggable="false">'
                           : '<div class="pp-photo hs-empty" aria-hidden="true">' + initials(p.name) + "</div>";
        return '<div class="pp">' + face + '<div class="pp-year">' + val(p.year) + "</div><b>" + esc(p.name) + "</b>" +
          (p.theme ? "<span>“" + esc(p.theme) + "”</span>" : "") + "</div>";
      }).join("") + "</div>";
    },
    socialsList: function () {
      return (S.socials || []).map(function (s) { return linkOr(s.url, s.name); }).filter(Boolean).join(" &nbsp;·&nbsp; ");
    }
  };
  document.querySelectorAll("[data-render]").forEach(function (el) {
    var fn = R[el.getAttribute("data-render")];
    if (fn) el.innerHTML = fn();
  });
  // Live site: drop blocks whose content hasn't come in yet
  if (LIVE) {
    if (!(S.milestones || []).length) document.querySelectorAll('[data-render="milestones"]').forEach(function (el) { el.parentNode.remove(); });
    if (!S.foundedYear) document.querySelectorAll('[data-render="founded"]').forEach(function (el) { el.parentNode.remove(); });
  }
  // Live site with no testimonials yet: drop those sections entirely
  if (LIVE && !(S.testimonials || []).length) {
    document.querySelectorAll('[data-render="testimonials"]').forEach(function (el) {
      var sec = el.closest("section"); if (sec) sec.remove();
    });
  }


  /* ---------- Leadership page (tabs by board year) ---------- */
  function portrait(p) {
    return p && p.photo
      ? '<img class="portrait" src="' + esc(p.photo) + '" alt="' + esc(p.name || p.title) + '">'
      : '<div class="portrait portrait-empty" aria-hidden="true">' + initials(p && p.name) + "</div>";
  }
  function person(p) {
    if (!p) return "";
    return '<figure class="bd" id="p-' + esc(p.id) + '">' + portrait(p) + "<figcaption><b>" + nameOr(p) + "</b><span>" + esc(p.title) + "</span>" +
      (p.linkedin ? '<a class="link" href="' + esc(p.linkedin) + '">LinkedIn</a>' : "") + "</figcaption></figure>";
  }
  function renderBoard(year) {
    var B = (S.boards || {})[year] || {};
    var people = B.people || [];
    var get = function (id) { return people.filter(function (x) { return x.id === id; })[0]; };
    var boardEl = document.getElementById("board-panel");
    var structEl = document.getElementById("structure-body");
    if (!boardEl) return;

    document.querySelectorAll("[data-year-label]").forEach(function (el) { el.textContent = year; });

    if (!people.length) {
      boardEl.innerHTML = '<h2 class="bp-title">' + esc(year) + ' Board of Directors</h2><p class="bp-empty">This board list is coming soon. ' + TBC + "</p>";
      if (structEl) structEl.innerHTML = '<p class="bp-empty">Structure for ' + esc(year) + " coming soon.</p>";
      return;
    }

    // ---- Board panel: president alone, then everyone else in rows ----
    var lt = B.leadershipTier || {};
    var pres = get(lt.lead || "president");
    var rest = people.filter(function (x) { return x !== pres; });
    boardEl.innerHTML =
      '<h2 class="bp-title">' + esc(year) + " Board of Directors</h2>" +
      (B.theme ? '<div class="bp-theme"><span>' + esc(B.theme) + "</span>" + (B.themeLine ? "<em>" + esc(B.themeLine) + "</em>" : "") + "</div>" : "") +
      '<div class="bp-pres">' + person(pres) + "</div>" +
      '<div class="bp-grid">' + rest.map(person).join("") + "</div>";

    // ---- Structure: leadership tier + numbered office panels ----
    if (!structEl) return;
    if (!(B.offices || []).length) {
      structEl.innerHTML = '<p class="bp-empty">The organisational structure is shown for the current board. Select ' + esc(S.currentBoard || "the current year") + " above to see it.</p>";
      return;
    }
    var tier = "";
    if (lt.lead) {
      var L = get(lt.lead);
      tier = '<div class="tier-head"><div class="eyebrow" style="color:var(--blue)">Leadership tier</div>' +
        "<h2>The executive <strong>above the directorates</strong></h2><p>" + esc(lt.intro || "") + "</p></div>" +
        '<div class="tier-row">' +
          '<a class="tcard lead" href="#p-' + esc(L.id) + '"><span class="badge">Leads the board</span>' + avatar(L, "md") + "<b>" + (L.name ? esc(L.name) : "Name TBC") + "</b><span>" + esc(L.title) + "</span></a>" +
          (lt.others || []).map(function (id) {
            var x = get(id); if (!x) return "";
            return '<a class="tcard" href="#p-' + esc(x.id) + '">' + avatar(x, "md") + "<b>" + (x.name ? esc(x.name) : "Name TBC") + "</b><span>" + esc(x.title) + "</span></a>";
          }).join("") +
        "</div>";
    }
    var offices = (B.offices || []).map(function (o, i) {
      var count = (o.units || []).reduce(function (n, u) { return n + 1 + (u.team || []).length; }, 0);
      var lead = o.lead ? get(o.lead) : null;
      return '<div class="office' + (o.tbc ? " tbc-office" : "") + '">' +
        '<div class="office-head"><h3><span class="num">' + ("0" + (i + 1)).slice(-2) + "</span>" + esc(o.name) + (o.tbc ? " " + TBC : "") + "</h3>" + (count ? '<span class="chip">' + count + (count === 1 ? " person" : " people") + "</span>" : "") + "</div>" +
        (o.description ? '<p class="office-desc">' + esc(o.description) + "</p>" : "") +
        (lead ? '<div class="office-lead"><span class="mini-label">Supervised by</span>' + mini(lead) + "</div>" : "") +
        (!(o.units || []).length ? '<div class="unit"><div class="unit-row"><div class="ucard ghost">Directorates under this office ' + TBC + "</div></div></div>" : "") +
        (o.units || []).map(function (u) {
          var d = get(u.director);
          var team = (u.team || []);
          return '<div class="unit"><div class="unit-label">' + esc(u.name) + "</div>" + (u.description ? '<p class="unit-desc">' + esc(u.description) + "</p>" : "") +
            '<div class="unit-row">' +
              '<div class="ucard lead">' + avatar(d || {}, "sm") + '<div><span class="mini-label">' + (u.leadLabel || (d && /^chair/i.test(d.title) ? "Chair" : d && /director/i.test(d.title) ? "Director" : "Lead")) + '</span><b>' + (d && d.name ? esc(d.name) : "Name TBC") + "</b><em>" + esc(d ? d.title : "") + "</em></div></div>" +
              (team.length ? team.map(function (t) {
                var o2 = typeof t === "string" ? { name: t, role: "Member" } : t;
                if (!o2.photo) { var match = people.filter(function (x) { return x.name === o2.name; })[0]; if (match && match.photo) o2 = Object.assign({}, o2, { photo: match.photo }); }
                return '<div class="ucard' + (o2.label ? " lead" : "") + '">' + avatar(o2, "sm") + "<div>" + (o2.label ? '<span class="mini-label">' + esc(o2.label) + "</span>" : "") + "<b>" + esc(o2.name) + "</b><em>" + esc(o2.role || "Member") + "</em></div></div>";
              }).join("") : ((u.solo || LIVE) ? "" : '<div class="ucard ghost">Team members ' + TBC + "</div>")) +
            "</div></div>";
        }).join("") +
      "</div>";
    }).join("");
    structEl.innerHTML = tier +
      '<div class="tier-head" style="margin-top:72px"><div class="eyebrow" style="color:var(--blue)">Directorates</div><h2>' + (B.offices || []).length +
      " offices, <strong>one LO</strong></h2><p>Each office lists who supervises it, then each directorate's director and team.</p></div>" + offices +
      '<div class="org-foot"><b>Project Chairs &amp; Co-chairs</b> lead individual projects under their directors. <b>Members</b> serve in directorates, committees and project teams.</div>';
  }
  function mini(p) {
    return '<a class="ucard" href="#p-' + esc(p.id) + '">' + avatar(p, "sm") + "<div><b>" + (p.name ? esc(p.name) : "Name TBC") + "</b><em>" + esc(p.title) + "</em></div></a>";
  }
  var tabs = document.getElementById("year-tabs");
  if (tabs && S.boards) {
    var years = Object.keys(S.boards);
    var current = S.currentBoard || years[0];
    tabs.innerHTML = years.map(function (y) {
      return '<button type="button" role="tab" data-year="' + esc(y) + '" aria-selected="' + (y === current) + '">' + esc(y) + "</button>";
    }).join("");
    tabs.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-year]"); if (!b) return;
      tabs.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === b ? "true" : "false"); });
      renderBoard(b.getAttribute("data-year"));
    });
    renderBoard(current);
  }


  /* ---------- Projects page ---------- */
  var catColor = { "Education": "var(--blue)", "Health": "#3E9F9F", "Community": "var(--navy)", "Membership & Experience": "#5B6FA8", "Legacy": "#B8920B" };
  function projCard(p) {
        var img = p.photo
          ? '<div class="pc-img" style="background-image:url(' + esc(p.photo) + ')"></div>'
          : '<div class="pc-img pc-empty" style="--c:' + (catColor[p.category] || "var(--blue)") + '">' + (LIVE ? "" : "<span>Photos " + TBC + "</span>") + "</div>";
        return '<article class="pc">' + img + '<div class="pc-body"><div class="pc-meta"><span class="pc-cat" style="--c:' + (catColor[p.category] || "var(--blue)") + '">' + esc(p.category) + "</span><span>" + esc(p.date || p.year) + "</span></div>" +
          "<h3>" + esc(p.name) + "</h3><p>" + esc(p.summary) + "</p>" +
          (p.stat ? '<div class="pc-stat"><b>' + esc(p.stat) + "</b><span>" + esc(p.statLabel) + "</span></div>" : "") +
          (p.chairs ? '<div class="pc-chairs">Led by ' + esc(p.chairs) + "</div>" : "") + "</div></article>";
      }
  var projGrid = document.getElementById("project-grid");
  var projFilters = document.getElementById("project-filters");
  if (projGrid && S.projects) {
    var cats = ["All"].concat(S.projects.map(function (p) { return p.category; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
    function drawProjects(cat) {
      var list = S.projects.filter(function (p) { return cat === "All" || p.category === cat; });
      projGrid.innerHTML = list.map(projCard).join("");
    }
    if (projFilters) {
      projFilters.innerHTML = cats.map(function (c, i) { return '<button type="button" aria-pressed="' + (i === 0) + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>"; }).join("");
      projFilters.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-cat]"); if (!b) return;
        projFilters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        drawProjects(b.getAttribute("data-cat"));
      });
    }
    drawProjects("All");
  }
  var upEl = document.getElementById("upcoming-projects");
  if (upEl && S.upcomingProjects) {
    upEl.innerHTML = S.upcomingProjects.map(function (g) {
      return '<div class="up-col"><div class="up-cat" style="--c:' + (catColor[g.category] || "var(--blue)") + '">' + esc(g.category) + "</div><ul>" +
        g.names.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }


  /* ---------- Past Presidents: left-to-right timeline that glides on its own ---------- */
  (function () {
    var rail = document.querySelector(".pp-rail"), track = rail && rail.querySelector(".pp-track");
    if (!track) return;
    var controls = document.querySelector(".pp-controls");
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function fits() { return track.scrollWidth <= rail.clientWidth + 4; }
    if (fits()) { rail.classList.add("pp-static"); return; }
    if (controls) controls.hidden = false;
    // repeat the list once so the timeline can loop without a jump
    var originals = [].slice.call(track.children);
    originals.forEach(function (n) { var c = n.cloneNode(true); c.setAttribute("aria-hidden", "true"); track.appendChild(c); });
    var loopAt = function () { return track.scrollWidth / 2; };
    var down = false, startX = 0, startLeft = 0;
    var paused = false, resumeAt = 0, last = 0, speed = 28, pos = rail.scrollLeft; // speed in pixels per second
    function tick(t) {
      if (last && !paused && !still && t > resumeAt && !down) {
        if (Math.abs(rail.scrollLeft - pos) > 2) pos = rail.scrollLeft; // someone scrolled by hand
        pos += speed * (t - last) / 1000;
        if (pos >= loopAt()) pos -= loopAt();
        rail.scrollLeft = pos;
      }
      last = t; requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    function hold(ms) { resumeAt = performance.now() + (ms || 3000); }
    rail.addEventListener("mouseenter", function () { paused = true; });
    rail.addEventListener("mouseleave", function () { paused = false; });
    rail.addEventListener("focusin", function () { paused = true; });
    rail.addEventListener("focusout", function () { paused = false; });
    rail.addEventListener("touchstart", function () { hold(4000); }, { passive: true });
    rail.addEventListener("wheel", function () { hold(3000); }, { passive: true });
    // drag with a mouse
    startX = 0; startLeft = 0;
    rail.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; startX = e.clientX; startLeft = rail.scrollLeft; rail.classList.add("dragging"); });
    window.addEventListener("pointermove", function (e) { if (!down) return; rail.scrollLeft = startLeft - (e.clientX - startX); });
    window.addEventListener("pointerup", function () { if (!down) return; down = false; rail.classList.remove("dragging"); hold(2500); });
    rail.addEventListener("scroll", function () {
      if (rail.scrollLeft >= loopAt()) rail.scrollLeft -= loopAt();
      else if (rail.scrollLeft <= 0 && (down || performance.now() < resumeAt)) rail.scrollLeft += loopAt();
    });
    if (controls) controls.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pp]"); if (!b) return;
      var card = track.children[0].getBoundingClientRect().width + 28;
      if (b.getAttribute("data-pp") === "-1" && rail.scrollLeft < card * 2) rail.scrollLeft += loopAt();
      rail.scrollBy({ left: Number(b.getAttribute("data-pp")) * card * 2, behavior: "smooth" });
      hold(4000);
    });
  })();

  /* ---------- Flyer rows + full-size viewer (events page) ---------- */
  (function () {
    document.querySelectorAll("[data-scroll]").forEach(function (b) {
      b.addEventListener("click", function () {
        var row = b.closest(".hl-block").querySelector(".fl-row");
        row.scrollBy({ left: Number(b.getAttribute("data-scroll")) * row.clientWidth * 0.8, behavior: "smooth" });
      });
    });
    var lb = document.getElementById("lightbox");
    var links = [].slice.call(document.querySelectorAll("[data-lb]"));
    if (!lb || !links.length || typeof lb.showModal !== "function") return;
    var img = lb.querySelector("img"), count = lb.querySelector(".lb-count"), i = 0;
    function show(n) {
      i = (n + links.length) % links.length;
      img.src = links[i].getAttribute("href");
      img.alt = links[i].querySelector("img").alt;
      count.textContent = (i + 1) + " / " + links.length;
    }
    links.forEach(function (a, n) { a.addEventListener("click", function (e) { e.preventDefault(); show(n); lb.showModal(); }); });
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.closest("[data-lb-close]")) lb.close();
      var st = e.target.closest("[data-lb-step]"); if (st) show(i + Number(st.getAttribute("data-lb-step")));
    });
    lb.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") show(i + 1); if (e.key === "ArrowLeft") show(i - 1); });
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  })();

  /* Join buttons: application form while recruitment is open, otherwise the WhatsApp waiting list */
  function joinBtn(cls, applyLabel) {
    var r = S.recruitment || {}, L = S.links || {};
    if (r.isOpen && L.application) return '<a href="' + esc(L.application) + '" class="btn ' + cls + '">' + applyLabel + "</a>";
    if (L.waitlist) return '<a href="' + esc(L.waitlist) + '" class="btn ' + cls + '" target="_blank" rel="noopener">Join the waiting list</a>';
    return '<a href="contact.html?topic=membership" class="btn ' + cls + '">Register your interest</a>';
  }

  /* ---------- Area of Opportunity pages ---------- */
  var areaEl = document.getElementById("area-page");
  if (areaEl && S.areas) {
    var key = areaEl.getAttribute("data-area"), A = S.areas[key];
    var board = ((S.boards || {})[S.currentBoard || ""] || {}).people || [];
    if (!board.length) { for (var yk in (S.boards || {})) { if ((S.boards[yk].people || []).length) { board = S.boards[yk].people; break; } } }
    var person = function (id) { return board.filter(function (x) { return x.id === id; })[0]; };
    var askUrl = function (o) {
      return o.url || ("contact.html?topic=area&subject=" + encodeURIComponent("Interested in: " + o.ask) + "&area=" + encodeURIComponent(A.title));
    };
    var offer = (A.offer || []).map(function (o) {
      return '<article class="ao-card"><div class="ao-when">' + esc(o.when) + "</div><h3>" + esc(o.name) + "</h3><p>" + esc(o.text) + "</p>" +
        '<a class="btn btn-blue btn-sm" href="' + esc(askUrl(o)) + '">' + (o.url ? "Find out more" : "I'm interested") + "</a></article>";
    }).join("");
    var howTo = A.joinOnly ? '<p class="ao-join"><a href="join.html" class="btn btn-blue">How to join JCIN UNILAG</a></p>' : "";
    var record = (A.record || []).map(function (r) {
      return '<div class="stat"><div class="num">' + esc(r.stat) + "</div><p>" + esc(r.text) + "</p></div>";
    }).join("");
    var projs = (A.projects || []).map(function (n) { return (S.projects || []).filter(function (p) { return p.name === n; })[0]; }).filter(Boolean);
    var planned = A.planned ? '<div class="ao-planned"><h3>Planned for ' + esc(S.currentBoard || "2026/27") + '</h3><ul>' + A.planned.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>" : "";
    var contacts = (A.contacts || []).map(person).filter(Boolean).map(function (p) {
      var img = p.photo ? roundImg(p.photo, "", p.name) : '<span class="ao-ini">' + esc(p.name.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("")) + "</span>";
      return '<a class="ao-person" href="leadership.html#' + esc(p.id) + '">' + img + "<b>" + esc(p.name) + "</b><span>" + esc(p.title) + "</span></a>";
    }).join("");
    var others = Object.keys(S.areas).filter(function (k) { return k !== key; }).map(function (k) {
      var o = S.areas[k];
      return '<a class="ao-other" href="' + esc(o.page) + '"><img src="' + esc(o.photo) + '" alt="" loading="lazy"><span><small>' + esc(o.n) + "</small>" + esc(o.title) + "</span></a>";
    }).join("");
    areaEl.innerHTML =
      '<section class="page-hero ao-hero"><img class="ripple" src="assets/ripple-arcs.svg" alt=""><div class="wrap ao-hero-grid"><div class="inner">' +
        '<div class="eyebrow page-label">What we do · Area ' + esc(A.n) + "</div><h1>" + esc(A.title) + '</h1><div class="hero-bar"></div><p>' + esc(A.lead) + "</p>" +
        '<nav class="subnav" aria-label="On this page"><a href="#offer">' + (A.joinOnly ? "Get involved" : "On offer this year") + '</a><a href="#record">What we did</a><a href="#contacts">Who to talk to</a></nav>' +
      '</div><img class="ao-hero-img" src="' + esc(A.photo) + '" alt=""></div></section>' +
      '<section id="offer"><div class="wrap"><div class="sec-head"><div class="eyebrow" style="color:var(--blue)">' + esc(A.short) + '</div><h2>' + (A.joinOnly ? "Get <strong>involved</strong>" : "On offer <strong>this year</strong>") + '</h2><p>' + esc(A.intro) + "</p></div>" +
        (offer ? '<div class="ao-grid">' + offer + "</div>" : "") + howTo + planned +
        (A.partnerNote ? '<div class="notice ao-notice"><div><b>For employers and organisations</b><p>' + esc(A.partnerNote) + '</p></div><a href="partner.html" class="btn btn-blue">Partner with us</a></div>' : "") +
      "</div></section>" +
      '<section id="record" class="alt"><div class="wrap"><div class="sec-head"><div class="eyebrow" style="color:var(--blue)">' + esc(S.statsYear || "2025/26") + ' track record</div><h2>What we <strong>did last year</strong></h2></div>' +
        '<div class="stats stats-4 ao-stats">' + record + "</div>" +
        (projs.length ? '<div class="pc-grid ao-projects">' + projs.map(projCard).join("") + "</div>" : "") +
        '<p class="ao-more"><a class="link" href="projects.html">See all our projects →</a> &nbsp; <a class="link" href="impact-report.html">Read the Impact Report →</a></p>' +
      "</div></section>" +
      (contacts ? '<section id="contacts"><div class="wrap"><div class="sec-head"><div class="eyebrow" style="color:var(--blue)">Who to talk to</div><h2>The people <strong>behind it</strong></h2><p>These board members lead this area this year. Message us through the buttons above, or find them at the next General Assembly.</p></div><div class="ao-people">' + contacts + "</div></div></section>" : "") +
      '<section class="alt"><div class="wrap"><div class="sec-head"><div class="eyebrow" style="color:var(--blue)">Four Areas of Opportunity</div><h2>Explore the <strong>other areas</strong></h2></div><div class="ao-others">' + others + "</div></div></section>";
    document.title = A.title + " | JCIN UNILAG";
  }

  /* ---------- Forms ---------- */
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var key = form.getAttribute("data-form");
    var endpoint = (S.forms || {})[key];
    var status = form.querySelector(".form-status");
    function show(cls, msg) { status.className = "form-status show " + cls; status.textContent = msg; }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!endpoint) {
        show("warn", "This form isn't connected yet. Once it's live, your message will go straight to the right team.");
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error();
          form.reset();
          show("ok", "Thank you. Your message has been sent and the team will reply within 3 working days.");
        })
        .catch(function () {
          var e = (S.contact || {}).email;
          show("err", "Sorry, something went wrong." + (e ? " Please email us at " + e + "." : " Please try again later."));
        })
        .then(function () { btn.disabled = false; });
    });
  });

  /* ---------- Contact form: prefill when coming from the Join page ---------- */
  var qs = new URLSearchParams(location.search);
  if (qs.get("topic") === "area") {
    var subjA = document.querySelector('form [name="subject"]');
    if (subjA && !subjA.value) subjA.value = qs.get("subject") || "";
    var whoA = document.querySelector('form [name="who"]');
    if (whoA) whoA.value = "Current member";
    var msgA = document.querySelector('form [name="message"]');
    if (msgA && !msgA.value) msgA.placeholder = "Your name, faculty and level, and what you'd like from " + (qs.get("area") || "this programme") + ".";
  }
  if (/[?&]topic=membership/.test(location.search)) {
    var subj = document.querySelector('form [name="subject"]');
    if (subj && !subj.value) subj.value = "I'd like to join JCIN UNILAG";
    var who = document.querySelector('form [name="who"]');
    if (who) who.value = "UNILAG student";
    var msg = document.querySelector('form [name="message"]');
    if (msg && !msg.value) msg.placeholder = "Your name, faculty, department and level, and what you'd like to get involved in.";
  }
})();
