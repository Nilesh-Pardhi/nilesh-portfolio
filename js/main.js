/**
 * ==============================================================================
 * NILESH PARDHI - PORTFOLIO INTERACTIVITY SCRIPT (main.js)
 * High-performance, clean vanilla JavaScript for interactions, 
 * modal project deep dives, 3D tilt, and configuration binding.
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initConfigurationBindings();
  initNavbarScrollAndSpy();
  initMobileMenu();
  initTypingCycle();
  initPhotoTilt();
  initSkillsFilter();
  initProjectsFilter();
  initProjectModals();
  initCertModals();
  initContactForm();
  initBackToTop();
  initScrollReveal();
});

/* ==============================================================================
   1. BIND DATA FROM CONFIG.JS
   ============================================================================== */
function initConfigurationBindings() {
  const config = window.PORTFOLIO_CONFIG;
  if (!config) return;

  // Profile image
  const profileImg = document.getElementById("hero-profile-img");
  if (profileImg && config.personal.photoPath) {
    profileImg.src = config.personal.photoPath;
  }

  // Resume Download Buttons (Navbar, Hero, Mobile Drawer)
  const resumeBtns = document.querySelectorAll(".btn-resume-download");
  resumeBtns.forEach(btn => {
    if (config.personal.resumePath) {
      btn.setAttribute("href", config.personal.resumePath);
      btn.setAttribute("download", config.personal.resumeFileName || "Nilesh_Pardhi_Data_Analyst_Resume.pdf");
    }
    btn.addEventListener("click", () => {
      showToast("Downloading resume. Replace assets/resume.pdf with your latest PDF anytime.");
    });
  });

  // Social Links
  document.querySelectorAll(".link-linkedin").forEach(el => {
    el.href = config.socialLinks.linkedin || "#";
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll(".link-github").forEach(el => {
    el.href = config.socialLinks.github || "#";
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll(".link-leetcode").forEach(el => {
    el.href = config.socialLinks.leetcode || "#";
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll(".link-email").forEach(el => {
    el.href = `mailto:${config.socialLinks.email}`;
  });

  // Phone placeholder binding
  const phoneEl = document.getElementById("contact-phone-val");
  if (phoneEl && config.personal.phone) {
    phoneEl.textContent = config.personal.phone;
  }

  // Project GitHub buttons
  const projectBtnMap = {
    "btn-gh-cricket": config.projects.cricket?.githubUrl,
    "btn-gh-jobmarket": config.projects.jobMarket?.githubUrl,
    "btn-gh-superstore": config.projects.superstore?.githubUrl
  };

  Object.entries(projectBtnMap).forEach(([btnId, url]) => {
    const btn = document.getElementById(btnId);
    if (btn && url) {
      btn.href = url;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
    }
  });

  // Certification lightbox is initialized independently in initCertModals()
}

function initCertModals() {
  const certModal = document.getElementById("cert-modal");
  const certModalCloseBtn = document.getElementById("cert-modal-close-btn");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalSubtitle = document.getElementById("cert-modal-subtitle");
  const certModalIdBadge = document.getElementById("cert-modal-id-badge");
  const certModalImage = document.getElementById("cert-modal-image");
  const certModalOpenLink = document.getElementById("cert-modal-open-link");

  function openCertModal(cert) {
    if (!certModal || !cert) return;
    if (certModalTitle) certModalTitle.textContent = cert.title || "Certificate";
    if (certModalSubtitle) {
      const trainerPart = cert.trainer ? ` • Trainer: ${cert.trainer}` : "";
      certModalSubtitle.textContent = `${cert.issuer || ""}${trainerPart}${cert.date ? ` • ${cert.date}` : ""}`;
    }
    if (certModalIdBadge) {
      certModalIdBadge.textContent = cert.certificateId ? `ID: ${cert.certificateId}` : "Verified";
    }
    if (certModalImage) {
      certModalImage.src = cert.imagePath || "";
      certModalImage.alt = `${cert.title || "Certificate"} - ${cert.issuer || ""}`;
    }
    if (certModalOpenLink) {
      certModalOpenLink.href = cert.imagePath || "#";
    }
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (certModalCloseBtn) {
    certModalCloseBtn.addEventListener("click", closeCertModal);
  }
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal && certModal.classList.contains("open")) {
      closeCertModal();
    }
  });

  const certImageFallbacks = {
    excelAi: "assets/certificates/cert-excel-ai-skillcourse.jpg",
    powerBi: "assets/certificates/cert-powerbi-skillcourse.jpg",
    genAiAnalyst: "assets/certificates/cert-genai-simplilearn.jpg",
    codsoftInternship: "assets/certificates/cert-codsoft-internship.jpg"
  };

  document.querySelectorAll(".cert-link-btn").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const key = trigger.getAttribute("data-cert-key");
      const configCert = window.PORTFOLIO_CONFIG?.certifications?.[key];
      const card = trigger.closest(".cert-card");

      const cert = {
        title: configCert?.title || card?.querySelector(".cert-title")?.textContent?.trim() || "Certificate",
        issuer: configCert?.issuer || card?.querySelector(".cert-issuer")?.textContent?.trim() || "",
        trainer: configCert?.trainer || "",
        date: configCert?.date || card?.querySelector(".cert-date")?.textContent?.trim() || "",
        certificateId: configCert?.certificateId || card?.querySelector(".cert-id-val")?.textContent?.trim() || "",
        imagePath: configCert?.imagePath || certImageFallbacks[key] || ""
      };

      if (cert.imagePath) {
        openCertModal(cert);
      } else if (configCert?.certificateUrl) {
        window.open(configCert.certificateUrl, "_blank", "noopener,noreferrer");
      } else {
        showToast(`Certificate ID ${cert.certificateId || ""} verified.`);
      }
    });
  });
}

