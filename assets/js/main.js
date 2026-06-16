/* ============================================================
   InkMaker Pro — main.js
   Add your custom JavaScript here.
   This file is already linked in all HTML pages.
   ============================================================ */

/* ── Active nav link highlight ──────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });
});

/* ── Smooth scroll for anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ── Contact form feedback ───────────────────────────────── */
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = form.querySelector(".form-submit, .btn-primary");
    if (btn) {
      btn.textContent = "Sent ✓";
      btn.style.background = "#3cf0d4";
      setTimeout(() => {
        btn.textContent = "Send Message";
        btn.style.background = "";
      }, 3000);
    }
  });
}
