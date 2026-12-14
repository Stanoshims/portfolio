/* Renders project and course-presentation lists from content.json
   and opens a lightbox to step through slide screenshots. */
(function () {
  const roots = {
    projects: document.querySelector("[data-render='projects']"),
    presentations: document.querySelector("[data-render='presentations']"),
    research: document.querySelector("[data-render='research']"),
    featuredProjects: document.querySelector("[data-render='featured-projects']"),
    featuredPresentations: document.querySelector("[data-render='featured-presentations']"),
    featuredResearch: document.querySelector("[data-render='featured-research']")
  };

  const needsData = Object.values(roots).some(Boolean);
  if (!needsData) return;

  fetch(document.currentScript?.dataset.contentUrl || "content.json")
    .then(function (res) {
      if (!res.ok) throw new Error("content.json " + res.status);
      return res.json();
    })
    .then(render)
    .catch(function (err) {
      const host = roots.projects || roots.presentations || roots.research || roots.featuredProjects;
      if (host) {
        host.innerHTML =
          "<p class='note'>Could not load content.json (" +
          err.message +
          "). Open this site with a local server, for example: python3 -m http.server</p>";
      }
    });

  function render(data) {
    const byId = {};
    const research = data.research || [];
    const presentations = roots.presentations?.dataset.collection === "fellowship"
      ? data.fellowshipPresentations || []
      : data.presentations;
    data.projects.forEach(function (item) { byId[item.id] = item; });
    presentations.forEach(function (item) { byId[item.id] = item; });
    research.forEach(function (item) { byId[item.id] = item; });

    const lightbox = createLightbox(byId);

    if (roots.projects) {
      roots.projects.innerHTML = data.projects
        .map(function (item) { return projectTile(item); })
        .join("");
      setupProjectDetail(byId);
    }
    if (roots.presentations) {
      const renderPresentation = roots.presentations.classList.contains("presentation-gallery") ? presentationTile : workCard;
      roots.presentations.innerHTML = presentations
        .slice()
        .reverse()
        .map(renderPresentation)
        .join("");
    }
    if (roots.featuredProjects) {
      roots.featuredProjects.innerHTML = data.projects
        .filter(function (item) { return item.featured; })
        .map(function (item) { return featureCard(item); })
        .join("");
    }
    if (roots.featuredPresentations) {
      roots.featuredPresentations.innerHTML = data.presentations
        .filter(function (item) { return item.featured; })
        .map(function (item) { return featureCard(item); })
        .join("");
    }
    if (roots.research) {
      roots.research.innerHTML = research.length
        ? research.slice().reverse().map(function (item) { return workCard(item); }).join("")
        : "<p class='note'>No outside research yet. Add an entry to the <code>research</code> array in <code>content.json</code>. Include a title, your role, collaborators, a goal, what you produced, and links or poster images if you have them.</p>";
    }
    if (roots.featuredResearch) {
      const featured = research.filter(function (item) { return item.featured; });
      roots.featuredResearch.innerHTML = featured.length
        ? "<div class='section-head' style='margin-top:2.25rem;'><h2>Research</h2><a href='research.html'>All research</a></div><div class='card-grid'>" +
          featured.map(function (item) { return featureCard(item); }).join("") +
          "</div>"
        : "";
    }

    document.addEventListener("click", function (event) {
      const opener = event.target.closest("[data-open]");
      if (!opener) return;
      event.preventDefault();
      lightbox.open(opener.getAttribute("data-open"), 0);
    });

    const hash = location.hash.replace("#", "");
    if (hash && byId[hash] && !(roots.projects && itemPage(byId[hash]) === "projects.html")) {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ block: "start" });
      if (location.search.indexOf("view=1") !== -1) lightbox.open(hash, 0);
    }
  }

  function projectTile(item, openSlides = false) {
    const n = (item.slides || []).length;
    const contents =
        (item.thumb ? "<img src='" + esc(item.thumb) + "' alt='' />" : "") +
        "<span class='project-tile-body'>" +
          (item.type ? "<span class='project-tile-kicker'>" + esc(item.type) + "</span>" : "") +
          "<span class='project-tile-title'>" + esc(item.title) + "</span>" +
          "<span class='project-tile-meta'>" + esc(item.url ? item.summary : n + " slide" + (n === 1 ? "" : "s")) + "</span>" +
        "</span>";
    return item.url
      ? "<a class='project-tile' href='" + esc(item.url) + "'>" + contents + "</a>"
      : "<button class='project-tile' type='button' " + (openSlides ? "data-open" : "data-project") + "='" + esc(item.id) + "'>" + contents + "</button>";
  }

  function presentationTile(item) {
    const bullets = item.bullets || [];
    const metadata = metaLine(item);
    return "<article class='presentation-tile' id='" + esc(item.id) + "'>" +
      projectTile(item, true) +
      "<details class='presentation-details'><summary>Details and links</summary>" +
        (metadata ? "<p class='work-meta'>" + esc(metadata) + "</p>" : "") +
        facts(item) +
        (item.summary ? "<p>" + esc(item.summary) + "</p>" : "") +
        (bullets.length ? "<ul class='summary-list'>" +
          bullets.map(function (bullet) { return "<li>" + esc(bullet) + "</li>"; }).join("") + "</ul>" : "") +
        linkList(item) +
        tags(item) +
      "</details></article>";
  }

  function setupProjectDetail(byId) {
    const gallery = roots.projects;
    const detail = document.querySelector("[data-project-detail]");
    const intro = document.querySelector("[data-project-intro]");
    if (!detail) return;
    let deck = null;

    function show(id, fromHistory) {
      const item = byId[id];
      if (!item || item.url) return;
      gallery.hidden = true;
      if (intro) intro.hidden = true;
      detail.hidden = false;
      detail.innerHTML = projectDetailHtml(item);
      deck = bindDeck(detail, item);
      if (!fromHistory && location.hash !== "#" + id) {
        history.pushState({ project: id }, "", "#" + id);
      }
      detail.scrollIntoView({ block: "start" });
      const back = detail.querySelector("[data-project-back]");
      if (back) back.focus();
    }

    function hide(fromHistory) {
      detail.hidden = true;
      detail.innerHTML = "";
      deck = null;
      gallery.hidden = false;
      if (intro) intro.hidden = false;
      if (!fromHistory && location.hash) {
        history.pushState({}, "", location.pathname + location.search);
      }
    }

    gallery.addEventListener("click", function (event) {
      const tile = event.target.closest("[data-project]");
      if (!tile) return;
      show(tile.getAttribute("data-project"), false);
    });
    detail.addEventListener("click", function (event) {
      if (event.target.closest("[data-project-back]")) hide(false);
    });
    window.addEventListener("hashchange", function () {
      const id = location.hash.replace("#", "");
      if (id && byId[id]) show(id, true);
      else if (!detail.hidden) hide(true);
    });
    document.addEventListener("keydown", function (event) {
      if (detail.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        hide(false);
      } else if (deck && event.key === "ArrowLeft") {
        deck.step(-1);
      } else if (deck && event.key === "ArrowRight") {
        deck.step(1);
      }
    });

    const initial = location.hash.replace("#", "");
    if (initial && byId[initial]) show(initial, true);
  }

  function projectDetailHtml(item) {
    const bullets = item.bullets || [];
    const slides = item.slides || [];
    return (
      "<button class='btn project-back' type='button' data-project-back>All projects</button>" +
      (item.type ? "<p class='work-kicker'>" + esc(item.type) + "</p>" : "") +
      "<h2>" + esc(item.title) + "</h2>" +
      "<p class='work-meta'>" + esc(metaLine(item)) + "</p>" +
      facts(item) +
      (bullets.length
        ? "<ul class='summary-list'>" + bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>"
        : "") +
      linkList(item) +
      tags(item) +
      (slides.length
        ? "<div class='deck'>" +
            "<div class='deck-bar'><span class='deck-count'></span><span class='deck-help'>Arrow keys move between slides</span></div>" +
            "<div class='deck-stage'>" +
              "<button class='lb-nav' type='button' data-deck='-1' aria-label='Previous slide'>‹</button>" +
              "<figure class='deck-slide'><img alt='' /></figure>" +
              "<button class='lb-nav' type='button' data-deck='1' aria-label='Next slide'>›</button>" +
            "</div>" +
          "</div>"
        : "")
    );
  }

  function bindDeck(root, item) {
    const slides = item.slides || [];
    if (!slides.length) return null;
    const img = root.querySelector(".deck-slide img");
    const count = root.querySelector(".deck-count");
    const prev = root.querySelector("[data-deck='-1']");
    const next = root.querySelector("[data-deck='1']");
    let index = 0;
    function show() {
      img.src = slides[index];
      img.alt = item.title + ", slide " + (index + 1) + " of " + slides.length;
      count.textContent = (index + 1) + " / " + slides.length;
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    }
    function step(dir) {
      const nextIndex = index + dir;
      if (nextIndex < 0 || nextIndex >= slides.length) return;
      index = nextIndex;
      show();
    }
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    show();
    return { step: step };
  }

  function workCard(item) {
    const slides = item.slides || [];
    const n = slides.length;
    let media = "";
    if (item.thumb && n) {
      media =
        "<button class='shot' type='button' data-open='" + esc(item.id) + "'>" +
          "<img src='" + esc(item.thumb) + "' alt='Preview for " + esc(item.title) + "' />" +
          "<span class='shot-caption'>View " + n + " slide" + (n === 1 ? "" : "s") + "</span>" +
        "</button>";
    } else if (item.thumb) {
      media =
        "<div class='shot shot-static'>" +
          "<img src='" + esc(item.thumb) + "' alt='Preview for " + esc(item.title) + "' />" +
        "</div>";
    }
    const bullets = item.bullets || [];
    return (
      "<article class='work-item' id='" + esc(item.id) + "'>" +
        (item.type ? "<p class='work-kicker'>" + esc(item.type) + "</p>" : "") +
        "<div class='" + (media ? "work-grid" : "work-grid work-grid-text") + "'>" +
          media +
          "<div>" +
            "<h2>" + esc(item.title) + "</h2>" +
            "<p class='work-meta'>" + esc(metaLine(item)) + "</p>" +
            facts(item) +
            (bullets.length
              ? "<ul class='summary-list'>" +
                bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") +
                "</ul>"
              : "") +
            linkList(item) +
            tags(item) +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function featureCard(item) {
    const page = itemPage(item);
    const href = page + "#" + item.id;
    const viewHref = page === "projects.html" ? href : page + "?view=1#" + item.id;
    return (
      "<article class='card'>" +
        "<a class='card-thumb' href='" + esc(viewHref) + "'>" +
          "<img src='" + esc(item.thumb) + "' alt='Title slide for " + esc(item.title) + "' />" +
        "</a>" +
        "<div class='card-body'>" +
          "<h3><a href='" + esc(href) + "'>" + esc(item.title) + "</a></h3>" +
          "<p class='card-meta'>" + esc(item.type) + " · " + esc(formatDate(item.date)) + "</p>" +
          "<p class='card-desc'>" + esc(item.summary) + "</p>" +
          tags(item) +
        "</div>" +
      "</article>"
    );
  }

  function facts(item) {
    const rows = [];
    if (item.authors && item.authors.length) {
      rows.push(["Authors", item.authors.join(", ")]);
    }
    if (item.role) rows.push(["Role", item.role]);
    if (item.venue) rows.push(["Venue", item.venue]);
    if (item.goal) rows.push(["Goal", item.goal]);
    if (item.deliverable) rows.push(["Deliverable", item.deliverable]);
    if (!rows.length) return "";
    return (
      "<dl class='facts'>" +
      rows.map(function (row) {
        return "<div><dt>" + esc(row[0]) + "</dt><dd>" + esc(row[1]) + "</dd></div>";
      }).join("") +
      "</dl>"
    );
  }

  function itemPage(item) {
    if (item.kind === "research" || (item.type && /research|thesis|publication|lab/i.test(item.type))) {
      return "research.html";
    }
    if (item.type && item.type.indexOf("Project") !== -1) return "projects.html";
    return "presentations.html";
  }

  function linkList(item) {
    const links = item.slideSource ? [item.slideSource, ...(item.links || [])] : item.links;
    if (!links || !links.length) return "";
    return (
      "<p class='work-links'>" +
      links.map(function (link) {
        return "<a href='" + esc(link.url) + "'>" + esc(link.label) + "</a>";
      }).join("") +
      "</p>"
    );
  }

  function tags(item) {
    if (!item.tags || !item.tags.length) return "";
    return (
      "<div class='tags'>" +
      item.tags.map(function (t) { return "<span class='tag'>" + esc(t) + "</span>"; }).join("") +
      "</div>"
    );
  }

  function metaLine(item) {
    if (item.authors && item.authors.length) return formatDate(item.date);
    const who = item.collaborators && item.collaborators.length
      ? "with " + item.collaborators.join(", ")
      : "Solo";
    return formatDate(item.date) + " · " + who;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-").map(Number);
    if (parts.length === 3) {
      return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString("en-US", {
        month: "short", day: "numeric", year: "numeric"
      });
    }
    if (parts.length === 2) {
      return new Date(parts[0], parts[1] - 1, 1).toLocaleDateString("en-US", {
        month: "short", year: "numeric"
      });
    }
    return iso;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createLightbox(byId) {
    const root = document.createElement("div");
    root.className = "lightbox";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "lb-title");
    root.setAttribute("aria-hidden", "true");
    root.innerHTML =
      "<div class='lightbox-bar'>" +
        "<h2 class='lightbox-title' id='lb-title'></h2>" +
        "<div class='lightbox-actions'>" +
          "<button class='lb-fullscreen' type='button' hidden>Full screen</button>" +
          "<button class='lb-close' type='button'>Close</button>" +
        "</div>" +
      "</div>" +
      "<div class='lightbox-stage'>" +
        "<button class='lb-nav' type='button' data-dir='-1' aria-label='Previous slide'>‹</button>" +
        "<figure class='lightbox-slide'><img alt='' /></figure>" +
        "<button class='lb-nav' type='button' data-dir='1' aria-label='Next slide'>›</button>" +
      "</div>" +
      "<p class='lightbox-help'><span>Arrow keys move between slides. Escape closes.</span>" +
        "<a class='lb-source' target='_blank' rel='noopener' hidden></a></p>";
    document.body.appendChild(root);

    const titleEl = root.querySelector("#lb-title");
    const img = root.querySelector("img");
    const prev = root.querySelector("[data-dir='-1']");
    const next = root.querySelector("[data-dir='1']");
    const fullscreen = root.querySelector(".lb-fullscreen");
    const source = root.querySelector(".lb-source");
    fullscreen.hidden = !document.fullscreenEnabled || typeof root.requestFullscreen !== "function";
    let current = null;
    let index = 0;
    let lastFocus = null;

    function show() {
      const slides = current.slides || [];
      img.src = slides[index];
      img.alt = current.title + ", slide " + (index + 1) + " of " + slides.length;
      titleEl.innerHTML = esc(current.title) +
        " <span class='lightbox-count'>" + (index + 1) + " / " + slides.length + "</span>";
      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;
    }

    function open(id, start) {
      const item = byId[id];
      if (!item || !item.slides || !item.slides.length) return;
      current = item;
      index = start || 0;
      lastFocus = document.activeElement;
      source.hidden = !item.slideSource;
      if (item.slideSource) {
        source.href = item.slideSource.url;
        source.textContent = item.slideSource.label;
      }
      show();
      root.classList.add("is-open");
      root.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      root.querySelector(".lb-close").focus();
    }

    function close() {
      if (document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
      root.classList.remove("is-open");
      root.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
      img.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function step(dir) {
      if (!current) return;
      const nextIndex = index + dir;
      if (nextIndex < 0 || nextIndex >= current.slides.length) return;
      index = nextIndex;
      show();
    }

    fullscreen.addEventListener("click", function () {
      const action = document.fullscreenElement === root ? document.exitFullscreen() : root.requestFullscreen();
      action.catch(() => {});
    });
    document.addEventListener("fullscreenchange", function () {
      fullscreen.textContent = document.fullscreenElement === root ? "Exit full screen" : "Full screen";
    });
    root.querySelector(".lb-close").addEventListener("click", close);
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    root.addEventListener("click", function (event) {
      if (event.target === root) close();
    });
    document.addEventListener("keydown", function (event) {
      if (!root.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });

    return { open: open };
  }
})();
