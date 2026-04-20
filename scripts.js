/* ========================================
   THE DIGITAL GOAT - Real Estate Lead Gen
   Core JavaScript
   ======================================== */

// ======== HEADER SCROLL ========
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
});

// ======== MOBILE MENU ========
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ======== SCROLL REVEAL ========
const revealElements = document.querySelectorAll('.reveal, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// ======== COUNTER ANIMATION ========
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const start = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString('en-IN');
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// ======== STICKY CTA ========
const stickyCta = document.getElementById('sticky-cta');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 600) {
    stickyCta.classList.add('visible');
  } else {
    stickyCta.classList.remove('visible');
  }
});

// ======== MODAL / POPUP FORM ========
const modalOverlay = document.getElementById('modal-overlay');
const modal = document.getElementById('modal');

function openModal() {
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset form
  const form = document.getElementById('strategy-form');
  const formContent = document.getElementById('form-content');
  const successContent = document.getElementById('modal-success');
  if (form) form.reset();
  if (formContent) formContent.style.display = 'block';
  if (successContent) successContent.classList.remove('active');
  clearFormErrors();
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on overlay click
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ======== FORM VALIDATION & SUBMIT ========
function clearFormErrors() {
  document.querySelectorAll('.form-group input').forEach(input => {
    input.classList.remove('error');
  });
}

function validateForm() {
  const name = document.getElementById('form-name');
  const business = document.getElementById('form-business');
  const whatsapp = document.getElementById('form-whatsapp');
  const email = document.getElementById('form-email');
  
  let isValid = true;
  clearFormErrors();

  // Full Name
  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add('error');
    isValid = false;
  }

  // Business Name
  if (!business.value.trim() || business.value.trim().length < 2) {
    business.classList.add('error');
    isValid = false;
  }

  // WhatsApp Number - must be 10 digits
  const phoneRegex = /^[6-9]\d{9}$/;
  const cleanPhone = whatsapp.value.replace(/\s+/g, '').replace(/^\+91/, '').replace(/^91/, '');
  if (!phoneRegex.test(cleanPhone)) {
    whatsapp.classList.add('error');
    isValid = false;
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.classList.add('error');
    isValid = false;
  }

  return isValid;
}

function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) return;

  const submitBtn = document.getElementById('form-submit');
  const formContent = document.getElementById('form-content');
  const successContent = document.getElementById('modal-success');

  // Get form data
  const clientName = document.getElementById('form-name').value.trim();
  const businessName = document.getElementById('form-business').value.trim();
  const whatsappNumber = document.getElementById('form-whatsapp').value.trim();
  const emailId = document.getElementById('form-email').value.trim();

  // Disable button
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>⏳</span> Processing...';

  // Simulate brief processing
  setTimeout(() => {
    // Show success
    formContent.style.display = 'none';
    successContent.classList.add('active');

    // STEP 3: Download PDF brochure
    downloadBrochure();

    // STEP 4: Open WhatsApp after a short delay
    setTimeout(() => {
      openWhatsApp(clientName, businessName);
    }, 1500);

    // Reset button
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>🚀</span> Submit & Get Brochure';
  }, 800);
}

// ======== PDF BROCHURE DOWNLOAD ========
function downloadBrochure() {
  // Create a simple PDF-like brochure using Blob
  // In production, replace this with actual PDF URL
  const link = document.createElement('a');
  link.href = 'assets/brochure.pdf';
  link.download = 'The_Digital_GOAT_Real_Estate_Lead_System_Brochure.pdf';
  link.target = '_blank';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// ======== WHATSAPP REDIRECT ========
function openWhatsApp(clientName, businessName) {
  const phone = '919342032564';
  const message = encodeURIComponent(
    `Hi Sir,\n\nMy Name is ${clientName}\nBusiness Name: ${businessName}\n\nI just downloaded your brochure. Please share more details.`
  );
  
  const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
  window.open(whatsappUrl, '_blank');
}

// ======== SMOOTH SCROLL FOR ANCHOR LINKS ========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ======== ADD LIVE VALIDATION ON INPUT ========
document.querySelectorAll('.form-group input').forEach(input => {
  input.addEventListener('input', function() {
    this.classList.remove('error');
  });
});
