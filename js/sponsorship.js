// Size the space under the last logos to fit the footer exactly.
// (The footer is absolutely positioned at the bottom of <body>, and its
// height changes with screen width, so a fixed padding leaves a big gap.)
(function () {
  var GAP = 64; // px between the last logo row and the footer
  function fit() {
    var body = document.querySelector(".sponsor-body");
    var footer = document.getElementById("bottom-navbar");
    if (!body || !footer) return;
    var bodyPad = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    body.style.paddingBottom = Math.max(GAP, footer.offsetHeight - bodyPad + GAP) + "px";
  }
  window.addEventListener("load", fit);
  window.addEventListener("resize", fit);
  fit();
})();

// Scroll-reveal animations for the sponsorship page (like Baja's AOS effects).
// Elements with data-reveal="fade-up | fade-in | zoom-in" animate in when they
// scroll into view. Optional data-reveal-delay="100" (ms).
(function () {
  var items = document.querySelectorAll("[data-reveal]");
  // Without IntersectionObserver, content simply stays visible.
  // With "reduce motion" on, the CSS swaps the slide/zoom for a plain fade.
  if (!("IntersectionObserver" in window)) return;

  items.forEach(function (el) {
    var d = el.getAttribute("data-reveal-delay");
    if (d) el.style.transitionDelay = d + "ms";
  });

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          e.target.addEventListener(
            "transitionend",
            function () {
              e.target.classList.add("reveal-done");
            },
            { once: true }
          );
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  items.forEach(function (el) {
    io.observe(el);
  });
})();

// Phones: show a sponsor logo in color while its tile is held down.
// (Phones can't hover, so pressing stands in for the mouse-over effect.)
(function () {
  if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  document.querySelectorAll(".logo-tile").forEach(function (tile) {
    function press() {
      tile.classList.add("is-pressed");
    }
    function release() {
      // keep the color a moment so a quick tap still shows it
      setTimeout(function () {
        tile.classList.remove("is-pressed");
      }, 150);
    }
    tile.addEventListener("touchstart", press, { passive: true });
    tile.addEventListener("touchend", release);
    tile.addEventListener("touchcancel", release);
    tile.addEventListener("contextmenu", function (e) {
      e.preventDefault(); // no long-press menu while holding
    });
  });
})();
