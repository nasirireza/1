const siteHeader = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.nav-link');

const translations = {
  fa: {
    nav: { about: "درباره من", skills: "مهارت‌ها", contact: "تماس با من" },
    hero: {
      badge: "توسعه‌دهنده وب",
      title: "ایده‌ها را به تجربه‌های دیجیتال تبدیل می‌کنم.",
      description: "من در حال ساخت تجربه‌های وب آرامش‌بخش و کارآمد هستم. با استفاده از فناوری‌های مدرن، به شما کمک می‌کنم ایده‌هایتان را به واقعیت تبدیل کنم.",
      viewSkills: "مهارت‌ها را ببینید",
      start: "شروع کنید"
    },
    skills: {
      title: "مهارت‌ها",
      html: "HTML",
      htmlDesc: "زبان نشانه‌گذاری ساختار وب",
      css: "CSS",
      cssDesc: "استایل‌نویسی و طراحی گرافیکی",
      js: "JavaScript",
      jsDesc: "برنامه‌نویسی تعاملی و پویا"
    },
    contact: {
      title: "آماده همکاری هستید؟",
      description: "خوشحال می‌شوم درباره ایده‌ها، همکاری‌های حرفه‌ای یا پروژه‌های جدید با شما گفتگو کنم. برای شروع یک ارتباط، از طریق راه‌های زیر با من در تماس باشید.",
      email: "ایمیل",
      phone: "تلفن",
      sendEmail: "ارسال ایمیل",
      phoneCall: "تماس تلفنی"
    },
    footer: "تمامی حقوق محفوظ است © 2026",
    title: "رضا نصیری | وب‌سایت شخصی",
    brand: "رضا نصیری | Home",
    brandName: "رضا نصیری"
  },
  en: {
    nav: { about: "About", skills: "Skills", contact: "Contact" },
    hero: {
      badge: "Web Developer",
      title: "I turn ideas into digital experiences.",
      description: "I'm building soothing and efficient web experiences. Using modern technologies, I help you turn your ideas into reality.",
      viewSkills: "View Skills",
      start: "Get Started"
    },
    skills: {
      title: "Skills",
      html: "HTML",
      htmlDesc: "Web markup language",
      css: "CSS",
      cssDesc: "Styling and graphic design",
      js: "JavaScript",
      jsDesc: "Interactive and dynamic programming"
    },
    contact: {
      title: "Are you ready to collaborate?",
      description: "I'd love to discuss ideas, professional collaborations, or new projects with you. To get in touch, please use the methods below.",
      email: "Email",
      phone: "Phone",
      sendEmail: "Send Email",
      phoneCall: "Phone Call"
    },
    footer: "All rights reserved © 2026",
    title: "Reza Nasiri | Personal Website",
    brand: "Reza Nasiri | Home",
    brandName: "Reza Nasiri"
  }
};

const mobileQuery = window.matchMedia('(max-width: 768px)');

function getStoredSettings() {
  let lang = 'fa';
  let theme = 'light';
  
  try {
    const storedLang = localStorage.getItem('lang');
    if (storedLang === 'fa' || storedLang === 'en') {
      lang = storedLang;
    }
  } catch (e) {
    // localStorage unavailable, use default
  }
  
  try {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark' || storedTheme === 'light') {
      theme = storedTheme;
    }
  } catch (e) {
    // localStorage unavailable, use default
  }
  
  return { lang, theme };
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    // localStorage unavailable, continue without persistence
  }
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  
  const t = translations[lang];
  const pageTitle = document.querySelector('title[data-trans="title"]');
  if (pageTitle) pageTitle.textContent = t.title;
  
  const brandNameEl = document.querySelector('.brand-link span.brand-name');
  const brandLink = document.querySelector('.brand-link');
  if (brandNameEl) brandNameEl.textContent = t.brandName;
  if (brandLink) brandLink.setAttribute('aria-label', t.brand);
  
  navLinks.forEach(link => {
    const key = link.getAttribute('data-key');
    if (key) {
      const parts = key.split('.');
      let text = lang === 'en' ? translations.en[parts[0]][parts[1]] : translations.fa[parts[0]][parts[1]];
      link.textContent = text;
    }
  });
  
  const badge = document.querySelector('.hero-text .badge');
  const title = document.querySelector('.hero-text .hero-title');
  const description = document.querySelector('.hero-text .hero-description');
  const viewSkillsBtn = document.querySelector('.hero-text .btn-primary');
  const startBtn = document.querySelector('.hero-text .btn-secondary');
  
  if (badge) badge.textContent = t.hero.badge;
  if (title) title.textContent = t.hero.title;
  if (description) description.textContent = t.hero.description;
  if (viewSkillsBtn) viewSkillsBtn.textContent = t.hero.viewSkills;
  if (startBtn) startBtn.textContent = t.hero.start;
  
  const skillsTitle = document.querySelector('#skills h2');
  if (skillsTitle) skillsTitle.textContent = t.skills.title;
  
  const skillCards = document.querySelectorAll('#skills .skill-card');
  if (skillCards[0]) {
    const h3 = skillCards[0].querySelector('h3');
    const desc = skillCards[0].querySelector('.skill-desc');
    if (h3) h3.textContent = t.skills.html;
    if (desc) desc.textContent = t.skills.htmlDesc;
  }
  if (skillCards[1]) {
    const h3 = skillCards[1].querySelector('h3');
    const desc = skillCards[1].querySelector('.skill-desc');
    if (h3) h3.textContent = t.skills.css;
    if (desc) desc.textContent = t.skills.cssDesc;
  }
  if (skillCards[2]) {
    const h3 = skillCards[2].querySelector('h3');
    const desc = skillCards[2].querySelector('.skill-desc');
    if (h3) h3.textContent = t.skills.js;
    if (desc) desc.textContent = t.skills.jsDesc;
  }
  
  const contactTitle = document.querySelector('.contact-title');
  const contactDesc = document.querySelector('.contact-description');
  const contactLabels = document.querySelectorAll('.contact-label');
  const contactBtns = document.querySelectorAll('.contact-actions .btn');
  
  if (contactTitle) contactTitle.textContent = t.contact.title;
  if (contactDesc) contactDesc.textContent = t.contact.description;
  if (contactLabels[0]) contactLabels[0].textContent = t.contact.email;
  if (contactLabels[1]) contactLabels[1].textContent = t.contact.phone;
  if (contactBtns[0]) contactBtns[0].textContent = t.contact.sendEmail;
  if (contactBtns[1]) contactBtns[1].textContent = t.contact.phoneCall;
  
  const footer = document.querySelector('footer');
  if (footer) footer.textContent = t.footer;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', theme === 'dark');
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

