// 1. Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu after clicking a navigation link on mobile
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Project Status Filter (All / In Progress / Planned)
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selectedFilter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    projectCards.forEach((card) => {
      const cardStatus = card.dataset.status;
      const shouldShow = selectedFilter === "all" || cardStatus === selectedFilter;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// 3. Scope Brief Modal for Roadmap Slots
const briefModal = document.getElementById("briefModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");
const briefTriggers = document.querySelectorAll(".brief-trigger");

function closeBriefModal() {
  if (!briefModal) return;
  briefModal.classList.remove("open");
  briefModal.setAttribute("aria-hidden", "true");
}

briefTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!briefModal || !modalTitle || !modalBody) return;
    modalTitle.textContent = trigger.dataset.title || "Project Note";
    modalBody.textContent = trigger.dataset.body || "";
    briefModal.classList.add("open");
    briefModal.setAttribute("aria-hidden", "false");
  });
});

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeBriefModal);
}

if (briefModal) {
  briefModal.addEventListener("click", (event) => {
    if (event.target === briefModal) {
      closeBriefModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeBriefModal();
  }
});

// 4. One-Click Copy Email
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

if (copyEmailBtn && copyFeedback) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = `Copied ${email} to clipboard.`;
    } catch {
      copyFeedback.textContent = `Email: ${email}`;
    }
  });
}

// 5. Dynamic Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}