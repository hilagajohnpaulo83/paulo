/* ==================================================
   JOHN PAULO HILAGA — PERSONAL PORTFOLIO INTERACTIVITY
   Clean, modular Vanilla JavaScript
   ================================================== */

"use strict";

/**
 * EDITABLE PROJECT GALLERY DATA
 * Replace or add project objects below with your actual coursework,
 * personal builds, or systems. Leave projectUrl as null until a live link
 * or GitHub repository URL is available.
 */
const PROJECTS_DATA = [
  {
    id: "hilaga-medical-care",
    badge: "FEATURED PROJECT",
    category: "Healthcare Information System",
    title: "Hilaga Medical Care",
    subtitle: "Healthcare & Patient Clinical Information System",
    description:
      "Hilaga Medical Care is a comprehensive healthcare and patient clinical information system designed to support digital healthcare operations and organized patient information management.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL", "UI/UX Design"],
    image: "assets/images/hilaga-medical-care.png",
    imageAlt: "Hilaga Medical Care registration interface screenshot",
    featured: true,
    projectUrl: null
  }
];

/**
 * EDITABLE SOCIAL MEDIA & EMAIL LINKS
 * Changing any URL or email below automatically updates both
 * the Contact section cards and the Footer social links.
 */
const socialLinks = {
  facebook: "https://www.facebook.com/john.paulo.hilaga.2025",
  instagram: "https://www.instagram.com/john_officialsssss?dmpr=ODliYTA2c2d6YWN4",
  tiktok: "https://www.tiktok.com/@jph_gaming",
  email: "mailto:hilagajohnpulo83@gmail.com"
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scrollToTopSmoothly = () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? "auto" : "smooth"
  });
};

/* ---------- Profile Image Graceful Fallback ---------- */
function initProfileImages() {
  const heroImg = document.getElementById("profileImage");
  const heroPlaceholder = document.getElementById("profilePlaceholder");

  if (heroImg && heroPlaceholder) {
    const showHeroFallback = () => {
      heroImg.hidden = true;
      heroPlaceholder.hidden = false;
    };

    heroImg.addEventListener("error", showHeroFallback);
    if (heroImg.complete && heroImg.naturalWidth === 0) {
      showHeroFallback();
    }
  }
}

/* ---------- Navigation, Mobile Menu & Active Section ---------- */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const allNavLinks = document.querySelectorAll(".nav-link, .mobile-menu__link");
  const sections = Array.from(document.querySelectorAll("main > section[id]"));

  const setMenuOpen = (isOpen) => {
    if (!hamburgerBtn || !mobileMenu) return;
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileMenu.hidden = !isOpen;
  };

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", () => {
      const currentlyOpen = hamburgerBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenuOpen(false);
        hamburgerBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900 && !mobileMenu.hidden) {
        setMenuOpen(false);
      }
    });
  }

  const setActiveNav = (sectionId) => {
    allNavLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    }

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      scrollTopBtn.hidden = window.scrollY < 360;
    }

    // Ensure the last section highlights cleanly near the bottom of the page
    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight - scrollBottom < 60 && sections.length > 0) {
      setActiveNav(sections[sections.length - 1].id);
    }
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ---------- Scroll-to-Top Buttons ---------- */
function initScrollToTop() {
  const floatingBtn = document.getElementById("scrollTopBtn");
  const footerBtn = document.getElementById("footerBackToTop");

  [floatingBtn, footerBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener("click", scrollToTopSmoothly);
    }
  });
}

