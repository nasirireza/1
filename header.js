const siteHeader = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.nav-link');

function updateHeader() {
  if (window.scrollY > 20) {
    siteHeader.classList.add('scrolled');
  } else {
    siteHeader.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', () => {
  if (!window._headerTicking) {
    window.requestAnimationFrame(() => {
      updateHeader();
      window._headerTicking = false;
    });
    window._headerTicking = true;
  }
});

function updateMenuVisibility(isOpen) {
  if (isOpen) {
    siteNav.setAttribute('aria-expanded', 'true');
    navLinks.forEach(link => {
      link.setAttribute('tabindex', '0');
      link.removeAttribute('aria-hidden');
    });
    siteNav.removeAttribute('aria-hidden');
  } else {
    siteNav.setAttribute('aria-expanded', 'false');
    navLinks.forEach(link => {
      link.setAttribute('tabindex', '-1');
      link.setAttribute('aria-hidden', 'true');
    });
    siteNav.setAttribute('aria-hidden', 'true');
  }
}

function toggleMenu() {
  const isOpen = siteNav.getAttribute('aria-expanded') === 'true';
  updateMenuVisibility(!isOpen);
  menuToggle.setAttribute('aria-expanded', !isOpen);
}

menuToggle.addEventListener('click', toggleMenu);
menuToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleMenu();
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (siteNav.getAttribute('aria-expanded') === 'true') {
      setTimeout(() => toggleMenu(), 100);
    }
  });
});

document.addEventListener('click', (e) => {
  if (siteNav.getAttribute('aria-expanded') === 'true' && !siteHeader.contains(e.target) && !menuToggle.contains(e.target)) {
    toggleMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && siteNav.getAttribute('aria-expanded') === 'true') {
    toggleMenu();
    menuToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && siteNav.getAttribute('aria-expanded') === 'true') {
    updateMenuVisibility(false);
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  themeToggle.setAttribute('aria-checked', 'false');
  themeToggle.addEventListener('click', () => {
    const checked = themeToggle.getAttribute('aria-checked') === 'true';
    themeToggle.setAttribute('aria-checked', String(!checked));
  });
}

const langToggle = document.querySelector('.lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    // Language switch logic to be implemented
  });
}