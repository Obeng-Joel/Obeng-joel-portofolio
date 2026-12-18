/**
 * main.js
 * Vanilla JavaScript only: no libraries, no build step.
 * Everything here is progressive enhancement. The site is complete
 * and readable with JavaScript turned off.
 *
 * Handles:
 *  - Theme toggle (system setting first, then the visitor's saved choice)
 *  - The hero "paper to screen" animation (plays once, skipped for reduced motion)
 *  - Mobile navigation toggle
 *  - Scroll-spy active nav link
 *  - Gentle reveal for screenshots
 *  - Contact form: validation + Formspree sending (only when an endpoint is set)
 *  - Footer year
 */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js-enabled");

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Footer year
  ------------------------------------------------------------------ */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Theme toggle
     The inline script in <head> has already set data-theme before the
     page painted. Here we only wire up the button and remember choices.
  ------------------------------------------------------------------ */
  var themeToggle = document.getElementById("theme-toggle");

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function labelThemeToggle() {
    if (!themeToggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  if (themeToggle) {
    themeToggle.hidden = false;
    labelThemeToggle();

    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* private mode: the choice just won't be remembered */
      }
      labelThemeToggle();
    });

    // If the visitor hasn't chosen, follow live changes to the system setting
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onSystemChange = function (e) {
        var saved = null;
        try {
          saved = localStorage.getItem("theme");
        } catch (err) {}
        if (saved) return;
        root.setAttribute("data-theme", e.matches ? "dark" : "light");
        labelThemeToggle();
      };
      if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
    }
  }

  /* ------------------------------------------------------------------
     Hero ledger: the one memorable moment.
     The finished record is the default state in CSS, so no-JS and
     reduced-motion visitors simply see it. Here we play the change once.
  ------------------------------------------------------------------ */
  var ledger = document.querySelector(".ledger");
  if (ledger && !reduceMotion) {
    ledger.classList.add("ledger--play");
  }

  /* ------------------------------------------------------------------
     Mobile navigation toggle
  ------------------------------------------------------------------ */
  var navToggle = document.getElementById("nav-toggle");
  var navList = document.getElementById("nav-list");
  var nav = navToggle ? navToggle.closest("header").querySelector(".nav") : null;

  function closeNav(returnFocus) {
    if (!navToggle || !nav) return;
    var wasOpen = nav.classList.contains("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    nav.classList.remove("is-open");
    document.body.style.overflow = "";
    if (wasOpen && returnFocus) navToggle.focus();
  }

  function openNav() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");
    nav.classList.add("is-open");
    document.body.style.overflow = "hidden"; // stop the page scrolling behind the menu
    var first = nav.querySelector("a");
    if (first) first.focus();
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      if (navToggle.getAttribute("aria-expanded") === "true") {
        closeNav(false);
      } else {
        openNav();
      }
    });

    if (navList) {
      navList.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          closeNav(false);
        });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav(true);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768) closeNav(false);
    });
  }

  /* ------------------------------------------------------------------
     Scroll-spy: highlight the nav link for the section in view
     (only links that point to a section on this page)
  ------------------------------------------------------------------ */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll('.nav__link[href^="#"]');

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

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     Gentle reveal (used on screenshots only, not on every section)
  ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll(".reveal");

  function revealAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else if (revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -5% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
    // Safety net: content must never stay invisible (print, crawlers, missed callbacks)
    window.addEventListener("load", function () {
      setTimeout(revealAll, 2500);
    });
    window.addEventListener("beforeprint", revealAll);
  }

  /* ------------------------------------------------------------------
     Contact form
     The form is hidden in the HTML. It only appears when a Formspree
     endpoint is set in its data-endpoint attribute, so visitors never
     see a form that does nothing. Until then the email link is shown.
  ------------------------------------------------------------------ */
  var form = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  var endpoint = form ? (form.getAttribute("data-endpoint") || "").trim() : "";
  var EMAIL = "obengjoel09@gmail.com";

  var validators = {
    name: function (value) {
      return value.trim().length >= 2 ? "" : "Please tell me who you are (2 or more letters).";
    },
    email: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
        ? ""
        : "Please enter a valid email address, like name@example.org.";
    },
    message: function (value) {
      return value.trim().length >= 10 ? "" : "Please write a message of at least 10 characters.";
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

  function setStatus(kind, html) {
    if (!formStatus) return;
    formStatus.className = "form-status" + (kind ? " is-" + kind : "");
    formStatus.innerHTML = html;
  }

  if (form && /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint) && window.fetch) {
    form.hidden = false;
    form.setAttribute("action", endpoint);
    form.setAttribute("method", "POST");

    var fields = form.querySelectorAll("input[name]:not([name='_gotcha']), textarea[name]");
    var submitBtn = form.querySelector('button[type="submit"]');

    fields.forEach(function (field) {
      field.addEventListener("blur", function () {
        if (field.value) validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        if (!validateField(field) && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        setStatus("error", "Please fix the highlighted fields.");
        firstInvalid.focus();
        return;
      }

      // Sending state
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = "Sending…";
      setStatus("", "Sending your message…");

      fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      })
        .then(function (response) {
          if (!response.ok) throw new Error("HTTP " + response.status);
          setStatus("success", "Thanks, your message has been sent. I'll reply by email.");
          form.reset();
        })
        .catch(function () {
          setStatus(
            "error",
            'Your message didn\'t send. Please try again, or email me at <a href="mailto:' +
              EMAIL + '">' + EMAIL + "</a>."
          );
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
          submitBtn.textContent = "Send message";
        });
    });
  }
})();
