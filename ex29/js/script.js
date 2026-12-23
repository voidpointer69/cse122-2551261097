const pageLinks = [...document.querySelectorAll('.page-link[data-page]')];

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
};

pageLinks.map((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  showPage(Number(link.dataset.page));
}));
