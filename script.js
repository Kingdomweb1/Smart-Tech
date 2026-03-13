const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const links = document.querySelectorAll('.nav a');
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const reveals = document.querySelectorAll('.reveal');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

links.forEach(link => {
  link.addEventListener('click', () => navMenu.classList.remove('show'));
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  formMessage.textContent = 'Thanks for reaching out. This demo form is ready for backend integration.';
  form.reset();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(item => observer.observe(item));

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
