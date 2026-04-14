// ── NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
});

// ── HAMBURGER
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const overlay = document.createElement('div');
overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:998;display:none;backdrop-filter:blur(2px);transition:opacity 0.3s';
document.body.appendChild(overlay);

function toggleMenu(open) {
  hamburger.classList.toggle('active', open);
  navLinks.classList.toggle('open', open);
  overlay.style.display = open ? 'block' : 'none';
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => toggleMenu(!navLinks.classList.contains('open')));
overlay.addEventListener('click', () => toggleMenu(false));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

// ── ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.btn-nav)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── SCROLL REVEAL
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.hero-content, .hero-image, .about-text, .about-info, .skill-card, .project-card, .contact-info, .contact-form, .stat, .info-row'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ── CONTACT FORM
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  setTimeout(() => {
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
    btn.disabled = false;
    document.getElementById('formSuccess').classList.add('show');
    this.reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
  }, 1500);
});

// ── TYPED EFFECT (hero tag)
const tag = document.querySelector('.hero-tag');
const texts = ['👋 Hello, I\'m', '💻 Developer', '🚀 Builder', '👋 Hello, I\'m'];
let ti = 0, ci = 0, deleting = false;
function type() {
  const current = texts[ti % texts.length];
  tag.textContent = deleting ? current.slice(0, ci--) : current.slice(0, ci++);
  if (!deleting && ci > current.length) { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && ci < 0) { deleting = false; ti++; ci = 0; setTimeout(type, 400); return; }
  setTimeout(type, deleting ? 50 : 80);
}
setTimeout(type, 1000);
