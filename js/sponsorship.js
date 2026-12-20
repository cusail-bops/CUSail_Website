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
