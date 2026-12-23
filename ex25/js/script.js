const yearElement = document.querySelector('#year');

const updateYear = () => {
  if (!yearElement) return;
  const year = String(new Date().getFullYear());
  yearElement.textContent = year;
  yearElement.dateTime = year;
};

updateYear();
setInterval(updateYear, 60000);

const cards = [...document.querySelectorAll('.card')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'animate' in Element.prototype) {
  cards.map((card, index) => card.animate(
    [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
    { duration: 400, delay: index * 120, fill: 'backwards' }
  ));
}
