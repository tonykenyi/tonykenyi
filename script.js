const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navList = document.querySelector(".nav-list");
const rootElement = document.documentElement;
const heroTypeElement = document.querySelector(".typed-text");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-counter]");
const sliderItems = document.querySelectorAll(".project-slide");
const prevProject = document.querySelector(".project-prev");
const nextProject = document.querySelector(".project-next");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.querySelector(".page-header");
const contactForm = document.querySelector(".contact-form");

let currentProjectIndex = 0;
let typeIndex = 0;
let charIndex = 0;
let currentMessageIndex = 0;
const typingMessages = [
  "Securing digital ecosystems.",
  "Designing resilient IT systems and trusted experiences.",
  "Leading technology transformation.",
];

const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
const storedTheme = localStorage.getItem("tk-theme");
if (storedTheme) {
  rootElement.setAttribute("data-theme", storedTheme);
} else {
  rootElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
}

function updateThemeToggle() {
  const activeTheme = rootElement.getAttribute("data-theme");
  themeToggle.innerHTML = activeTheme === "dark" ? "☀️" : "🌙";
}

function setMobileMenu(open) {
  if (!navList || !menuToggle) return;
  navList.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.textContent = open ? "✕" : "☰";
  document.body.classList.toggle("menu-open", open);
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const nextTheme = rootElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  rootElement.setAttribute("data-theme", nextTheme);
  localStorage.setItem("tk-theme", nextTheme);
  updateThemeToggle();
});

if (menuToggle) {
  menuToggle.addEventListener("click", () => setMobileMenu(!navList?.classList.contains("open")));
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMobileMenu(false));
});

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thank you! Your message is ready to send. Please email hello@tonykenyi.com for direct contact.");
    contactForm.reset();
  });
}

function typeText() {
  const message = typingMessages[currentMessageIndex];
  if (charIndex <= message.length) {
    heroTypeElement.textContent = message.slice(0, charIndex);
    charIndex += 1;
    setTimeout(typeText, 60);
    return;
  }

  setTimeout(() => {
    charIndex = 0;
    currentMessageIndex = (currentMessageIndex + 1) % typingMessages.length;
    typeText();
  }, 2400);
}

typeText();

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function animateCounters() {
  const options = { threshold: 0.4 };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const targetValue = +counter.dataset.counter;
        const duration = 2000;
        let start = 0;
        const stepTime = Math.max(Math.floor(duration / targetValue), 20);

        const updateCounter = () => {
          start += 1;
          counter.textContent = start;
          if (start < targetValue) {
            setTimeout(updateCounter, stepTime);
          }
        };
        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  }, options);

  counters.forEach((counter) => counterObserver.observe(counter));
}

function initSlider() {
  function showProject(index) {
    sliderItems.forEach((slide, idx) => {
      slide.style.display = idx === index ? "grid" : "none";
    });
  }

  function nextSlide() {
    currentProjectIndex = (currentProjectIndex + 1) % sliderItems.length;
    showProject(currentProjectIndex);
  }

  prevProject.addEventListener("click", () => {
    currentProjectIndex = (currentProjectIndex - 1 + sliderItems.length) % sliderItems.length;
    showProject(currentProjectIndex);
  });

  nextProject.addEventListener("click", nextSlide);
  showProject(currentProjectIndex);
  setInterval(nextSlide, 7200);
}

function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.getAttribute("id");
        const link = document.querySelector(`.nav-link[href='#${id}']`);
        if (link) {
          link.classList.toggle("active", entry.isIntersecting);
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
}

function headerScrollEffect() {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    updateScrollProgress();
  });
}

function updateScrollProgress() {
  const progressBar = document.querySelector(".scroll-progress-bar");
  if (!progressBar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  progressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
}

function buttonRipple(event) {
  const target = event.currentTarget;
  const circle = document.createElement("span");
  const diameter = Math.max(target.clientWidth, target.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - target.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - target.offsetTop - radius}px`;
  circle.classList.add("ripple");

  const ripple = target.getElementsByClassName("ripple")[0];
  if (ripple) ripple.remove();
  target.appendChild(circle);
}

function setupButtonRipples() {
  document.querySelectorAll(".btn, .secondary-btn, .project-button").forEach((button) => {
    button.addEventListener("click", buttonRipple);
  });
}

function init() {
  revealOnScroll();
  animateCounters();
  initSlider();
  updateActiveNav();
  headerScrollEffect();
  updateScrollProgress();
  setupButtonRipples();
}

window.addEventListener("DOMContentLoaded", init);
