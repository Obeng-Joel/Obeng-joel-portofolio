/**
 * main.js
 * Vanilla JavaScript only — no external dependencies.
 *
 * Handles:
 *  - Mobile navigation toggle
 *  - Scroll-spy active nav link
 *  - Smooth-scroll offset for sticky header
 *  - Scroll-reveal animations (progressive enhancement)
 *  - Contact form client-side validation
 *  - Footer year
 */
(function () {
  "use strict";

  // Mark that JS is available so CSS can safely enable reveal animations.
  // (Content stays fully visible if JS fails to load — see .reveal in CSS.)
  document.documentElement.classList.add("js-enabled");

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Mobile navigation toggle
  ------------------------------------------------------------------ */
  var navToggle = document.getElementById("nav-toggle");
  var navList = document.getElementById("nav-list");
  var nav = navToggle ? navToggle.closest("header").querySelector(".nav") : null;

  function closeNav() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("is-open");
  }

  function openNav() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");
    nav.classList.add("is-open");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close menu after a nav link is clicked (mobile)
    if (navList) {
      navList.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeNav);
      });
    }

    // Close on Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNav();
      }
    });

    // Close if the viewport is resized back to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll-spy: highlight the nav link for the section in view
  ------------------------------------------------------------------ */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav__link");

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     Scroll-reveal animation (progressive enhancement)
  ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if ("IntersectionObserver" in window && revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // threshold 0 + a small negative bottom margin: reveal as soon as an
      // element starts entering the viewport, so fast scrolls (fast wheel
      // flicks, Page Down, End) can't skip past the trigger point.
      { threshold: 0, rootMargin: "0px 0px -5% 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });

    // Safety net: content must never be permanently invisible. If anything
    // is still hidden a few seconds after load (print view, crawler/bot
    // rendering without real scroll events, a missed observer callback,
    // etc.), force it visible rather than risk blank sections.
    window.addEventListener("load", function () {
      setTimeout(revealAll, 2500);
    });
    window.addEventListener("beforeprint", revealAll);
  } else {
    // No IntersectionObserver support: just show everything.
    revealAll();
  }

  /* ------------------------------------------------------------------
     Contact form validation
     No backend is wired up yet. On successful client-side validation
     this shows a status message. Replace the "submitForm" function
     with a fetch() call to your form backend (Formspree, EmailJS,
     your own API, etc.) — see README.md.
  ------------------------------------------------------------------ */
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");

  var validators = {
    name: function (value) {
      return value.trim().length >= 2 ? "" : "Please enter your name (2+ characters).";
    },
    email: function (value) {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(value.trim()) ? "" : "Please enter a valid email address.";
    },
    subject: function (value) {
      return value.trim().length >= 3 ? "" : "Please enter a subject (3+ characters).";
    },
    message: function (value) {
      return value.trim().length >= 10 ? "" : "Please enter a message (10+ characters).";
    },
  };

  function validateField(field) {
    var validator = validators[field.name];
    if (!validator) return true;

    var errorEl = document.getElementById(field.name + "-error");
    var message = validator(field.value);
    var formField = field.closest(".form-field");

    if (message) {
      if (formField) formField.classList.add("has-error");
      if (errorEl) errorEl.textContent = message;
      field.setAttribute("aria-invalid", "true");
      return false;
    }

    if (formField) formField.classList.remove("has-error");
    if (errorEl) errorEl.textContent = "";
    field.removeAttribute("aria-invalid");
    return true;
  }

  if (form) {
    var fields = form.querySelectorAll("input[name], textarea[name]");

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var isValid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) {
          isValid = false;
        }
      });

      if (!isValid) {
        if (formStatus) {
          formStatus.textContent = "Please fix the errors above and try again.";
          formStatus.className = "form-status is-error";
        }
        return;
      }

      // Placeholder "submit". Replace with a real request, e.g.:
      //
      // fetch("https://formspree.io/f/your-id", {
      //   method: "POST",
      //   headers: { "Accept": "application/json" },
      //   body: new FormData(form)
      // }).then(...).catch(...);
      if (formStatus) {
        formStatus.textContent =
          "Thanks! This form isn't connected to a backend yet — see README.md to enable real submissions.";
        formStatus.className = "form-status is-success";
      }
      form.reset();
    });
  }
})();
