const yearElement = document.querySelector('#year');

const updateYear = () => {
  if (!yearElement) return;
  const year = String(new Date().getFullYear());
  yearElement.textContent = year;
  yearElement.dateTime = year;
};

updateYear();
setInterval(updateYear, 60000);
