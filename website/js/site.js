(function () {
  var btn = document.querySelector("[data-menu]");
  var nav = document.querySelector("[data-nav]");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var main = document.querySelector("[data-gallery-main]");
  var thumbs = document.querySelectorAll("[data-gallery-thumb]");
  thumbs.forEach(function (thumb) {
    thumb.addEventListener("click", function () {
      var src = thumb.getAttribute("data-src");
      var alt = thumb.getAttribute("data-alt") || "";
      if (main && src) {
        main.src = src;
        main.alt = alt;
      }
      thumbs.forEach(function (other) {
        other.setAttribute("aria-pressed", other === thumb ? "true" : "false");
      });
    });
  });
})();
