/* =========================
   PROFESSIONAL PORTFOLIO JS
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  if (!toggleBtn) {
    console.error("Theme toggle button not found!");
    return;
  }

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    body.classList.add("light");
    toggleBtn.textContent = "☀️";
  }

  // Toggle theme
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light");

    if (body.classList.contains("light")) {
      toggleBtn.textContent = "☀️";
      localStorage.setItem("theme", "light");
    } else {
      toggleBtn.textContent = "🌙";
      localStorage.setItem("theme", "dark");
    }
  });



  /* =========================
     NAVBAR SCROLL EFFECT
  ========================= */
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  /* =========================
     ACTIVE NAV LINK
  ========================= */
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar ul li a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  /* =========================
     SMOOTH SCROLL (Fallback)
  ========================= */
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* =========================
     SCROLL REVEAL EFFECT
  ========================= */
  const revealElements = document.querySelectorAll(
    ".hero-text, .hero-img, .section h2, .section p, .project-card, .skills span"
  );

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 80) {
        el.classList.add("reveal");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

});
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const mailtoLink = `mailto:albert@email.com?subject=Portfolio Inquiry from ${encodeURIComponent(
    name
  )}&body=${encodeURIComponent(message)}%0A%0AFrom: ${encodeURIComponent(
    email
  )}`;

  window.location.href = mailtoLink;
}); 
emailjs.sendForm('service_id', 'template_id', '#contact-form', 'user_id')
  .then(() => alert('Message sent!'), (err) => alert('Error: ' + err));


