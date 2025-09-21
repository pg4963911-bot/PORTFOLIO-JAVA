// script.js - interactivity for Task 3

// --- helper selectors ---
const header = document.getElementById('main-header');
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const darkToggle = document.getElementById('dark-toggle');
const yearSpan = document.getElementById('year');

// set current year
yearSpan.textContent = new Date().getFullYear();

// -------------- SCROLL: change navbar style and set active menu ----------------
function onScroll() {
  const scrollY = window.scrollY || window.pageYOffset;
  // change header background after 60px scroll
  if (scrollY > 60) {
    header.classList.add('sticky-scrolled');
  } else {
    header.classList.remove('sticky-scrolled');
  }

  // highlight active link based on sections in view
  // get sections and find which is nearest to top of viewport
  let sections = [];
  document.querySelectorAll('section[id]').forEach(s => sections.push(s));
  let currentId = '';
  for (let sec of sections) {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom > 120) {
      currentId = sec.id;
      break;
    }
  }

  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);

// -------------- Mobile menu toggle ----------------
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close menu when clicking a nav link (mobile friendly)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// -------------- Contact form validation ----------------
const form = document.getElementById('contactForm');
const inputName = document.getElementById('name');
const inputEmail = document.getElementById('email');
const inputMessage = document.getElementById('message');

const errName = document.getElementById('error-name');
const errEmail = document.getElementById('error-email');
const errMessage = document.getElementById('error-message');
const successMsg = document.getElementById('form-success');

function validateEmail(email) {
  // robust but simple regex for validation
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return re.test(String(email).toLowerCase());
}

function clearErrors() {
  errName.textContent = '';
  errEmail.textContent = '';
  errMessage.textContent = '';
  successMsg.textContent = '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();
  let valid = true;

  if (!inputName.value.trim()) {
    errName.textContent = 'Please enter your name.';
    valid = false;
  }

  if (!inputEmail.value.trim()) {
    errEmail.textContent = 'Please enter your email.';
    valid = false;
  } else if (!validateEmail(inputEmail.value.trim())) {
    errEmail.textContent = 'Enter a valid email address.';
    valid = false;
  }

  if (!inputMessage.value.trim()) {
    errMessage.textContent = 'Please write a message.';
    valid = false;
  } else if (inputMessage.value.trim().length < 10) {
    errMessage.textContent = 'Message should be at least 10 characters.';
    valid = false;
  }

  if (!valid) return;

  // If valid, show success and reset form
  successMsg.textContent = 'Message ready to send (demo).';
  form.reset();

  // NOTE: For real sending, integrate with an API (EmailJS / Netlify forms / server).
});

// -------------- Dark mode toggle with localStorage ----------------
const THEME_KEY = 'preferred-theme';

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    darkToggle.setAttribute('aria-pressed', 'true');
    darkToggle.textContent = 'Light';
  } else {
    document.documentElement.removeAttribute('data-theme');
    darkToggle.setAttribute('aria-pressed', 'false');
    darkToggle.textContent = 'Dark';
  }
}

function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    // optional: adopt system pref
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }
}

darkToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const newTheme = isDark ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});

loadTheme();

// -------------- Smooth scroll behavior for links (optional) --------------
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
