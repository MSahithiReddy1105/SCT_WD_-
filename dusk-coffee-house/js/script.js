// ===== Nav scroll & light-section detection =====
const nav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navProgress = document.getElementById('navProgress');

const SCROLL_THRESHOLD = 40;

function updateNavOnScroll() {
  const scrolled = window.scrollY > SCROLL_THRESHOLD;
  nav.classList.toggle('is-scrolled', scrolled);

  // Scroll progress bar
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  navProgress.style.width = progress + '%';
}

window.addEventListener('scroll', updateNavOnScroll, { passive: true });
updateNavOnScroll();

// ===== Mobile menu toggle =====
navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Active link highlight on scroll (bonus polish) =====
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.opacity = a.getAttribute('href') === `#${id}` ? '1' : '';
      });
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Signup form (front-end only demo) =====
const signupForm = document.getElementById('signupForm');
const signupNote = document.getElementById('signupNote');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = signupForm.querySelector('input[type="email"]').value;
  signupNote.textContent = `You're on the list — we'll email ${email} when the next drum is bagged.`;
  signupForm.reset();
});
