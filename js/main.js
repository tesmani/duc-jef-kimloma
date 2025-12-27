/* =========================
   GLOBAL HELPERS
========================= */
const qs = (el) => document.querySelector(el);
const qsa = (el) => document.querySelectorAll(el);


/* =========================
   SMOOTH SCROLLING
========================= */
qsa('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const target = qs(anchor.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});


/* =========================
   STICKY NAVBAR ON SCROLL
========================= */
const navbar = qs(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});


/* =========================
   SCROLL REVEAL ANIMATIONS
========================= */
const revealElements = qsa("section");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  revealElements.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < windowHeight - 120) {
      section.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* =========================
   SERVICE IMAGE HOVER (TOUCH SAFE)
========================= */
qsa(".service-card").forEach(card => {
  card.addEventListener("touchstart", () => {
    card.classList.add("hovered");
  });

  card.addEventListener("touchend", () => {
    setTimeout(() => card.classList.remove("hovered"), 500);
  });
});


/* =========================
   CLICK-TO-CALL CONFIRMATION
========================= */
qsa('a[href^="tel:"]').forEach(btn => {
  btn.addEventListener("click", e => {
    const confirmCall = confirm("Do you want to call Dr. Duc Jef Kimloma now?");
    if (!confirmCall) e.preventDefault();
  });
});


/* =========================
   FLOATING BOOK BUTTON
========================= */
const floatingBtn = qs(".floating-book");

if (floatingBtn) {
  floatingBtn.style.display = "none";

  window.addEventListener("scroll", () => {
    floatingBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
}


/* =========================
   NIGHT-TIME EMERGENCY HIGHLIGHT
========================= */
const emergencyCard = qs("#emergency");
const hour = new Date().getHours();

if (emergencyCard && (hour >= 20 || hour <= 6)) {
  emergencyCard.classList.add("emergency-active");
}


/* =========================
   PAGE LOAD FADE-IN
========================= */
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});


/* =========================
   PERFORMANCE SAFETY
========================= */
// Prevent accidental double-tap zoom on mobile buttons
qsa("button, a").forEach(el => {
  el.addEventListener("touchend", e => {
    e.preventDefault();
    el.click();
  });
});
