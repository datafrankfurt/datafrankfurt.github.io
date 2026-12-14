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

  // ---------- featured project ----------
  var proj = $("feature");
  proj.id = F.id;
  var top = el("div", "feature__top");
  var intro = el("div", "feature__intro");
  intro.appendChild(el("p", "eyebrow", F.eyebrow));
  intro.appendChild(el("h3", "heading-lg", F.title));
  intro.appendChild(el("p", "feature__summary", F.summary));
  var acts = el("div", "actions");
  F.links.forEach(function (l) {
    acts.appendChild(link(l.url, l.label + (l.primary ? "" : " \u2192"), "btn" + (l.primary ? " btn--primary" : "")));
  });
  intro.appendChild(acts);
  top.appendChild(intro);
  proj.appendChild(top);

  // what it demonstrates
  var capHead = el("h4", "feature__subhead label", "What it demonstrates");
  proj.appendChild(capHead);
  var caps = el("ul", "caps");
  F.capabilities.forEach(function (c) {
    var li = el("li", "cap");
    li.appendChild(el("h5", "cap__title", c.title));
    li.appendChild(el("p", "muted", c.body));
    caps.appendChild(li);
  });
  proj.appendChild(caps);

  // data flow
  proj.appendChild(el("h4", "feature__subhead label", "How the data flows"));
  var flow = el("ol", "flow");
  F.flow.forEach(function (st, i) {
    var li = el("li", "flow__stage");
    li.appendChild(el("span", "flow__step data", String(i + 1).padStart(2, "0")));
    li.appendChild(el("h5", "cap__title", st.title));
    var ul = el("ul", "flow__items");
    st.items.forEach(function (it) { ul.appendChild(el("li", "data", it.replace(/_/g, "_\u200b"))); });
    li.appendChild(ul);
    flow.appendChild(li);
  });
  proj.appendChild(flow);

  // sources
  proj.appendChild(el("h4", "feature__subhead label", "Public data sources"));
  var src = el("ul", "sources");
  F.sources.forEach(function (s) {
    var li = el("li");
    li.appendChild(link(s.url, s.name));
    li.appendChild(el("span", "muted", " \u00b7 " + s.note));
    src.appendChild(li);
  });
  proj.appendChild(src);
  if (F.sourcesNote) proj.appendChild(el("p", "caption", F.sourcesNote));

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
