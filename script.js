document.documentElement.classList.add("js-enabled");

/* Scroll reveal for content blocks */
const revealTargets = document.querySelectorAll(".reveal-block");

if (!("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
  const revealOnScroll = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealOnScroll.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealTargets.forEach((target) => revealOnScroll.observe(target));
}

/* Contact form via EmailJS */
const contactForm = document.getElementById("contact-form");

function initContactForm() {
  if (!contactForm || typeof emailjs === "undefined") {
    return;
  }

  emailjs.init("gKMn8vYEv-g0eG-Q4");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name")?.value.trim() ?? "";
    const email = document.getElementById("email")?.value.trim() ?? "";
    const message = document.getElementById("message")?.value.trim() ?? "";

    emailjs
      .send("service_o0sd0kn", "template_nxwqn9d", {
        name,
        email,
        message,
      })
      .then(() => {
        contactForm.reset();
        alert("Your message was sent successfully!");
      })
      .catch(() => {
        alert("Failed to send message. Please try again.");
      });
  });
}

initContactForm();

/* Mobile navigation toggle */
const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".main-nav a");

function closeNavigation() {
  siteHeader?.classList.remove("nav-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

navToggle?.addEventListener("click", () => {
  const isOpen = siteHeader?.classList.toggle("nav-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavigation);
});