// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('ul');

hamburger?.addEventListener('click', () => {
  navMenu?.classList.toggle('hidden');
});

// Scroll reveal
const revealElements = document.querySelectorAll('.reveal');
const revealCards = document.querySelectorAll('.reveal-card');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < windowHeight - 100) el.classList.add('active');
  });
  revealCards.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < windowHeight - 100) el.classList.add('active');
  });
};

// Parallax hero
const heroBg = document.getElementById('hero-bg');
window.addEventListener('scroll', () => {
  revealOnScroll();
  if(heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});
