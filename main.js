(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Mobile nav */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".site-header__toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.classList.add("is-pop");
    });

    header.querySelectorAll(".site-header__drawer a").forEach(function (link) {
      link.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Tap / click bounce */
  function bindPop(el) {
    if (!el || el.dataset.popBound) return;
    el.dataset.popBound = "1";
    el.classList.add("tap-pop");

    function pop() {
      if (reduceMotion) return;
      el.classList.remove("is-pop");
      void el.offsetWidth;
      el.classList.add("is-pop");
    }

    el.addEventListener("pointerdown", pop);
    el.addEventListener("animationend", function (e) {
      if (e.animationName === "pop-bounce") {
        el.classList.remove("is-pop");
      }
    });
  }

  var popSelectors = [
    ".btn",
    ".site-header__phone",
    ".site-header__toggle",
    ".site-header__nav a",
    ".site-header__drawer a",
    ".contact-list a",
    ".site-footer__links a",
    ".workflow__item",
    ".trust-list__item",
    ".floater",
    ".guide-card",
    ".guide-cta",
    ".about-visual",
    ".trust-visual",
    ".social-visual",
    ".core-list__item",
    ".core-list__icon",
    ".contact-orbit__logo",
    ".contact-list__icon"
  ];

  document.querySelectorAll(popSelectors.join(",")).forEach(bindPop);

  /* Section enter motion — keep visible once shown */
  var sections = document.querySelectorAll(".section, .site-footer");
  sections.forEach(function (section) {
    section.classList.add("reveal-ready");
    section.classList.add("is-inview");
    section.querySelectorAll(
      ".workflow__item, .about__points li, .trust-list__item, .contact-list li, .workflow__note, .guide-card, .guide-cta, .about-visual, .trust-visual, .contact-orbit, .social-visual, .social-copy, .core-list__item"
    ).forEach(function (child) {
      child.classList.add("reveal-child");
    });
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-inview");
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -6% 0px"
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
