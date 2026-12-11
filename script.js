// 1. Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Lookbook Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const lookCards = document.querySelectorAll(".look-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    lookCards.forEach((card) => {
      const category = card.dataset.category;
      const matches = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// 3. Appointment Form Validation & Confirmation
const bookingForm = document.getElementById("bookingForm");
const dateInput = document.getElementById("preferredDate");

// Prevent selecting past dates
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

function setError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message;
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    const preferredDate = document.getElementById("preferredDate").value;
    const mode = document.getElementById("mode").value;
    const confirmationBox = document.getElementById("formConfirmation");

    let isValid = true;

    setError("nameError", "");
    setError("phoneError", "");
    setError("serviceError", "");
    setError("dateError", "");

    if (fullName.length < 2) {
      setError("nameError", "Please enter your full name.");
      isValid = false;
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 7) {
      setError("phoneError", "Please enter a valid phone number.");
      isValid = false;
    }

    if (!serviceType) {
      setError("serviceError", "Please choose a stitching service.");
      isValid = false;
    }

    if (!preferredDate) {
      setError("dateError", "Please pick a preferred date.");
      isValid = false;
    }

    if (!isValid) {
      confirmationBox.hidden = true;
      return;
    }

    confirmationBox.hidden = false;
    confirmationBox.textContent =
      `Request received for ${fullName} (${serviceType}, ${mode}) on ${preferredDate}. ` +
      `We will reach out at ${phone} to confirm your slot.`;

    bookingForm.reset();
  });
}

// 4. Current Footer Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}