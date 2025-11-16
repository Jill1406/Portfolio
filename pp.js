// ==================== THEME TOGGLE ====================
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  
  // Check for saved theme preference or default to 'light'
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    updateThemeIcon(true);
  }
  
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
  });
}

function updateThemeIcon(isDark) {
  const themeToggle = document.getElementById('themeToggle');
  const icon = themeToggle.querySelector('i');
  
  if (isDark) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = navMenu.querySelectorAll('.nav-link');
  
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    
    if (navMenu.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
  
  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      const icon = mobileMenuToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
}

// ==================== SMOOTH SCROLLING ====================
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const offset = 80;
    const elementPosition = element.offsetTop - offset;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
}

function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link');
  const navBrand = document.querySelector('.nav-brand');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    });
  });
  
  if (navBrand) {
    navBrand.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('cover');
    });
  }
}

// ==================== ACTIVE SECTION HIGHLIGHTING ====================
function initActiveSection() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  function updateActiveLink() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          const href = link.getAttribute('href');
          if (href === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Call once on page load
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  const animatedElements = document.querySelectorAll(
    '.value-card, .resume-card, .project-card, .skill-card, ' +
    '.timeline-card, .aspiration-card, .swot-card, .testimonial-card'
  );
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// ==================== RESPONSIVE IMAGE LOADING ====================
function optimizeImages() {
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    img.loading = 'lazy';
  });
}

// ==================== BACK TO TOP FUNCTIONALITY ====================
function initBackToTop() {
  const footerLink = document.querySelector('.footer-link');
  
  if (footerLink) {
    footerLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// ==================== KEYBOARD NAVIGATION ====================
function initKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    // Press 'T' to toggle theme
    if (e.key === 't' || e.key === 'T') {
      if (!e.target.matches('input, textarea')) {
        document.getElementById('themeToggle').click();
      }
    }
    
    // Press 'Escape' to close mobile menu
    if (e.key === 'Escape') {
      const navMenu = document.getElementById('navMenu');
      const mobileMenuToggle = document.getElementById('mobileMenuToggle');
      
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    }
  });
}

// ==================== PERFORMANCE OPTIMIZATION ====================
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ==================== ACCESSIBILITY IMPROVEMENTS ====================
function initAccessibility() {
  // Add aria-label to links without text
  const links = document.querySelectorAll('a:not([aria-label])');
  links.forEach(link => {
    if (!link.textContent.trim()) {
      const href = link.getAttribute('href');
      if (href) {
        link.setAttribute('aria-label', `Navigate to ${href}`);
      }
    }
  });
  
  // Ensure focus is visible for keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-nav');
    }
  });
  
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });
}

// ==================== REDUCE MOTION PREFERENCE ====================
function respectReducedMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  
  if (prefersReducedMotion.matches) {
    // Disable animations
    const style = document.createElement('style');
    style.textContent = `
      * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    `;
    document.head.appendChild(style);
  }
}

// ==================== PROJECT CARD INTERACTIONS ====================
function initProjectCards() {
  const projectCards = document.querySelectorAll('.project-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });
}

// ==================== SKILL TAG INTERACTIONS ====================
function initSkillTags() {
  const skillTags = document.querySelectorAll('.skill-tag');
  
  skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
      tag.style.transform = 'scale(1.05)';
      setTimeout(() => {
        tag.style.transform = 'scale(1)';
      }, 200);
    });
  });
}

// ==================== LAZY LOADING FOR IMAGES ====================
function initLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });
    
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
  }
}

// ==================== DYNAMIC YEAR IN FOOTER ====================
function updateFooterYear() {
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });
}

// ==================== PROGRESS BAR (Optional) ====================
function initProgressBar() {
  // Create progress bar element
  const progressBar = document.createElement('div');
  progressBar.id = 'scroll-progress';
  progressBar.style.cssText = `
    position: fixed;
    top: 64px;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
    z-index: 9999;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);
  
  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

// ==================== COPY CODE SNIPPETS ====================
function initCodeCopy() {
  const codeSnippets = document.querySelectorAll('.code-snippet');
  
  codeSnippets.forEach(snippet => {
    const header = snippet.querySelector('.code-header');
    const copyBtn = document.createElement('button');
    copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
    copyBtn.style.cssText = `
      background: none;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      transition: all 0.2s;
    `;
    copyBtn.setAttribute('aria-label', 'Copy code');
    
    copyBtn.addEventListener('click', () => {
      const code = snippet.querySelector('.code-content').textContent;
      navigator.clipboard.writeText(code).then(() => {
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.color = '#10b981';
        setTimeout(() => {
          copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
          copyBtn.style.color = '#94a3b8';
        }, 2000);
      });
    });
    
    copyBtn.addEventListener('mouseenter', () => {
      copyBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
    });
    
    copyBtn.addEventListener('mouseleave', () => {
      copyBtn.style.backgroundColor = 'transparent';
    });
    
    header.appendChild(copyBtn);
  });
}

// ==================== INITIALIZE ALL FUNCTIONS ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initSmoothScrolling();
  initActiveSection();
  initNavbarScroll();
  initScrollAnimations();
  optimizeImages();
  initBackToTop();
  initKeyboardNav();
  initAccessibility();
  respectReducedMotion();
  initProjectCards();
  initSkillTags();
  initLazyLoading();
  updateFooterYear();
  initProgressBar();
  initCodeCopy();
  
  // Log initialization complete
  console.log('Portfolio initialized successfully! ✨');
  console.log('Press "T" to toggle theme');
});

// ==================== WINDOW RESIZE HANDLER ====================
window.addEventListener('resize', debounce(() => {
  // Close mobile menu if window is resized to desktop size
  if (window.innerWidth > 768) {
    const navMenu = document.getElementById('navMenu');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    
    navMenu.classList.remove('active');
    const icon = mobileMenuToggle.querySelector('i');
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
}, 250));

// ==================== PREVENT FOUC (Flash of Unstyled Content) ====================
window.addEventListener('load', () => {
  document.body.style.visibility = 'visible';
});

// ==================== ERROR HANDLING ====================
window.addEventListener('error', (e) => {
  console.error('An error occurred:', e.error);
});

// ==================== SERVICE WORKER (Optional - for PWA) ====================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registered'))
    //   .catch(err => console.log('Service Worker registration failed'));
  });
}
