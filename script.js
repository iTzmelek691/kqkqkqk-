// Theme toggle logic
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark');
  body.classList.toggle('light');
});

// Trigger fade-in animations after page load
window.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.fade-in');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.3}s`;
  });
});