/* ==============================================================================
   2. NAVBAR SCROLL EFFECT & SCROLLSPY
   ============================================================================== */
function initNavbarScrollAndSpy() {
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Add background blur and shadow when scrolled
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  // IntersectionObserver for active section highlight
  const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          const href = link.getAttribute("href");
          if (href === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==============================================================================
   3. MOBILE HAMBURGER MENU
   ============================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-cta");

  if (!toggleBtn || !mobileMenu) return;

  function toggleMenu() {
    const isOpen = toggleBtn.classList.toggle("open");
    mobileMenu.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", isOpen);
  }

  toggleBtn.addEventListener("click", toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      toggleBtn.classList.remove("open");
      mobileMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", false);
    });
  });
}

/* ==============================================================================
   4. DYNAMIC TEXT CYCLING
   ============================================================================== */
function initTypingCycle() {
  const textElement = document.getElementById("cycling-text-element");
  if (!textElement) return;

  const phrases = [
    "Competitive Data Analyst",
    "Data Storyteller",
    "Business Intelligence Explorer",
    "Problem Solver with Python & SQL"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 70;
  const deleteSpeed = 38;
  const holdDelay = 2200;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      textElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(type, holdDelay);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 350);
    } else {
      setTimeout(type, isDeleting ? deleteSpeed : typeSpeed);
    }
  }

  type();
}

/* ==============================================================================
   5. PROFILE PHOTO 3D MOUSE TILT EFFECT
   ============================================================================== */