function switchLanguage() {
  const currentLang = document.documentElement.lang;
  const newLang = currentLang === 'fa' ? 'en' : 'fa';
  saveSetting('lang', newLang);
  applyLanguage(newLang);
  
  const langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.setAttribute('aria-pressed', newLang === 'en');
    langToggle.textContent = newLang === 'en' ? 'FA' : 'EN';
    langToggle.setAttribute('aria-label', newLang === 'en' ? 'Switch to Farsi' : 'Switch to English');
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme;
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  saveSetting('theme', newTheme);
  applyTheme(newTheme);
}

function initLanguageToggle() {
  const langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    const currentLang = document.documentElement.lang;
    langToggle.textContent = currentLang === 'en' ? 'FA' : 'EN';
    langToggle.setAttribute('aria-pressed', currentLang === 'en');
    const isEnglish = currentLang === 'en';
    langToggle.setAttribute('aria-label', isEnglish ? 'Switch to Farsi' : 'Switch to English');
    langToggle.addEventListener('click', switchLanguage);
  }
}

function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    const currentTheme = document.documentElement.dataset.theme || 'light';
    applyTheme(currentTheme);
    themeToggle.addEventListener('click', toggleTheme);
  }
}

function updateHeader() {
  if (siteHeader) {
    if (window.scrollY > 20) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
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

function setMenuState(isOpen) {
  if (siteNav) {
    siteNav.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (isOpen) {
      siteNav.removeAttribute('aria-hidden');
    } else {
      siteNav.setAttribute('aria-hidden', 'true');
    }
  }
  
  const isMobile = mobileQuery.matches;
  
  navLinks.forEach(link => {
    if (isMobile && !isOpen) {
      link.setAttribute('tabindex', '-1');
      link.setAttribute('aria-hidden', 'true');
    } else {
      link.removeAttribute('tabindex');
      link.removeAttribute('aria-hidden');
    }
  });
  
  if (menuToggle) {
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
}

function toggleMenu() {
  if (!menuToggle) return;
  
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuState(!isOpen);
}

menuToggle?.addEventListener('click', toggleMenu);

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (mobileQuery.matches) {
      const isOpen = menuToggle?.getAttribute('aria-expanded') === 'true';
      if (isOpen && menuToggle) {
        toggleMenu();
      }
    }
  });
});

document.addEventListener('click', (e) => {
  if (mobileQuery.matches && siteNav && menuToggle && siteHeader) {
    const isNavOpen = siteNav.getAttribute('aria-expanded') === 'true';
    if (isNavOpen && !siteHeader.contains(e.target) && !menuToggle.contains(e.target)) {
      toggleMenu();
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileQuery.matches) {
    const isOpen = menuToggle?.getAttribute('aria-expanded') === 'true';
    if (isOpen && menuToggle) {
      toggleMenu();
      menuToggle.focus();
    }
  }
});

function handleResize() {
  const isMobile = mobileQuery.matches;
  
  if (isMobile) {
    setMenuState(false);
  } else {
    setMenuState(true);
  }
}

mobileQuery.addEventListener('change', handleResize);

const settings = getStoredSettings();
applyLanguage(settings.lang);
applyTheme(settings.theme);
initLanguageToggle();
initThemeToggle();

if (menuToggle) {
  setMenuState(!mobileQuery.matches);
}