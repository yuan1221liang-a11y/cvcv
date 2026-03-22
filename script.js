document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");
  const navLinks = siteNav ? [...siteNav.querySelectorAll("a")] : [];
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const portfolioCards = [...document.querySelectorAll(".portfolio-card[data-category]")];
  const copyButton = document.querySelector("[data-copy-email]");
  const toast = document.querySelector("[data-toast]");
  const yearTarget = document.querySelector("[data-year]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImage = document.querySelector("[data-lightbox-image]");
  const lightboxTitle = document.querySelector("[data-lightbox-title]");
  const lightboxDescription = document.querySelector("[data-lightbox-description]");
  const lightboxClose = [...document.querySelectorAll("[data-lightbox-close]")];
  const lightboxTriggers = [...document.querySelectorAll("[data-lightbox-trigger]")];
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) {
        return null;
      }
      return document.querySelector(id);
    })
    .filter(Boolean);

  if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      body.classList.toggle("menu-open", isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        body.classList.remove("menu-open");
      });
    });
  }

  if (revealItems.length) {
    body.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  if (sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const currentId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            const isCurrent = link.getAttribute("href") === currentId;
            link.classList.toggle("is-current", isCurrent);
          });
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  if (filterButtons.length && portfolioCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter || "all";

        filterButtons.forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");

        portfolioCards.forEach((card) => {
          const matches = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  const showToast = (message) => {
    if (!toast) {
      return;
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 1800);
  };

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.copyEmail;
      if (!email) {
        return;
      }

      try {
        await navigator.clipboard.writeText(email);
        showToast("邮箱已复制");
      } catch (error) {
        window.prompt("复制邮箱", email);
      }
    });
  }

  const openLightbox = (trigger) => {
    if (!lightbox || !lightboxImage || !lightboxTitle || !lightboxDescription) {
      return;
    }

    lightboxImage.src = trigger.dataset.full || "";
    lightboxImage.alt = trigger.dataset.title || "";
    lightboxTitle.textContent = trigger.dataset.title || "";
    lightboxDescription.textContent = trigger.dataset.description || "";
    lightbox.hidden = false;
    body.classList.add("menu-open");
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage) {
      return;
    }

    lightbox.hidden = true;
    lightboxImage.src = "";
    body.classList.remove("menu-open");
  };

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  lightboxClose.forEach((button) => {
    button.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
});
