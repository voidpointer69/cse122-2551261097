const pageLinks = [...document.querySelectorAll('.page-link[data-page]')];
const stepLinks = [...document.querySelectorAll('.page-link[data-step]')];

const getCurrentPage = () => pageLinks.findIndex((link) => link.hasAttribute('aria-current')) + 1;

const showPage = (page) => {
  if (!Number.isInteger(page) || page < 1 || page > pageLinks.length) return;

  pageLinks.map((link) => {
    const isActive = Number(link.dataset.page) === page;
    link.closest('.page-item').classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    return link;
  });

  stepLinks.map((link) => {
    const target = page + Number(link.dataset.step);
    const isDisabled = target < 1 || target > pageLinks.length;
    link.closest('.page-item').classList.toggle('disabled', isDisabled);
    link.setAttribute('aria-disabled', String(isDisabled));
    link.tabIndex = isDisabled ? -1 : 0;
    return link;
  });
};

pageLinks.map((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  showPage(Number(link.dataset.page));
}));

stepLinks.map((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  showPage(getCurrentPage() + Number(link.dataset.step));
}));

const yearElement = document.querySelector('#year');

const updateYear = () => {
  if (!yearElement) return;
  const year = String(new Date().getFullYear());
  yearElement.textContent = year;
  yearElement.dateTime = year;
};

updateYear();
setInterval(updateYear, 60000);
