// ========== TYPING EFFECT TEXT ==========
const typingText = document.getElementById("typingText");

const roles = [
  "CS Student & Developer",
  "Future SDE",
  "DSA & CP Enthusiast",
  "Web / App Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const typingSpeed = 120;
const deletingSpeed = 60;
const delayBetweenWords = 1200;

function type() {
  if (!typingText) return;

  const current = roles[roleIndex];
  if (!deleting) {
    typingText.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      deleting = true;
      setTimeout(type, delayBetweenWords);
      return;
    }
  } else {
    typingText.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(type, deleting ? deletingSpeed : typingSpeed);
}

type();

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll(".reveal");

function handleScrollReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", handleScrollReveal);
window.addEventListener("load", handleScrollReveal);

// ========== MOBILE NAV TOGGLE ==========
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  // close nav on link click (mobile)
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

// ========== FOOTER YEAR ==========
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ========== DARK / LIGHT THEME TOGGLE ==========
const themeToggleBtn = document.getElementById("themeToggle");
const body = document.body;

function setTheme(theme) {
  body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  const icon = themeToggleBtn.querySelector("i");
  if (theme === "light") {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light" || savedTheme === "dark") {
  setTheme(savedTheme);
} else {
  setTheme("dark");
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const current = body.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(current);
  });
}
