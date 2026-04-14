// ── NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('border-gray-200', window.scrollY > 20);
  navbar.classList.toggle('shadow-lg', window.scrollY > 20);
  document.getElementById('backToTop').classList.toggle('opacity-100', window.scrollY > 400);
  document.getElementById('backToTop').classList.toggle('pointer-events-auto', window.scrollY > 400);
});

// ── HAMBURGER
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.createElement('div');
overlay.className = 'fixed inset-0 bg-black/40 backdrop-blur-sm z-40 opacity-0 pointer-events-none transition-opacity duration-300';
document.body.appendChild(overlay);

function toggleMenu(open) {
  hamburger.classList.toggle('rotate-90', open);
  hamburger.children[0].classList.toggle('rotate-45', open);
  hamburger.children[0].classList.toggle('translate-y-1.5', open);
  hamburger.children[1].classList.toggle('opacity-0', open);
  hamburger.children[2].classList.toggle('-rotate-45', open);
  hamburger.children[2].classList.toggle('-translate-y-1.5', open);

  mobileMenu.classList.toggle('right-0', open);
  overlay.classList.toggle('opacity-100', open);
  overlay.classList.toggle('pointer-events-auto', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

hamburger.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('right-0')));
overlay.addEventListener('click', () => toggleMenu(false));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

// ── ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a:not(.bg-gradient-to-r)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => {
        a.classList.remove('text-primary');
        a.querySelector('::after')?.classList.remove('w-full');
      });
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) {
        active.classList.add('text-primary');
        active.querySelector('::after')?.classList.add('w-full');
      }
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

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ── CONTACT FORM
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
  setTimeout(() => {
    btn.innerHTML = 'Send Message <i class="fas fa-paper-plane ml-2"></i>';
    btn.disabled = false;
    const successMsg = document.getElementById('formSuccess');
    successMsg.classList.remove('opacity-0');
    successMsg.classList.add('opacity-100');
    this.reset();
    setTimeout(() => {
      successMsg.classList.remove('opacity-100');
      successMsg.classList.add('opacity-0');
    }, 4000);
  }, 1500);
});
