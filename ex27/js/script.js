const dialog = document.querySelector('#md');
const dialogTitle = document.querySelector('#mdTitle');
const dialogBody = document.querySelector('#mdBody');

const updateDialog = (event) => {
  const { title, info } = event.relatedTarget?.dataset ?? {};
  dialogTitle.textContent = title || 'Chi tiết địa danh';
  dialogBody.textContent = info || 'Thông tin đang được cập nhật.';
};

if (dialog && dialogTitle && dialogBody) {
  dialog.addEventListener('show.bs.dialog', updateDialog);
}

const cards = [...document.querySelectorAll('.card')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion && 'animate' in Element.prototype) {
  cards.forEach((card, index) => card.animate(
    [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
    { duration: 400, delay: index * 120, fill: 'backwards' }
  ));
}
