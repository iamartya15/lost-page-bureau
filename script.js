/* The Lost Page Bureau — search + the runaway-zero game. No dependencies. */
(function () {
  "use strict";

  /* ---- Search: a tiny index of the Bureau's real pages ---- */
  var PAGES = [
    { title: "The Front Desk (Home)", url: "index.html", tags: "home front desk start bureau lost page" },
    { title: "About the Bureau", url: "about.html", tags: "about bureau who detective story office" },
    { title: "The Exhibit Hall", url: "exhibits.html", tags: "exhibits hall found pages museum framed" },
    { title: "Exhibit 404: The Page That Walked Away", url: "exhibits/the-page-that-walked-away", tags: "missing 404 walked away exhibit", missing: true }
  ];

  var form = document.getElementById("search-form");
  var input = document.getElementById("q");
  var results = document.getElementById("results");

  function render(list, query) {
    results.innerHTML = "";
    if (!query) return;
    if (!list.length) {
      var li = document.createElement("li");
      li.innerHTML = "No page by that name in our files — but the Bureau never gives up. Try <a href=\"index.html\">Home</a>.";
      results.appendChild(li);
      return;
    }
    list.forEach(function (p) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = p.url;
      a.textContent = p.title;
      li.appendChild(a);
      if (p.missing) {
        var tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = " — still missing, last seen wandering off";
        li.appendChild(tag);
      }
      results.appendChild(li);
    });
  }

  function doSearch() {
    var q = (input.value || "").trim().toLowerCase();
    if (!q) { render([], ""); return; }
    var words = q.split(/\s+/);
    var hits = PAGES.filter(function (p) {
      var hay = (p.title + " " + p.tags).toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
    render(hits, q);
  }

  if (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); doSearch(); });
    input.addEventListener("input", doSearch);
  }

  /* ---- The runaway zero ---- */
  var stage = document.getElementById("stage");
  var zero = document.getElementById("zero");
  var status = document.getElementById("game-status");
  var homeBtn = document.getElementById("home-btn");
  if (!stage || !zero) return;

  var caught = 0;
  var TARGET = 3;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dodging = false;

  function setStatus(text) { if (status) status.textContent = text; }

  function moveZero() {
    if (reduceMotion || caught >= TARGET) return;
    var stageRect = stage.getBoundingClientRect();
    var zRect = zero.getBoundingClientRect();
    var maxX = Math.max(0, stageRect.width - zRect.width - 16);
    var maxY = Math.max(0, stageRect.height - zRect.height - 16);
    var x = 8 + Math.random() * maxX;
    var y = 8 + Math.random() * maxY;
    zero.style.position = "absolute";
    zero.style.left = x + "px";
    zero.style.top = y + "px";
    zero.style.zIndex = "2";
  }

  function confetti() {
    if (reduceMotion) return;
    var colors = ["#b3372a", "#c98a1b", "#2e6b4f", "#22304a", "#d8cfb8"];
    for (var i = 0; i < 28; i++) {
      var c = document.createElement("span");
      c.className = "confetti";
      c.style.left = (5 + Math.random() * 90) + "%";
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.5) + "s";
      stage.appendChild(c);
      (function (el) { setTimeout(function () { el.remove(); }, 3200); })(c);
    }
  }

  function onCatch() {
    if (caught >= TARGET) return;
    caught++;
    zero.classList.remove("caught");
    void zero.offsetWidth; /* restart the wiggle animation */
    zero.classList.add("caught");
    if (caught < TARGET) {
      setStatus("Times caught: " + caught + " of " + TARGET + " — it slipped away again. Once more!");
      setTimeout(moveZero, 120);
    } else {
      stage.classList.add("found");
      zero.style.position = "";
      zero.style.left = "";
      zero.style.top = "";
      setStatus("Found it! The page was hiding inside the zero all along. The way home is open.");
      confetti();
      if (homeBtn) homeBtn.classList.add("glow");
    }
  }

  zero.addEventListener("click", onCatch);
  zero.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onCatch(); }
  });
  /* The zero dodges a mouse that gets too close — but only after a short
     delay, so a quick click can still catch it. Touch users tap it directly
     (no dodging on touch), keyboard users press Enter. Never after 3 catches. */
  stage.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch" || dodging || caught >= TARGET || reduceMotion) return;
    var z = zero.getBoundingClientRect();
    var cx = z.left + z.width / 2, cy = z.top + z.height / 2;
    var dx = e.clientX - cx, dy = e.clientY - cy;
    if (dx * dx + dy * dy < 90 * 90) {
      dodging = true;
      setTimeout(function () { moveZero(); dodging = false; }, 250);
    }
  });
})();
