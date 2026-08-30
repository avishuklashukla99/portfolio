/* =========================================================
   AVI.DEV — PORTFOLIO JAVASCRIPT
   Matches the IDs/classes used in index.html
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Mobile navigation ---------- */
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      mobileToggle.classList.toggle("active");
      mobileToggle.setAttribute(
        "aria-expanded",
        navMenu.classList.contains("open") ? "true" : "false"
      );
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileToggle.classList.remove("active");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Navbar scroll effect ---------- */
  const navbarWrapper = document.querySelector(".navbar-wrapper");

  const handleNavbar = () => {
    if (!navbarWrapper) return;
    navbarWrapper.classList.toggle("scrolled", window.scrollY > 20);
  };

  handleNavbar();
  window.addEventListener("scroll", handleNavbar, { passive: true });

  /* ---------- Typing effect ---------- */
  const typingText = document.getElementById("typing-text");

  if (typingText) {
    const roles = [
      "Full-Stack Web Developer",
      "C++ Programmer",
      "Problem Solver",
      "Computer Science Student",
      "Web Developer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeSpeed = 75;
    const deleteSpeed = 42;
    const pauseAfterTyping = 1500;
    const pauseAfterDeleting = 450;

    const type = () => {
      const currentRole = roles[roleIndex];

      if (!deleting) {
        typingText.textContent = currentRole.slice(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
          deleting = true;
          setTimeout(type, pauseAfterTyping);
          return;
        }

        setTimeout(type, typeSpeed);
      } else {
        typingText.textContent = currentRole.slice(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(type, pauseAfterDeleting);
          return;
        }

        setTimeout(type, deleteSpeed);
      }
    };

    type();
  }

  /* ---------- Current year ---------- */
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* ---------- Copy-to-clipboard helper ---------- */
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;

    if (toastMessage) {
      toastMessage.textContent = message;
    }

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  };

  const copyText = async (text, message) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");

        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";

        document.body.appendChild(temp);

        temp.focus();
        temp.select();

        document.execCommand("copy");

        temp.remove();
      }

      showToast(message);
    } catch (error) {
      showToast("Could not copy. Please copy it manually.");
    }
  };

  /* ---------- Email / phone copy buttons ---------- */
  const emailCard = document.getElementById("copy-email-btn");
  const phoneCard = document.getElementById("copy-phone-btn");

  if (emailCard) {
    const copyButton = emailCard.querySelector(".copy-action-btn");

    if (copyButton) {
      copyButton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();

        copyText(
          emailCard.dataset.copy,
          "Email copied!"
        );
      });
    }
  }

  if (phoneCard) {
    const copyButton = phoneCard.querySelector(".copy-action-btn");

    if (copyButton) {
      copyButton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();

        copyText(
          phoneCard.dataset.copy,
          "Phone number copied!"
        );
      });
    }
  }

  /* ---------- Certificate modal ---------- */
  const modal = document.getElementById("certModal");
  const modalClose = document.getElementById("modalCloseBtn");
  const modalDone = document.getElementById("modalDoneBtn");

  const modalTitle = document.getElementById("modalCertTitle");
  const modalIssuer = document.getElementById("modalCertIssuer");
  const modalBadge = document.getElementById("modalCertBadge");
  const modalDesc = document.getElementById("modalCertDesc");
  const modalSkills = document.getElementById("modalCertSkills");

  const canvasCourseTitle =
    document.getElementById("canvasCourseTitle");

  const canvasIssuer =
    document.getElementById("canvasIssuer");

  const certificateCards =
    document.querySelectorAll(".certificate-card");

  const closeCertificateModal = () => {
    if (!modal) return;

    modal.classList.remove("active");

    modal.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.style.overflow = "";
  };

  const openCertificateModal = (card) => {
    if (!modal) return;

    const title =
      card.dataset.title ||
      card.querySelector(".cert-title")?.textContent ||
      "Certificate";

    const issuer =
      card.dataset.issuer ||
      card.querySelector(".cert-issuer")?.textContent ||
      "Verified Issuer";

    const date =
      card.dataset.date || "";

    const desc =
      card.dataset.desc ||
      card.querySelector(".cert-snippet")?.textContent ||
      "Certificate details.";

    const badge =
      card.dataset.badge ||
      "Verified Credential";

    const skills =
      (card.dataset.skills || "")
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

    if (modalTitle) {
      modalTitle.textContent = title;
    }

    if (modalIssuer) {
      modalIssuer.textContent = issuer;
    }

    if (modalBadge) {
      modalBadge.textContent =
        date
          ? `${badge} • ${date}`
          : badge;
    }

    if (modalDesc) {
      modalDesc.textContent = desc;
    }

    if (canvasCourseTitle) {
      canvasCourseTitle.textContent = title;
    }

    if (canvasIssuer) {
      canvasIssuer.textContent = issuer;
    }

    if (modalSkills) {
      modalSkills.innerHTML = "";

      skills.forEach((skill) => {
        const pill =
          document.createElement("span");

        pill.className =
          "modal-skill-pill";

        pill.textContent = skill;

        modalSkills.appendChild(pill);
      });
    }

    modal.classList.add("active");

    modal.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow = "hidden";
  };

  certificateCards.forEach((card) => {
    const button =
      card.querySelector(".btn-view-cert");

    if (button) {
      button.addEventListener("click", () => {
        openCertificateModal(card);
      });
    }
  });

  if (modalClose) {
    modalClose.addEventListener(
      "click",
      closeCertificateModal
    );
  }

  if (modalDone) {
    modalDone.addEventListener(
      "click",
      closeCertificateModal
    );
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeCertificateModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCertificateModal();
    }
  });

  /* ---------- Smooth anchor navigation ---------- */
  document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {
      link.addEventListener("click", (event) => {
        const id =
          link.getAttribute("href");

        if (!id || id === "#") return;

        const target =
          document.querySelector(id);

        if (target) {
          event.preventDefault();

          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      });
    });

  /* ---------- Active navigation item ---------- */
  const sections =
    document.querySelectorAll(
      "main section[id]"
    );

  const navLinks =
    document.querySelectorAll(
      ".nav-link"
    );

  if (
    sections.length &&
    navLinks.length
  ) {
    const sectionObserver =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            navLinks.forEach((link) => {
              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                  `#${entry.target.id}`
              );
            });
          });
        },
        {
          rootMargin:
            "-35% 0px -55% 0px",
          threshold: 0
        }
      );

    sections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealElements =
    document.querySelectorAll(
      ".section-header, " +
      ".bento-card, " +
      ".skill-category-card, " +
      ".project-card, " +
      ".certificate-card, " +
      ".timeline-item, " +
      ".cv-wrapper, " +
      ".contact-wrapper"
    );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const revealObserver =
      new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            entry.target.classList.add(
              "revealed"
            );

            observer.unobserve(
              entry.target
            );
          });
        },
        {
          threshold: 0.08
        }
      );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("revealed");
    });
  }

  /* ---------- Contact form UX ---------- */
  const contactForm =
    document.getElementById(
      "contact-form"
    );

  if (contactForm) {
    contactForm.addEventListener(
      "submit",
      () => {
        const submitButton =
          contactForm.querySelector(
            'button[type="submit"]'
          );

        if (submitButton) {
          const text =
            submitButton.querySelector(
              "span"
            );

          if (text) {
            text.textContent =
              "Opening Email...";
          }
        }
      }
    );
  }
});