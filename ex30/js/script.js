const bars = [...document.querySelectorAll('.progress-bar')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'animate' in Element.prototype) {
  bars.map((bar) => bar.animate(
    [{ width: '0%' }, { width: bar.style.width }],
    { duration: 800, easing: 'ease-out' }
  ));
}
