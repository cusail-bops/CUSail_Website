// Gallery: click (or tap) a photo to see it full size. Arrows / swipe to move
// between photos, Esc or the X (or tapping the dark background) to close.
(function () {
  const container = document.getElementById("photo-container");
  if (!container || typeof galleryPhotos === "undefined") return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Photo viewer");
  box.hidden = true;
  box.innerHTML =
    '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
    '<button class="lightbox-nav lightbox-prev" type="button" aria-label="Previous photo">&#8249;</button>' +
    '<img class="lightbox-img" alt="">' +
    '<button class="lightbox-nav lightbox-next" type="button" aria-label="Next photo">&#8250;</button>' +
    '<p class="lightbox-count" aria-live="polite"></p>';
  document.body.appendChild(box);

  const img = box.querySelector(".lightbox-img");
  const count = box.querySelector(".lightbox-count");
  let index = 0;
  let lastFocus = null;

  function show(i) {
    index = (i + galleryPhotos.length) % galleryPhotos.length;
    img.src = photoSrc(galleryPhotos[index]);
    img.alt = "CUSail gallery photo " + (index + 1) + " of " + galleryPhotos.length;
    count.textContent = (index + 1) + " / " + galleryPhotos.length;
    // load the neighbours so arrows feel instant
    [index - 1, index + 1].forEach(function (n) {
      const pre = new Image();
      pre.src = photoSrc(galleryPhotos[(n + galleryPhotos.length) % galleryPhotos.length]);
    });
  }

  function open(filename) {
    const i = galleryPhotos.indexOf(filename);
    lastFocus = document.activeElement;
    show(i < 0 ? 0 : i);
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    box.querySelector(".lightbox-close").focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  container.addEventListener("click", function (e) {
    const photo = e.target.closest("img");
    if (photo && photo.dataset.filename) open(photo.dataset.filename);
  });

  // keyboard: photos can be opened with Enter
  container.addEventListener("keydown", function (e) {
    const photo = e.target.closest("img");
    if (photo && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      open(photo.dataset.filename);
    }
  });
  new MutationObserver(function () {
    container.querySelectorAll("img:not([tabindex])").forEach(function (p) {
      p.tabIndex = 0;
      p.setAttribute("role", "button");
    });
  }).observe(container, { childList: true });
  container.querySelectorAll("img").forEach(function (p) {
    p.tabIndex = 0;
    p.setAttribute("role", "button");
  });

  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", function () { show(index - 1); });
  box.querySelector(".lightbox-next").addEventListener("click", function () { show(index + 1); });
  box.addEventListener("click", function (e) {
    if (e.target === box) close();
  });

  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(index - 1);
    else if (e.key === "ArrowRight") show(index + 1);
  });

  // swipe left/right on phones
  let startX = null, startY = null;
  box.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