/* ---------- Reveal Animations ---------- */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/* ---------- Projects Gallery & Modal ---------- */
function initProjects() {
  const grid = document.getElementById("projectsGrid");
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImage = document.getElementById("modalImage");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalTags = document.getElementById("modalTags");
  const modalNote = document.getElementById("modalNote");
  const modalActions = document.getElementById("modalActions");

  if (!grid) return;

  let lastTriggerButton = null;

  const createTagChip = (label) => {
    const tag = document.createElement("span");
    tag.className = "project-tag";
    tag.textContent = label;
    return tag;
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerButton) {
      lastTriggerButton.focus();
      lastTriggerButton = null;
    }
  };

  const openModal = (project, triggerBtn) => {
    if (!modal) return;
    lastTriggerButton = triggerBtn;

    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalBadge.textContent = project.category
      ? `${project.badge} · ${project.category}`
      : project.badge;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.details || project.description;

    modalTags.replaceChildren(...project.technologies.map(createTagChip));
    modalActions.replaceChildren();

    if (project.projectUrl) {
      modalNote.hidden = false;
      modalNote.textContent = "External link is configured for this project.";
      const extLink = document.createElement("a");
      extLink.href = project.projectUrl;
      extLink.target = "_blank";
      extLink.rel = "noopener noreferrer";
      extLink.className = "btn btn--primary btn--sm";
      extLink.textContent = "Open Project Link";
      modalActions.appendChild(extLink);
    } else if (project.subtitle) {
      modalNote.hidden = false;
      modalNote.textContent = project.subtitle;
    } else {
      modalNote.hidden = true;
      modalNote.textContent = "";
    }

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "btn btn--secondary btn--sm";
    doneBtn.textContent = "Close Preview";
    doneBtn.addEventListener("click", closeModal);
    modalActions.appendChild(doneBtn);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  };

  const fragment = document.createDocumentFragment();
  grid.classList.toggle("projects__grid--single", PROJECTS_DATA.length === 1);

  PROJECTS_DATA.forEach((project) => {
    const card = document.createElement("article");
    card.className = project.featured
      ? "project-card project-card--featured reveal"
      : "project-card reveal";

    const media = document.createElement("div");
    media.className = "project-card__media";

    const previewFrame = document.createElement("button");
    previewFrame.type = "button";
    previewFrame.className = "project-card__preview-trigger";
    previewFrame.setAttribute("aria-label", `Open larger preview of ${project.title}`);

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.imageAlt;
    img.className = "project-card__img";
    img.loading = "lazy";

    previewFrame.appendChild(img);
    previewFrame.addEventListener("click", () => openModal(project, previewFrame));

    media.appendChild(previewFrame);

    const body = document.createElement("div");
    body.className = "project-card__body";

    const headerMeta = document.createElement("div");
    headerMeta.className = "project-card__meta";

    const badge = document.createElement("span");
    badge.className = "project-badge";
    badge.textContent = project.badge;
    headerMeta.appendChild(badge);

    if (project.category) {
      const category = document.createElement("span");
      category.className = "project-card__category";
      category.textContent = project.category;
      headerMeta.appendChild(category);
    }

    const title = document.createElement("h3");
    title.className = "project-card__title";
    title.textContent = project.title;

    body.append(headerMeta, title);

    if (project.subtitle) {
      const subtitle = document.createElement("p");
      subtitle.className = "project-card__subtitle";
      subtitle.textContent = project.subtitle;
      body.appendChild(subtitle);
    }

    const desc = document.createElement("p");
    desc.className = "project-card__desc";
    desc.textContent = project.description;

    const tagsWrap = document.createElement("div");
    tagsWrap.className = "project-tags";
    project.technologies.forEach((tech) => tagsWrap.appendChild(createTagChip(tech)));

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--primary project-card__btn";
    btn.textContent = "View Project";
    btn.addEventListener("click", () => openModal(project, btn));

    body.append(desc, tagsWrap, btn);
    card.append(media, body);
    fragment.appendChild(card);
  });

  grid.replaceChildren(fragment);

  if (modal && modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }
}

/* ---------- Functional Social Media Links ---------- */
function initSocialLinks() {
  const socialAnchors = document.querySelectorAll("a[data-social]");

  socialAnchors.forEach((anchor) => {
    const key = anchor.dataset.social;
    const rawValue = key ? socialLinks[key] : "";
    if (!rawValue) return;

    const isEmail = key === "email" || rawValue.startsWith("mailto:");
    const href = isEmail
      ? rawValue.startsWith("mailto:")
        ? rawValue
        : `mailto:${rawValue}`
      : /^https?:\/\//i.test(rawValue)
        ? rawValue
        : `https://${rawValue}`;

    anchor.href = href;

    if (isEmail) {
      anchor.removeAttribute("target");
      anchor.removeAttribute("rel");
    } else {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }

    const valueEl = anchor.querySelector(".social-link__value");
    if (valueEl) {
      valueEl.textContent = isEmail
        ? href.replace(/^mailto:/i, "")
        : href.replace(/^https?:\/\/(www\.)?/i, "");
    }
  });
}

