/*
  Renders the page from window.SITE (js/config.js).
  No frameworks, no build step.
*/
(function () {
  "use strict";

  var site = window.SITE;
  if (!site) return;

  // Small helper: create an element with attributes and children.
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === "text") node.textContent = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(child);
    });
    return node;
  }

  function hasItems(list) {
    return Array.isArray(list) && list.length > 0;
  }

  /* ---------- Intro ---------- */
  function renderIntro() {
    var meta = [site.role, site.location].filter(Boolean).join(", ");

    var links = (site.links || []).map(function (link) {
      return el("li", {}, [
        el("a", { href: link.url, rel: "me noopener", target: "_blank", text: link.label }),
      ]);
    });

    var emailItem = null;
    if (site.email) {
      var copyBtn = el("button", {
        type: "button",
        class: "copy",
        "aria-label": "Copy email address",
        text: "Copy",
      });
      copyBtn.addEventListener("click", function () { copyEmail(copyBtn); });

      emailItem = el("li", { class: "email" }, [
        el("a", { href: "mailto:" + site.email, text: site.email }),
        copyBtn,
      ]);
    }

    return el("section", { class: "intro", "aria-labelledby": "name" }, [
      el("h1", { id: "name", class: "name", text: site.name }),
      meta ? el("p", { class: "meta", text: meta }) : null,
      site.intro ? el("p", { class: "lede", text: site.intro }) : null,
      el("ul", { class: "links" }, links.concat([emailItem])),
    ]);
  }

  /* ---------- Section shell: heading on the left, content on the right ---------- */
  function section(id, heading, body) {
    return el("section", { class: "section", id: id, "aria-labelledby": id + "-h" }, [
      el("h2", { id: id + "-h", class: "section-h", text: heading }),
      el("div", { class: "section-body" }, body),
    ]);
  }

  /* ---------- About ---------- */
  function renderAbout() {
    if (!hasItems(site.about) && !hasItems(site.skills)) return null;

    var paras = (site.about || []).map(function (text) {
      return el("p", { class: "prose", text: text });
    });

    var skills = null;
    if (hasItems(site.skills)) {
      skills = el("dl", { class: "skills" }, [].concat.apply([], site.skills.map(function (s) {
        return [
          el("dt", { text: s.group }),
          el("dd", { text: s.items.join(", ") }),
        ];
      })));
    }

    return section("about", "About", paras.concat([skills]));
  }

  /* ---------- Timeline (experience, education, certifications) ---------- */
  function dateRange(item) {
    if (item.date) return item.date;
    return [item.start, item.end || "Present"].filter(Boolean).join(" – ");
  }

  function renderTimeline(id, heading, items) {
    if (!hasItems(items)) return null;

    var rows = items.map(function (item) {
      var org = [item.org, item.kind].filter(Boolean).join(", ");
      return el("li", { class: "entry" }, [
        el("p", { class: "entry-date", text: dateRange(item) }),
        el("div", { class: "entry-main" }, [
          el("h3", { class: "entry-title", text: item.title }),
          org ? el("p", { class: "entry-org", text: org }) : null,
          item.note ? el("p", { class: "entry-note", text: item.note }) : null,
        ]),
      ]);
    });

    return section(id, heading, [el("ol", { class: "timeline" }, rows)]);
  }

  /* ---------- Projects ---------- */
  // Accepts "owner/name" or a full GitHub URL; returns "owner/name" or "".
  function repoPath(repo) {
    if (!repo) return "";
    var m = String(repo).match(/(?:github\.com\/)?([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/);
    return m ? m[1] : "";
  }

  function renderProjects() {
    if (!hasItems(site.projects)) return null;

    var rows = site.projects.map(function (p) {
      var repo = repoPath(p.repo);
      var links = [];
      if (p.demo) links.push(el("li", {}, [el("a", { href: p.demo, target: "_blank", rel: "noopener", text: "Live demo" })]));
      if (repo)   links.push(el("li", {}, [el("a", { href: "https://github.com/" + repo, target: "_blank", rel: "noopener", text: "Code on GitHub" })]));

      var updated = el("span", { class: "project-updated" });

      var row = el("li", { class: "entry project" }, [
        el("p", { class: "entry-date", text: dateRange(p) }),
        el("div", { class: "entry-main" }, [
          el("h3", { class: "entry-title project-title", text: p.title }),
          p.context ? el("p", { class: "entry-org", text: p.context }) : null,
          p.description ? el("p", { class: "entry-note", text: p.description }) : null,
          hasItems(p.tech) ? el("p", { class: "project-tech" }, [
            document.createTextNode(p.tech.join(", ")),
            updated,
          ]) : updated,
          links.length ? el("ul", { class: "project-links" }, links) : null,
        ]),
      ]);

      if (repo) addRepoInfo(repo, updated);
      return row;
    });

    return section("projects", "Projects", [el("ol", { class: "timeline" }, rows)]);
  }

  // Progressive enhancement: the project shows without this; if GitHub answers,
  // we add "Updated <date>". Results are cached for the visit to save API calls
  // (GitHub allows 60 unauthenticated requests per hour per visitor).
  function addRepoInfo(repo, target) {
    var key = "gh:" + repo;
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(key)); } catch (e) { /* storage unavailable */ }

    var show = function (data) {
      if (!data || !data.pushed_at) return;
      var date = new Date(data.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      target.textContent = (target.previousSibling ? ". " : "") + "Updated " + date;
    };

    if (cached) return show(cached);

    fetch("https://api.github.com/repos/" + repo, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data) return;
        var slim = { pushed_at: data.pushed_at };
        try { sessionStorage.setItem(key, JSON.stringify(slim)); } catch (e) { /* ignore */ }
        show(slim);
      })
      .catch(function () { /* offline or rate-limited: leave as is */ });
  }

  /* ---------- Navigation ----------
     Desktop: a side index in the left column. The section you're reading is
              shown large (it doubles as the heading); the others are small links.
     Phones:  a floating bar at the bottom, within thumb reach.
     Both are built from the same list and highlight the same section.      */
  function navList(items, cls) {
    return el("ul", { class: cls }, items.map(function (s) {
      return el("li", {}, [el("a", { href: "#" + s.id, text: s.label })]);
    }));
  }

  function renderIndex(items) {
    return el("nav", { class: "index", "aria-label": "Sections" }, [navList(items, "index-list")]);
  }

  function renderDock(items) {
    return el("nav", { class: "dock", "aria-label": "Sections" }, [navList(items, "dock-list")]);
  }

  function initNav(items) {
    var links = document.querySelectorAll(".index a, .dock a");
    var current;
    var pinned = null;   // set by a click, cleared when the visitor scrolls themselves
    var ticking = false;

    // Current section = the last one whose top has passed 40% of the screen.
    // At the very bottom of the page, the last section wins.
    function update() {
      ticking = false;
      var id = null;
      var line = window.innerHeight * 0.4;
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      items.forEach(function (s) {
        if (s.node.getBoundingClientRect().top <= line) id = s.id;
      });
      if (atBottom && id) id = items[items.length - 1].id;
      if (pinned) id = pinned;
      if (id === current) return;
      current = id;
      links.forEach(function (a) {
        if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);

    // A clicked section stays highlighted even if it can't reach the top of
    // the screen (sections near the end of the page).
    document.querySelectorAll(".index, .dock").forEach(function (nav) {
      nav.addEventListener("click", function (e) {
        var a = e.target.closest("a");
        if (!a) return;
        pinned = a.getAttribute("href").slice(1);
        update();
      });
    });
    ["wheel", "touchstart", "keydown"].forEach(function (type) {
      window.addEventListener(type, function () {
        if (pinned) { pinned = null; requestAnimationFrame(update); }
      }, { passive: true });
    });

    update();
  }

  /* ---------- Copy email ---------- */
  function copyEmail(button) {
    var done = function () {
      button.textContent = "Copied";
      button.classList.add("is-done");
      setTimeout(function () {
        button.textContent = "Copy";
        button.classList.remove("is-done");
      }, 1600);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(site.email).then(done, fallback);
    } else {
      fallback();
    }

    function fallback() {
      var field = el("textarea", { "aria-hidden": "true" });
      field.value = site.email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try { document.execCommand("copy"); done(); } catch (e) { /* mailto link still works */ }
      document.body.removeChild(field);
    }
  }

  /* ---------- Footer ---------- */
  function renderFooter() {
    return el("footer", { class: "footer" }, [
      el("p", { text: "© " + new Date().getFullYear() + " " + site.name }),
    ]);
  }

  /* ---------- Mount ---------- */
  var app = document.getElementById("app");

  var sections = [
    renderAbout(),
    renderProjects(),
    renderTimeline("experience", "Experience", site.experience),
    renderTimeline("education", "Education", site.education),
    renderTimeline("certifications", "Certifications", site.certifications),
  ].filter(Boolean);

  var navItems = sections.map(function (node) {
    return { id: node.id, label: node.querySelector(".section-h").textContent, node: node };
  });

  // The phone bar has room for four; Certifications is left out of it.
  var dockItems = navItems.filter(function (s) { return s.id !== "certifications"; });

  app.replaceChildren(
    renderIntro(),
    el("div", { class: "content" }, [
      renderIndex(navItems),
      el("div", { class: "sections" }, sections),
    ])
  );

  document.body.appendChild(renderFooter());
  document.body.appendChild(renderDock(dockItems));
  initNav(navItems);
  document.title = site.name + (site.role ? ", " + site.role : "");
})();
