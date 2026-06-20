document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function closeNav() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("click", (event) => {
      if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeNav();
      }
    });
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
  const toolCards = document.querySelectorAll(".tool-card");

  filterBtns.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterBtns.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      toolCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        if (matches) {
          card.removeAttribute("hidden");
        } else {
          card.setAttribute("hidden", "");
        }
      });
    });
  });

  const statNumbers = document.querySelectorAll(".stat-number[data-target]");

  function animateCounter(element) {
    const target = Number.parseInt(element.dataset.target, 10);
    const duration = 1400;
    const startedAt = performance.now();

    function step(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(eased * target).toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.45 });

    statNumbers.forEach((number) => counterObserver.observe(number));
  } else {
    statNumbers.forEach((number) => {
      number.textContent = Number.parseInt(number.dataset.target, 10).toLocaleString();
    });
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealItems = document.querySelectorAll(".tool-card, .article-card, .value-item");

    revealItems.forEach((item) => {
      item.classList.add("reveal-ready");
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const form = document.getElementById("suggestionForm");
  const submitBtn = document.getElementById("submitBtn");
  const feedback = document.getElementById("formFeedback");
  const toolNameInput = document.getElementById("tool-name");
  const toolUrlInput = document.getElementById("tool-url");
  const toolReasonInput = document.getElementById("tool-reason");

  function showFeedback(message, type) {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
  }

  if (form && submitBtn && toolNameInput && toolUrlInput && toolReasonInput) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = toolNameInput.value.trim();
      const url = toolUrlInput.value.trim();
      const reason = toolReasonInput.value.trim();

      if (!name) {
        showFeedback("Please enter a tool name.", "error");
        toolNameInput.focus();
        return;
      }

      if (!url) {
        showFeedback("Please enter a tool URL.", "error");
        toolUrlInput.focus();
        return;
      }

      if (!reason) {
        showFeedback("Please explain why the tool should be listed.", "error");
        toolReasonInput.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      window.setTimeout(() => {
        showFeedback("Thanks. Your suggestion has been queued for review.", "success");
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = "Send suggestion";
      }, 700);
    });
  }
});