/* ---------- Contact Form Validation & Honest Feedback ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fullName = document.getElementById("fullName");
  const emailAddress = document.getElementById("emailAddress");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const feedbackEl = document.getElementById("formFeedback");

  const fields = [
    {
      input: fullName,
      errorEl: document.getElementById("fullNameError"),
      validate: (val) => {
        if (!val) return "Please enter your full name.";
        if (val.length < 2) return "Full name must be at least 2 characters.";
        return "";
      }
    },
    {
      input: emailAddress,
      errorEl: document.getElementById("emailAddressError"),
      validate: (val) => {
        if (!val) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) return "Please enter a valid email address.";
        return "";
      }
    },
    {
      input: subject,
      errorEl: document.getElementById("subjectError"),
      validate: (val) => {
        if (!val) return "Please enter a subject.";
        if (val.length < 3) return "Subject must be at least 3 characters.";
        return "";
      }
    },
    {
      input: message,
      errorEl: document.getElementById("messageError"),
      validate: (val) => {
        if (!val) return "Please enter your message.";
        if (val.length < 10) return "Message must be at least 10 characters.";
        return "";
      }
    }
  ];

  const validateField = (field) => {
    const value = field.input.value.trim();
    const errorMessage = field.validate(value);

    field.errorEl.textContent = errorMessage;
    field.input.classList.toggle("is-invalid", Boolean(errorMessage));
    field.input.setAttribute("aria-invalid", errorMessage ? "true" : "false");

    return !errorMessage;
  };

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("is-invalid")) {
        validateField(field);
      }
    });
  });

  const renderFeedback = (submittedData) => {
    if (!feedbackEl) return;
    feedbackEl.replaceChildren();

    const title = document.createElement("p");
    title.className = "form-feedback__title";
    title.textContent = "Message validated successfully.";

    const desc = document.createElement("p");
    desc.className = "form-feedback__desc";
    desc.textContent =
      "Note: No backend email service is connected to this static portfolio yet, so your message was not transmitted over the network. You can copy your formatted message below or connect a form endpoint later.";

    const actions = document.createElement("div");
    actions.className = "form-feedback__actions";

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "btn btn--secondary btn--sm";
    copyBtn.textContent = "Copy Message";
    copyBtn.addEventListener("click", async () => {
      const formatted = [
        `Name: ${submittedData.name}`,
        `Email: ${submittedData.email}`,
        `Subject: ${submittedData.subject}`,
        "",
        submittedData.message
      ].join("\n");

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(formatted);
          copyBtn.textContent = "Copied to Clipboard";
        } else {
          copyBtn.textContent = "Clipboard Unavailable";
        }
      } catch {
        copyBtn.textContent = "Copy Not Permitted";
      }
    });

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.className = "btn btn--ghost btn--sm";
    resetBtn.textContent = "Clear Form";
    resetBtn.addEventListener("click", () => {
      form.reset();
      feedbackEl.hidden = true;
      fields.forEach((field) => {
        field.errorEl.textContent = "";
        field.input.classList.remove("is-invalid");
        field.input.removeAttribute("aria-invalid");
      });
    });

    actions.append(copyBtn, resetBtn);
    feedbackEl.append(title, desc, actions);
    feedbackEl.hidden = false;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalidField = null;
    let allValid = true;

    fields.forEach((field) => {
      const isValid = validateField(field);
      if (!isValid) {
        allValid = false;
        if (!firstInvalidField) {
          firstInvalidField = field.input;
        }
      }
    });

    if (!allValid) {
      if (feedbackEl) {
        feedbackEl.hidden = true;
      }
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    renderFeedback({
      name: fullName.value.trim(),
      email: emailAddress.value.trim(),
      subject: subject.value.trim(),
      message: message.value.trim()
    });
  });
}

/* ---------- Footer Year ---------- */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ---------- Initialize Portfolio ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initProfileImages();
  initProjects();
  initNavigation();
  initScrollToTop();
  initRevealAnimations();
  initSocialLinks();
  initContactForm();
  initCurrentYear();
});
