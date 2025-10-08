import { neonCursor } from 'https://unpkg.com/threejs-toys@0.0.8/build/threejs-toys.module.cdn.min.js'

neonCursor({
  el: document.getElementById('app'),
  shaderPoints: 16,
  curvePoints: 100, curveLerp: 0.5,
  radius1: 5, radius2: 30,
  velocityTreshold: 10,
  sleepRadiusX: 100, sleepRadiusY: 100,
  sleepTimeCoefX: 0.0025,
  sleepTimeCoefY: 0.0025
});

document.addEventListener('click', (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (!target) return;
  const hash = target.getAttribute('href');
  if (hash.length <= 1) return;
  const el = document.querySelector(hash);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const langToggle = document.getElementById('langToggle');
const LANG_KEY = 'zidan-language';
let currentLang = 'en';

const applyLanguage = (lang) => {
  currentLang = lang;
  const elements = document.querySelectorAll('[data-en][data-id]');
  elements.forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
  langToggle.textContent = lang === 'en' ? '🇮🇩' : '🇺🇸';
  document.documentElement.setAttribute('lang', lang);
};

const savedLang = localStorage.getItem(LANG_KEY);
if (savedLang) {
  applyLanguage(savedLang);
} else {
  applyLanguage('en');
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'id' : 'en';
    applyLanguage(newLang);
    localStorage.setItem(LANG_KEY, newLang);
  });
}


const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const staggerDelay = entry.target.classList.contains('stagger-1') ? 100 :
                          entry.target.classList.contains('stagger-2') ? 200 :
                          entry.target.classList.contains('stagger-3') ? 300 :
                          entry.target.classList.contains('stagger-4') ? 400 :
                          entry.target.classList.contains('stagger-5') ? 500 :
                          entry.target.classList.contains('stagger-6') ? 600 : 0;
      
      setTimeout(() => {
        entry.target.classList.add('is-visible');
      }, staggerDelay);
      
      io.unobserve(entry.target);
    }
  }
}, { 
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealEls.forEach(el => io.observe(el));

// Parallax effect for hero section
const hero = document.querySelector('#hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  }, { passive: true });
}

// Back to top
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const toggleBtn = () => {
    if (window.scrollY > 300) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  };
  toggleBtn();
  window.addEventListener('scroll', toggleBtn, { passive: true });
}

// Add floating animation to tech icons
const techIcons = document.querySelectorAll('.tech-icon');
techIcons.forEach((icon, index) => {
  icon.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite alternate`;
});

// Add CSS for floating animation
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0% { transform: translateY(0px); }
    100% { transform: translateY(-10px); }
  }
`;
document.head.appendChild(style);

// Add typing effect to hero title
const heroTitle = document.querySelector('#hero h1 a');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  let i = 0;
  
  const typeWriter = () => {
    if (i < text.length) {
      heroTitle.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 150);
    }
  };
  
  // Start typing effect after a short delay
  setTimeout(typeWriter, 1000);
}

// Add pulse effect to CTA buttons
const ctaButtons = document.querySelectorAll('.btn-primary');
ctaButtons.forEach(button => {
  button.style.animation = 'pulse 2s ease-in-out infinite';
});

// Add CSS for pulse animation
const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
  @keyframes pulse {
    0% { box-shadow: 0 0 18px rgba(0,229,255,0.6), 0 0 28px rgba(168,85,247,0.35); }
    50% { box-shadow: 0 0 25px rgba(0,229,255,0.8), 0 0 35px rgba(168,85,247,0.5); }
    100% { box-shadow: 0 0 18px rgba(0,229,255,0.6), 0 0 28px rgba(168,85,247,0.35); }
  }
