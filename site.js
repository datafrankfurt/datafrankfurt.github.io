/* Renders window.SITE (data.js) into the page. No build step. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

  var GLYPHS = {
    network: '<circle class="fill" cx="8" cy="30" r="4"/><circle class="fill" cx="30" cy="8" r="4"/><circle class="fill" cx="40" cy="32" r="4"/><circle class="fill" cx="64" cy="14" r="4"/><path d="M8 30L30 8L40 32L64 14M8 30L40 32M30 8L64 14"/>',
    bars: '<rect class="fill" x="2" y="24" width="10" height="16"/><rect class="fill" x="18" y="12" width="10" height="28"/><rect class="fill" x="34" y="18" width="10" height="22"/><rect class="fill" x="50" y="4" width="10" height="36"/>',
    line: '<path d="M2 34L14 26L24 30L36 14L48 20L60 6L70 10"/><circle class="fill" cx="60" cy="6" r="3.5"/>',
    flow: '<rect x="2" y="12" width="18" height="16" rx="3"/><rect x="52" y="2" width="18" height="14" rx="3"/><rect x="52" y="24" width="18" height="14" rx="3"/><path d="M20 20H36V9H52M36 20V31H52"/>',
    grid: '<rect x="2" y="2" width="68" height="36" rx="3"/><path d="M2 14H70M24 14V38M47 14V38"/>',
    matrix: '<rect class="fill" x="4" y="4" width="14" height="14"/><rect x="22" y="4" width="14" height="14"/><rect class="fill" x="40" y="4" width="14" height="14"/><rect x="4" y="22" width="14" height="14"/><rect class="fill" x="22" y="22" width="14" height="14"/><rect x="40" y="22" width="14" height="14"/>'
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(id) { return document.getElementById(id); }
  function isExternal(url) { return /^https?:/.test(url); }
  function link(url, text, cls) {
    var a = el("a", cls, text);
    a.href = url;
    if (isExternal(url)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }
  function hostLabel(url) {
    if (/github\.com/.test(url)) return "GitHub";
    if (/run\.app/.test(url)) return "Live app";
    if (/linkedin\.com/.test(url)) return "LinkedIn";
    return "Link";
  }

  // ---------- hero ----------
  var site = S.site;
  $("hero-eyebrow").textContent = site.owner + " · " + site.location;
  $("hero-title").textContent = site.name;
  $("hero-lede").textContent = site.headline;
  $("hero-intro").textContent = site.intro;
  site.links.forEach(function (l) {
    $("hero-actions").appendChild(link(l.url, l.label, "btn"));
  });

  var live = S.projects.filter(function (p) { return /run\.app/.test(p.url); }).length;
  [["Projects", S.projects.length], ["Live apps", live], ["Areas", S.areas.length]].forEach(function (f) {
    var d = el("div", "fact");
    d.appendChild(el("dt", "label", f[0]));
    d.appendChild(el("dd", "data-lg", String(f[1])));
    $("facts").appendChild(d);
  });

  // ---------- projects ----------
  function media(p) {
    if (p.image) {
      var fig = el("figure", "card__media");
      var img = el("img");
      img.src = p.image; img.alt = p.alt || ""; img.loading = "lazy";
      fig.appendChild(img);
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Enlarge screenshot: " + (p.alt || p.title));
      fig.addEventListener("click", function () { openBox(p.image, p.alt); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBox(p.image, p.alt); }
      });
      return fig;
    }
    var box = el("div", "card__media card__media--glyph");
    box.setAttribute("aria-hidden", "true");
    if (GLYPHS[p.glyph]) {
      box.innerHTML = '<svg class="glyph" viewBox="0 0 72 40">' + GLYPHS[p.glyph] + "</svg>";
    }
    return box;
  }

  function card(p) {
    var c = el("article", "card" + (p.featured ? " card--featured" : ""));
    c.id = p.id;
    c.appendChild(media(p));
    var body = el("div", "card__body");
    body.appendChild(el("p", "card__kind label", hostLabel(p.url)));
    var h = el("h4", "heading-md");
    h.appendChild(link(p.url, p.title, "card__title"));
    body.appendChild(h);
    body.appendChild(el("p", "card__text", p.body));
    if (p.tags && p.tags.length) {
      var ul = el("ul", "tags");
      p.tags.forEach(function (t) { ul.appendChild(el("li", null, t)); });
      body.appendChild(ul);
    }
    var more = link(p.url, (p.cta || (/github\.com/.test(p.url) ? "View on GitHub" : "Open")) + " →", "card__more");
    more.setAttribute("aria-label", (p.cta || "Open") + ": " + p.title);
    body.appendChild(more);
    if (p.figure) {
      var f = el("figure", "card__figure");
      var fi = el("img");
      fi.src = p.figure.image; fi.alt = p.figure.alt || ""; fi.loading = "lazy";
      fi.tabIndex = 0;
      fi.addEventListener("click", function () { openBox(p.figure.image, p.figure.caption || p.figure.alt); });
      fi.addEventListener("keydown", function (e) {
        if (e.key === "Enter") openBox(p.figure.image, p.figure.caption || p.figure.alt);
      });
      f.appendChild(fi);
      if (p.figure.caption) f.appendChild(el("figcaption", "caption", p.figure.caption));
      body.appendChild(f);
    }
    c.appendChild(body);
    return c;
  }

  S.areas.forEach(function (a) {
    var items = S.projects.filter(function (p) { return p.area === a.id; });
    if (!items.length) return;
    var nav = link("#area-" + a.id, a.title);
    nav.appendChild(el("span", "count", String(items.length)));
    $("area-nav").appendChild(nav);

    var sec = el("section", "area");
    sec.id = "area-" + a.id;
    var head = el("header", "area__head");
    head.appendChild(el("h3", "heading-md", a.title));
    if (a.caption) head.appendChild(el("p", "caption", a.caption));
    sec.appendChild(head);
    var grid = el("div", "grid");
    items.forEach(function (p) { grid.appendChild(card(p)); });
    sec.appendChild(grid);
    $("areas").appendChild(sec);
  });

  // ---------- writing ----------
  var W = S.writing || {};
  $("writing-caption").textContent = W.caption || "";
  var posts = $("posts");
  if (S.posts && S.posts.length) {
    var list = el("ol", "posts");
    S.posts.forEach(function (p) {
      var li = el("li", "post");
      var t = el("time", "data", p.date);
      t.dateTime = p.date;
      li.appendChild(t);
      var h = el("h3", "heading-md");
      h.appendChild(link(p.url, p.title));
      li.appendChild(h);
      if (p.body) li.appendChild(el("p", "muted", p.body));
      list.appendChild(li);
    });
    posts.appendChild(list);
  } else if (W.empty) {
    var note = el("div", "note");
    note.appendChild(el("p", null, W.empty));
    posts.appendChild(note);
  }
  if (W.url) {
    var p = el("p", "posts__more");
    p.appendChild(link(W.url, (W.cta || "More on LinkedIn") + " →", "btn btn--quiet"));
    posts.appendChild(p);
  }

  // ---------- contact ----------
  site.links.concat([{ label: "Impressum", handle: "Legal notice", url: site.impressum || "impressum.html" }]).forEach(function (l) {
    var li = el("li");
    var a = link(l.url, null, "contact__item");
    a.appendChild(el("span", "label", l.label));
    a.appendChild(el("span", "data", l.handle));
    li.appendChild(a);
    $("contact-list").appendChild(li);
  });

  if (site.impressum) {
    var imp = $("footer-impressum");
    imp.href = site.impressum; imp.target = "_blank"; imp.rel = "noopener";
  }
  $("year").textContent = new Date().getFullYear();

  // ---------- image lightbox ----------
  var box = el("div", "lightbox");
  box.hidden = true;
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Enlarged screenshot");
  var boxImg = el("img"), boxCap = el("p"), boxClose = el("button", "btn lightbox__close", "Close");
  boxClose.type = "button";
  box.appendChild(boxClose); box.appendChild(boxImg); box.appendChild(boxCap);
  document.body.appendChild(box);
  var lastFocus = null;
  function openBox(src, alt) {
    lastFocus = document.activeElement;
    boxImg.src = src; boxImg.alt = alt || ""; boxCap.textContent = alt || "";
    box.hidden = false;
    document.body.classList.add("no-scroll");
    boxClose.focus();
  }
  function closeBox() {
    box.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }
  box.addEventListener("click", closeBox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) closeBox(); });
})();
