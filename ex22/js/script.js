const nutGat = document.getElementById("cong-gat");

const capNhatGiaoDien = (laToi) => {
  document.body.classList.toggle("toi", laToi);
  nutGat.setAttribute("aria-checked", String(laToi));
};

nutGat.addEventListener("click", () => {
  capNhatGiaoDien(!document.body.classList.contains("toi"));
});
