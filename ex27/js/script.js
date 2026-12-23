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

const yearElement = document.querySelector('#year');

const updateYear = () => {
  if (!yearElement) return;
  const year = String(new Date().getFullYear());
  yearElement.textContent = year;
  yearElement.dateTime = year;
};

updateYear();
setInterval(updateYear, 60000);