`;
document.head.appendChild(pulseStyle);

// Skill modal logic
const modal = document.getElementById('skillModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

const openModal = (title, desc) => {
  if (!modal) return;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  if (!modal) return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

document.addEventListener('click', (e) => {
  const infoBtn = e.target.closest('.info-btn');
  if (infoBtn) {
    const title = infoBtn.getAttribute('data-skill') || 'Skill';
    const desc = infoBtn.getAttribute('data-desc') || '';
    openModal(title, desc);
  }
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Project Slider Functionality
class ProjectSlider {
  constructor() {
    this.sliderTrack = document.getElementById('sliderTrack');
    this.slides = document.querySelectorAll('.slide');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
    this.isAnimating = false;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 3000; // 3 seconds

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateSlider();
    this.startAutoPlay();
  }

  setupEventListeners() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prevSlide();
      if (e.key === 'ArrowRight') this.nextSlide();
    });

    // Touch/swipe support
    this.addTouchSupport();

    // Pause autoplay on hover
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer?.addEventListener('mouseenter', () => this.stopAutoPlay());
    sliderContainer?.addEventListener('mouseleave', () => this.startAutoPlay());
  }

  addTouchSupport() {
    let startX = 0;
    let endX = 0;
    let isDragging = false;
    const sliderContainer = document.querySelector('.slider-container');

    // Touch events
    sliderContainer?.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isDragging = true;
    });

    sliderContainer?.addEventListener('touchend', (e) => {
      if (isDragging) {
        endX = e.changedTouches[0].clientX;
        this.handleSwipe(startX, endX);
        isDragging = false;
      }
    });

    // Mouse events
    sliderContainer?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      startX = e.clientX;
      isDragging = true;
      sliderContainer.style.cursor = 'grabbing';
    });

    sliderContainer?.addEventListener('mousemove', (e) => {
      if (isDragging) {
        e.preventDefault();
      }
    });

    sliderContainer?.addEventListener('mouseup', (e) => {
      if (isDragging) {
        endX = e.clientX;
        this.handleSwipe(startX, endX);
        isDragging = false;
        sliderContainer.style.cursor = 'grab';
      }
    });

    sliderContainer?.addEventListener('mouseleave', () => {
      if (isDragging) {
        isDragging = false;
        sliderContainer.style.cursor = 'grab';
      }
    });

    // Set initial cursor
    sliderContainer.style.cursor = 'grab';
  }

  handleSwipe(startX, endX) {
    const threshold = 50;
    const diff = startX - endX;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.nextSlide();
      } else {
        this.prevSlide();
      }
    }
  }

  nextSlide() {
    if (this.isAnimating) return;
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateSlider();
  }

  prevSlide() {
    if (this.isAnimating) return;
    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateSlider();
  }

  goToSlide(index) {
    if (this.isAnimating || index === this.currentSlide) return;
    this.currentSlide = index;
    this.updateSlider();
  }

  updateSlider() {
    this.isAnimating = true;

    // Update track position
    const translateX = -this.currentSlide * 100;
    this.sliderTrack.style.transform = `translateX(${translateX}%)`;

    // Update active slide
    this.slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === this.currentSlide);
    });


    // Add smooth transition effect
    setTimeout(() => {
      this.isAnimating = false;
    }, 600);
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

// Mobile Menu Toggle
class MobileMenu {
  constructor() {
    this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
    this.navLinks = document.getElementById('navLinks');
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    this.mobileMenuToggle?.addEventListener('click', () => this.toggleMenu());
    
    // Close menu when clicking on nav links
    const navLinks = this.navLinks?.querySelectorAll('a');
    navLinks?.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isOpen && 
          !this.navLinks?.contains(e.target) && 
          !this.mobileMenuToggle?.contains(e.target)) {
        this.closeMenu();
      }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.closeMenu();
      }
    });
  }
  
  toggleMenu() {
    if (this.isOpen) {
      this.closeMenu();
    } else {
      this.openMenu();
    }
  }
  
  openMenu() {
    this.isOpen = true;
    this.mobileMenuToggle?.classList.add('active');
    this.navLinks?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  
  closeMenu() {
    this.isOpen = false;
    this.mobileMenuToggle?.classList.remove('active');
    this.navLinks?.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Image Lightbox
class ImageLightbox {
  constructor() {
    this.imageModal = document.getElementById('imageModal');
    this.modalImage = document.getElementById('modalImage');
    this.modalImageTitle = document.getElementById('modalImageTitle');
    this.modalImageDesc = document.getElementById('modalImageDesc');
    this.imageModalClose = document.getElementById('imageModalClose');
    
    this.init();
  }
  
  init() {
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    // Close button
    this.imageModalClose?.addEventListener('click', () => this.closeModal());
    
    // Close on background click
    this.imageModal?.addEventListener('click', (e) => {
      if (e.target === this.imageModal) this.closeModal();
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.imageModal?.classList.contains('show')) {
        this.closeModal();
      }
    });
    
    // Add click listeners to project images
    this.addImageClickListeners();
  }
  
  addImageClickListeners() {
    const projectImages = document.querySelectorAll('.project-image img');
    projectImages.forEach(img => {
      if (img.src && img.src.trim() !== '') {
        img.addEventListener('click', () => this.openModal(img));
      }
    });
  }
  
  openModal(img) {
    const projectCard = img.closest('.card');
    const title = projectCard?.querySelector('h3')?.textContent || 'Project';
    const description = projectCard?.querySelector('p')?.textContent || '';
    
    this.modalImage.src = img.src;
    this.modalImage.alt = img.alt;
    this.modalImageTitle.textContent = title;
    this.modalImageDesc.textContent = description;
    
    this.imageModal?.classList.add('show');
    this.imageModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  
  closeModal() {
    this.imageModal?.classList.remove('show');
    this.imageModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ProjectSlider();
  new MobileMenu();
  new ImageLightbox();
});
