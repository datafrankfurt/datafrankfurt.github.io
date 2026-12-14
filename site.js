/* Renders window.SITE (data.js) into the page. No build step. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) return;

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

  // ---------- hero ----------
  var site = S.site;
  $("hero-eyebrow").textContent = site.owner + " · " + site.location;
  $("hero-title").textContent = site.name;
  $("hero-lede").textContent = site.headline;
  $("hero-intro").textContent = site.intro;
  site.links.forEach(function (l) {
    $("hero-actions").appendChild(link(l.url, l.label, "btn"));
  });

  var F = S.feature;
  F.facts.forEach(function (f) {
    var d = el("div", "fact");
    d.appendChild(el("dt", "label", f.label));
    d.appendChild(el("dd", "data-lg", f.value));
    $("facts").appendChild(d);
  });

  // ---------- featured project: split screen explorer ----------
  var proj = $("feature");
  proj.id = F.id;
  var G = F.graph;
  var byId = {};
  G.nodes.forEach(function (n) { byId[n.id] = n; });
  var allEdges = G.edges.map(function (e) { return { a: e[0], b: e[1], gov: false }; })
    .concat(G.links.map(function (e) { return { a: e[0], b: e[1], gov: true }; }));
  function neighbours(id) {
    var out = [];
    allEdges.forEach(function (e) {
      if (e.a === id && out.indexOf(e.b) < 0) out.push(e.b);
      if (e.b === id && out.indexOf(e.a) < 0) out.push(e.a);
    });
    return out;
  }
  function breakable(t) { return t.replace(/_/g, "_​"); }

  var panel = el("div", "explorer__panel");
  panel.setAttribute("aria-live", "polite");
  var main = el("div", "explorer__main");
  proj.appendChild(panel);
  proj.appendChild(main);

  // topic chips
  var chips = el("div", "chips");
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Explore by topic");
  chips.appendChild(el("span", "label chips__label", "Explore"));
  var chipBtns = F.capabilities.map(function (c, i) {
    var b = el("button", "chip", c.title);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { state.topic === i ? show(null) : show({ topic: i }); });
    chips.appendChild(b);
    return b;
  });
  main.appendChild(chips);

  // graph: HTML columns + SVG lines drawn between them
  var graph = el("div", "graph");
  var svgNS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "graph__lines");
  svg.setAttribute("aria-hidden", "true");
  graph.appendChild(svg);
  var cols = el("div", "graph__cols");
  var nodeEls = {};
  G.columns.forEach(function (title, ci) {
    var col = el("div", "graph__col");
    col.appendChild(el("p", "label graph__colhead", title));
    var list = el("div", "graph__nodes");
    col.appendChild(list);
    G.nodes.filter(function (n) { return n.col === ci; }).forEach(function (n) {
      var b = el("button", "node" + (n.code ? " node--code" : "") + (ci === 3 ? " node--catalog" : ""), breakable(n.label));
      b.type = "button";
      b.addEventListener("click", function () { state.node === n.id ? show(null) : show({ node: n.id }); });
      nodeEls[n.id] = b;
      list.appendChild(b);
    });
    cols.appendChild(col);
  });
  graph.appendChild(cols);
  main.appendChild(graph);
  var legend = el("p", "caption graph__legend");
  legend.innerHTML = '<span class="key key--data"></span> data flow <span class="key key--gov"></span> governed by the catalog (shown when you pick something)';
  main.appendChild(legend);

  var lineEls = [];
  function drawLines() {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    lineEls = [];
    var box = graph.getBoundingClientRect();
    if (!box.width) return;
    svg.setAttribute("viewBox", "0 0 " + box.width + " " + box.height);
    allEdges.forEach(function (e) {
      var A = nodeEls[e.a].getBoundingClientRect(), B = nodeEls[e.b].getBoundingClientRect();
      var ax, ay = A.top + A.height / 2 - box.top, bx, by = B.top + B.height / 2 - box.top, d;
      if (byId[e.a].col === byId[e.b].col) {
        ax = A.right - box.left; bx = B.right - box.left;
        var bulge = 14 + Math.min(24, Math.abs(by - ay) / 8);
        d = "M" + ax + " " + ay + " C" + (ax + bulge) + " " + ay + " " + (bx + bulge) + " " + by + " " + bx + " " + by;
      } else {
        ax = A.right - box.left; bx = B.left - box.left;
        var mx = (ax + bx) / 2;
        d = "M" + ax + " " + ay + " C" + mx + " " + ay + " " + mx + " " + by + " " + bx + " " + by;
      }
      var p = document.createElementNS(svgNS, "path");
      p.setAttribute("d", d);
      p.setAttribute("class", "edge" + (e.gov ? " edge--gov" : ""));
      svg.appendChild(p);
      lineEls.push({ e: e, p: p });
    });
    paint();
  }
  if (window.ResizeObserver) new ResizeObserver(drawLines).observe(graph);
  else window.addEventListener("resize", drawLines);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLines);

  var state = {};
  function paint() {
    var on = null;
    if (state.node) on = [state.node].concat(neighbours(state.node));
    else if (state.topic != null) on = F.capabilities[state.topic].nodes;
    graph.classList.toggle("is-focus", !!on);
    G.nodes.forEach(function (n) {
      var b = nodeEls[n.id];
      b.classList.toggle("is-on", !!on && on.indexOf(n.id) >= 0);
      b.classList.toggle("is-current", state.node === n.id);
      b.setAttribute("aria-pressed", state.node === n.id ? "true" : "false");
    });
    lineEls.forEach(function (l) {
      var lit = !!on && on.indexOf(l.e.a) >= 0 && on.indexOf(l.e.b) >= 0 &&
        (!state.node || l.e.a === state.node || l.e.b === state.node);
      l.p.classList.toggle("is-on", lit);
    });
    chipBtns.forEach(function (b, i) { b.setAttribute("aria-pressed", state.topic === i ? "true" : "false"); });
  }

  function backBtn() {
    var b = el("button", "btn btn--quiet panel__back", "← Overview");
    b.type = "button";
    b.addEventListener("click", function () { show(null); });
    return b;
  }
  function show(s) {
    state = s || {};
    panel.innerHTML = "";
    if (state.node) {
      var n = byId[state.node];
      panel.appendChild(el("p", "eyebrow", n.kind));
      panel.appendChild(el("h3", "heading-md" + (n.code ? " panel__code" : ""), breakable(n.label)));
      panel.appendChild(el("p", "panel__body", n.body));
      var nb = neighbours(n.id);
      if (nb.length) {
        panel.appendChild(el("p", "label panel__sub", "Connected to"));
        var ul = el("ul", "panel__links");
        nb.forEach(function (id) {
          var li = el("li");
          var b = el("button", "linkbtn" + (byId[id].code ? " data" : ""), breakable(byId[id].label));
          b.type = "button";
          b.addEventListener("click", function () { show({ node: id }); });
          li.appendChild(b);
          ul.appendChild(li);
        });
        panel.appendChild(ul);
      }
      panel.appendChild(backBtn());
    } else if (state.topic != null) {
      var c = F.capabilities[state.topic];
      panel.appendChild(el("p", "eyebrow", "What it demonstrates"));
      panel.appendChild(el("h3", "heading-md", c.title));
      panel.appendChild(el("p", "panel__body", c.body));
      panel.appendChild(el("p", "caption", "The highlighted boxes are the parts involved. Click one for details."));
      panel.appendChild(backBtn());
    } else {
      panel.appendChild(el("p", "eyebrow", F.eyebrow));
      panel.appendChild(el("h3", "heading-lg", F.title));
      panel.appendChild(el("p", "panel__body", F.summary));
      var acts = el("div", "actions");
      F.links.forEach(function (l) {
        acts.appendChild(link(l.url, l.label + (l.primary ? "" : " →"), "btn" + (l.primary ? " btn--primary" : "")));
      });
      panel.appendChild(acts);
      panel.appendChild(el("p", "panel__hint caption", "Pick a topic or click any box in the graph to explore how it fits together."));
    }
    paint();
    if (s && window.innerWidth < 960) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  show(null);

  // sources
  var extra = $("feature-sources");
  extra.appendChild(el("h4", "feature__subhead label", "Public data sources"));
  var src = el("ul", "sources");
  F.sources.forEach(function (s) {
    var li = el("li");
    li.appendChild(link(s.url, s.name));
    li.appendChild(el("span", "muted", " \u00b7 " + s.note));
    src.appendChild(li);
  });
  extra.appendChild(src);
  if (F.sourcesNote) extra.appendChild(el("p", "caption", F.sourcesNote));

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

})();
