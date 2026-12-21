// Our Boat Design: hover (or press and hold on a phone) a part of the boat or its
// description to highlight both.
var FULL_BOAT = "../images/fleet/flingo-full.png";

function changeImage(a) {
    document.getElementById("boatpicmain").src = a;
}

function reset() {
    document.getElementById("boatpicmain").src = FULL_BOAT;
}

(function () {
    var pic = document.getElementById("boatpicmain");
    if (!pic) return;
    var items = document.querySelectorAll(".feature-items[data-part]");
    var spots = document.querySelectorAll(".boat-hotspots [data-part]");
    var current = null;

    // Preload the highlight pictures so switching is instant
    items.forEach(function (it) {
        var img = new Image();
        img.src = "../images/fleet/flingo-" + it.dataset.part + ".png";
    });

    function show(part) {
        if (current === part) return;
        current = part;
        pic.src = part ? "../images/fleet/flingo-" + part + ".png" : FULL_BOAT;
        items.forEach(function (it) {
            it.classList.toggle("is-active", it.dataset.part === part);
        });
        spots.forEach(function (sp) {
            sp.classList.toggle("is-active", sp.dataset.part === part);
        });
    }

    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var targets = Array.prototype.slice.call(items).concat(Array.prototype.slice.call(spots));

    targets.forEach(function (el) {
        var part = el.dataset.part;
        if (canHover) {
            el.addEventListener("mouseenter", function () { show(part); });
            el.addEventListener("mouseleave", function () { show(null); });
        }
        el.addEventListener("focus", function () { show(part); });
        el.addEventListener("blur", function () { show(null); });

        // Phones: press and hold to highlight, let go to return to the full boat
        var timer = null, startX = 0, startY = 0, held = false;
        el.addEventListener("touchstart", function (e) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            held = false;
            clearTimeout(timer);
            timer = setTimeout(function () { held = true; show(part); }, 120);
        }, { passive: true });
        el.addEventListener("touchmove", function (e) {
            var dx = e.touches[0].clientX - startX, dy = e.touches[0].clientY - startY;
            if (Math.abs(dx) > 10 || Math.abs(dy) > 10) clearTimeout(timer);
        }, { passive: true });
        function release() {
            clearTimeout(timer);
            if (held) setTimeout(function () { show(null); }, 150);
        }
        el.addEventListener("touchend", release);
        el.addEventListener("touchcancel", release);
        el.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    });
})();

// Keep the footer from covering the end of the fleet list (the footer is taller on phones)
(function () {
    var main = document.querySelector("main");
    var footer = document.getElementById("bottom-navbar");
    if (!main || !footer) return;
    function fit() {
        main.style.paddingBottom = "";
        var css = parseFloat(getComputedStyle(main).paddingBottom) || 0;
        var need = footer.offsetHeight + 24;
        if (need > css) main.style.paddingBottom = need + "px";
    }
    window.addEventListener("load", fit);
    window.addEventListener("resize", fit);
    fit();
})();
