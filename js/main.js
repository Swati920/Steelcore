/* ============================================================
   STEELCORE — main.js  (updated for Node.js backend)
   Form now POSTs to Express API instead of EmailJS directly.
   ============================================================ */

/* ── API endpoint ───────────────────────────────────────────
   Change this to your live server URL when you deploy.
   e.g. "https://api.steelcore.in/api/contact"
──────────────────────────────────────────────────────────── */
const API_URL = "http://localhost:5000/api/contact";


/* ══════════════════════════════════════════════════════════
   NAVBAR — Hamburger toggle
══════════════════════════════════════════════════════════ */
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("open");
}

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navMenu").classList.remove("open");
  });
});


/* ══════════════════════════════════════════════════════════
   SCROLL ANIMATIONS
══════════════════════════════════════════════════════════ */
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".fade-up").forEach((el) => fadeObserver.observe(el));


/* ══════════════════════════════════════════════════════════
   FORM — Validation helpers
══════════════════════════════════════════════════════════ */
function toggleError(id, show) {
  document.getElementById(id).classList.toggle("show", show);
}

function validateForm() {
  let isValid = true;

  const name    = document.getElementById("name");
  const email   = document.getElementById("email");
  const message = document.getElementById("message");

  // Name check
  if (!name.value.trim()) {
    toggleError("nameErr", true);
    isValid = false;
  } else {
    toggleError("nameErr", false);
  }

  // Email check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value)) {
    toggleError("emailErr", true);
    isValid = false;
  } else {
    toggleError("emailErr", false);
  }

  // Message check
  if (!message.value.trim()) {
    toggleError("messageErr", true);
    isValid = false;
  } else {
    toggleError("messageErr", false);
  }

  return isValid;
}


/* ══════════════════════════════════════════════════════════
   FORM — Submit to Node.js backend
══════════════════════════════════════════════════════════ */
document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  // Stop if validation fails
  if (!validateForm()) return;

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled    = true;
  submitBtn.textContent = "Sending…";

  try {
    // Build payload
    const payload = {
      name:           document.getElementById("name").value.trim(),
      email:          document.getElementById("email").value.trim(),
      phone:          document.getElementById("phone").value.trim(),
      material:       document.getElementById("material").value,
      message:        document.getElementById("message").value.trim(),
      recaptchaToken: "skip-for-now",
    };

    // POST to Express API
    const response = await fetch(API_URL, {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(payload),
    });

    const data = await response.json();

    if (data.success) {
      // Show success banner and reset form
      document.getElementById("successBanner").classList.add("show");
      this.reset();
    } else {
      // Show validation errors from server
      const errMsg = data.errors
        ? data.errors.map((e) => e.message).join("\n")
        : data.message;
      alert(errMsg);
    }

  } catch (error) {
    console.error("Form submission error:", error);
    alert("Network error. Please check your connection and try again.");

  } finally {
    // Re-enable button
    submitBtn.disabled    = false;
    submitBtn.textContent = "Send Message →";
  }
});