function initPhotoTilt() {
  const tiltCard = document.querySelector(".photo-card-tilt");
  const container = document.querySelector(".hero-photo-wrapper");

  if (!tiltCard || !container) return;

  // Only apply tilt on desktop with hover capability
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  container.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / (rect.height / 2)) * 8; // Max 8 deg
    const rotY = (x / (rect.width / 2)) * 8;

    tiltCard.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  container.addEventListener("mouseleave", () => {
    tiltCard.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
}

/* ==============================================================================
   6. SKILLS CATEGORY FILTER
   ============================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll(".skills-tab-btn");
  const cards = document.querySelectorAll(".skill-category-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-category");

      cards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "block";
          setTimeout(() => { card.style.opacity = "1"; card.style.transform = "translateY(0)"; }, 20);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => { card.style.display = "none"; }, 200);
        }
      });
    });
  });
}

/* ==============================================================================
   6B. PROJECTS TOOL FILTER
   ============================================================================== */
function initProjectsFilter() {
  const filterBtns = document.querySelectorAll(".project-tab-btn");
  const projectCards = document.querySelectorAll(".pcard");

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const tools = (card.getAttribute("data-tools") || "").split(" ");
        if (filter === "all" || tools.includes(filter)) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/* ==============================================================================
   7. PROJECT DEEP DIVE MODAL
   ============================================================================== */
const PROJECT_MODAL_DATA = {
  superstore: {
    title: "E-Commerce Superstore Sales Analysis",
    subtitle: "Retail Sales, Customer Behavior & Regional Profitability",
    githubUrl: "https://github.com/Nilesh-Pardhi/E-Commerce-Sales-Analysis.git",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL", "Power BI"],
    problem: "Retail businesses generate large amounts of sales data, but without proper analysis, it becomes difficult to identify profitable products, understand customer purchasing patterns, track regional performance, and make informed business decisions.",
    objectives: [
      "Understand overall sales performance.",
      "Identify profitable and loss-making products.",
      "Analyze customer purchasing behavior.",
      "Evaluate regional sales performance.",
      "Identify monthly and yearly sales trends.",
      "Understand category and sub-category performance."
    ],
    approach: [
      "Cleaned and prepared raw sales data using Python.",
      "Used Pandas for data manipulation.",
      "Performed Exploratory Data Analysis (EDA).",
      "Used SQL for business-related queries.",
      "Created visualizations and Power BI dashboards.",
      "Identified important KPIs and business insights."
    ],
    businessValue: "Helps retail businesses understand revenue and profitability patterns, identify underperforming products, improve sales strategies, and make data-driven decisions."
  },
  jobmarket: {
    title: "AI Job Market Intelligence Platform",
    subtitle: "Hiring Trends, Technical Skill Demand & Salary Patterns",
    githubUrl: "https://github.com/Nilesh-Pardhi/AI_Job_Market_Intelligece_Platform.git",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "SQL", "Data Visualization"],
    problem: "Students and job seekers often struggle to understand which technical skills are currently demanded by employers, which AI-related roles offer better opportunities, and what salary expectations exist in the job market.",
    objectives: [
      "Analyze AI-related job roles.",
      "Identify the most demanded technical skills.",
      "Understand salary distributions.",
      "Explore job market trends.",
      "Compare different job categories.",
      "Identify skills that can help job seekers prepare for careers."
    ],
    approach: [
      "Processed and cleaned job market datasets.",
      "Used Python and Pandas for data analysis.",
      "Performed Exploratory Data Analysis (EDA).",
      "Used SQL to answer business questions.",
      "Analyzed salary and skill-demand patterns.",
      "Created data visualizations to communicate findings."
    ],
    businessValue: "Helps students, job seekers, and career planners understand AI job market requirements and make more informed career development decisions."
  },
  cricket: {
    title: "ICC Men's Cricket World Cup 2023 Analysis",
    subtitle: "Team Performance, Batting/Bowling Stats & Tournament Trends",
    githubUrl: "https://github.com/Nilesh-Pardhi/ICC-World-Cup-2023-Analysis.git",
    tech: ["Python", "Pandas", "SQL", "MySQL", "Power BI", "Matplotlib"],
    problem: "Cricket teams, analysts, and sports enthusiasts need structured match statistics to compare team performance, evaluate player contributions, identify match-winning patterns, and understand tournament trends.",
    objectives: [
      "Analyze match outcomes.",
      "Compare team performance.",
      "Evaluate batting performance.",
      "Analyze bowling statistics.",
      "Identify top-performing players.",
      "Understand winning patterns.",
      "Explore tournament trends."
    ],
    approach: [
      "Cleaned and prepared match and delivery datasets.",
      "Used Python and Pandas for data analysis.",
      "Used SQL and MySQL for business queries.",
      "Applied joins, aggregations, CTEs, subqueries, and window functions.",
      "Created visualizations and developed Power BI-based analytical reporting."
    ],
    businessValue: "Helps cricket analysts and enthusiasts evaluate player performance, understand team strengths, compare match statistics, and identify performance patterns."
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const viewBtns = document.querySelectorAll(".btn-view-project");

  if (!modalBackdrop) return;

  function openModal(projectId) {
    const data = PROJECT_MODAL_DATA[projectId];
    if (!data) return;

    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-subtitle").textContent = data.subtitle;
    document.getElementById("modal-problem").textContent = data.problem;

    const techWrapper = document.getElementById("modal-tech-tags");
    techWrapper.innerHTML = data.tech.map(t => `<span class="tech-tag">${t}</span>`).join("");

    const objectivesList = document.getElementById("modal-objectives-list");
    objectivesList.innerHTML = data.objectives.map(item => `<li>${item}</li>`).join("");

    const approachList = document.getElementById("modal-approach-list");
    approachList.innerHTML = data.approach.map(item => `<li>${item}</li>`).join("");

    const businessValueEl = document.getElementById("modal-business-value");
    businessValueEl.textContent = data.businessValue;

    const ghLink = document.getElementById("modal-github-link");
    if (ghLink && data.githubUrl) {
      ghLink.href = data.githubUrl;
    }

    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  viewBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-project-id");
      openModal(pid);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

function initContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  const statusNotice = document.getElementById("form-status-notice");
  const submitBtn = document.getElementById("contact-submit-btn") || form?.querySelector("button[type='submit']");
  if (!form || !submitBtn) return;

  const originalBtnContent = submitBtn.innerHTML;

  const fields = {
    name: {
      input: document.getElementById("form-name") || form.elements["name"],
      error: document.getElementById("err-name"),
      validate: (val) => val.trim().length >= 2
    },
    email: {
      input: document.getElementById("form-email") || form.elements["email"],
      error: document.getElementById("err-email"),
      validate: (val) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val.trim())
    },
    subject: {
      input: document.getElementById("form-subject") || form.elements["subject"],
      error: document.getElementById("err-subject"),
      validate: (val) => val.trim().length >= 2
    },
    message: {
      input: document.getElementById("form-message") || form.elements["message"],
      error: document.getElementById("err-message"),
      validate: (val) => val.trim().length >= 10
    }
  };

  // Clear validation error on typing or focus
  Object.values(fields).forEach(({ input, error }) => {
    if (!input) return;
    const clearError = () => {
      input.classList.remove("input-error");
      if (error) error.classList.remove("error");
    };
    input.addEventListener("input", clearError);
    input.addEventListener("change", clearError);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Hide any previous submission status
    if (statusNotice) {
      statusNotice.className = "form-status-notice";
      statusNotice.innerHTML = "";
    }

    const name = fields.name.input ? fields.name.input.value.trim() : "";
    const email = fields.email.input ? fields.email.input.value.trim() : "";
    const subject = fields.subject.input ? fields.subject.input.value.trim() : "";
    const message = fields.message.input ? fields.message.input.value.trim() : "";
    const gotcha = document.getElementById("form-gotcha")?.value || "";

    // 1. Client-Side Field Validation
    let isValid = true;
    let firstInvalid = null;

    Object.entries(fields).forEach(([key, { input, error, validate }]) => {
      const val = input ? input.value : "";
      if (!validate(val)) {
        isValid = false;
        if (input) input.classList.add("input-error");
        if (error) error.classList.add("error");
        if (!firstInvalid && input) firstInvalid = input;
      } else {
        if (input) input.classList.remove("input-error");
        if (error) error.classList.remove("error");
      }
    });

    if (!isValid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // 2. Prevent duplicate submissions and show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add("btn-loading");
    submitBtn.innerHTML = `
      <span class="btn-spinner"></span>
      <span>Sending Message...</span>
    `;

    const config = window.PORTFOLIO_CONFIG?.contactForm || {};
    const recipient = config.recipientEmail || "npardhi83@gmail.com";
    const endpoint = config.endpoint || "/api/contact";

    const submissionTimestamp = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const mailtoFallbackUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Nilesh,\n\nFrom: ${name} (${email})\nDate: ${submissionTimestamp}\n\nMessage:\n${message}`)}`;

    try {
      // 3. Send request to server-side Resend API endpoint
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _gotcha: gotcha
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        // Success state: message delivered via Resend
        if (statusNotice) {
          statusNotice.className = "form-status-notice success";
          statusNotice.innerHTML = `
            <div style="display:flex; align-items:flex-start; gap:10px;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0; margin-top:2px;">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <div>
                <strong>Message sent successfully!</strong><br>
                Thank you, <em>${escapeHtml(name)}</em>. Your inquiry has been delivered directly to <strong>${recipient}</strong> via Resend. I will respond to your email promptly.
              </div>
            </div>
          `;
        }

        form.reset();
        showToast("Thank you! Your message was sent successfully.");
      } else {
        // Handle server-side or configuration errors
        if (data.missingConfig) {
          if (statusNotice) {
            statusNotice.className = "form-status-notice info";
            statusNotice.innerHTML = `
              <div style="display:flex; flex-direction:column; gap:8px;">
                <div style="font-weight:600; display:flex; align-items:center; gap:8px;">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                  Resend API Key Pending Setup
                </div>
                <div style="font-size:0.85rem; color:var(--text-secondary); line-height:1.5;">
                  The Resend integration is ready. To send emails automatically, define <code>RESEND_API_KEY</code>, <code>CONTACT_EMAIL</code>, and <code>RESEND_FROM_EMAIL</code> in your server's <code>.env</code> file or deployment dashboard.
                </div>
                <div>
                  <a href="${mailtoFallbackUrl}" class="btn btn-secondary" style="display:inline-flex; align-items:center; gap:8px; padding:8px 16px; font-size:0.84rem; margin-top:4px;">
                    <span>Send directly via Email Client</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                  </a>
                </div>
              </div>
            `;
          }
          showToast("RESEND_API_KEY pending on server. Direct mailto link ready.");
        } else {
          const errorMessage = data.error || `Server responded with status ${response.status}`;
          throw new Error(errorMessage);
        }
      }
    } catch (err) {
      console.error("Resend API Submission Error:", err);

      // Preserving entered message when error occurs
      if (statusNotice) {
        statusNotice.className = "form-status-notice error";
        statusNotice.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:6px;">
            <div style="font-weight:600; display:flex; align-items:center; gap:8px;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
              Delivery issue encountered
            </div>
            <div style="font-size:0.85rem; color:var(--text-secondary); line-height:1.45;">
              ${escapeHtml(err.message || "Could not deliver the message at this time.")}
              Your typed message is preserved below. You can try submitting again or send directly:
            </div>
            <div>
              <a href="${mailtoFallbackUrl}" class="btn btn-secondary" style="display:inline-flex; align-items:center; gap:6px; padding:6px 14px; font-size:0.82rem; margin-top:4px;">
                <span>Send via Mail Client</span>
              </a>
            </div>
          </div>
        `;
      }
      showToast("Delivery failed. Your message was preserved.");
    } finally {
      // Re-enable submit button and restore text
      submitBtn.disabled = false;
      submitBtn.classList.remove("btn-loading");
      submitBtn.innerHTML = originalBtnContent;
    }
  });
}

/* ==============================================================================
   9. BACK TO TOP BUTTON
   ============================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById("btn-back-to-top");
  if (!backToTopBtn) return;

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* ==============================================================================
   10. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ============================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-fade-up");
  if (!revealElements.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealElements.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: "0px 0px -40px 0px",
    threshold: 0.1
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==============================================================================
   11. TOAST NOTIFICATION UTILITY
   ============================================================================== */
function showToast(message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  container.appendChild(toast);

  // Trigger show
  setTimeout(() => toast.classList.add("show"), 20);

  // Hide & remove
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 350);
  }, 4000);
}
