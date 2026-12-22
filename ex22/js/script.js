const nutGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");

const capNhatGiaoDien = (laToi) => {
  document.body.classList.toggle("toi", laToi);
  nutGat.setAttribute("aria-checked", String(laToi));
  trangThai.textContent = laToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (mặc định).";
};

nutGat.addEventListener("click", () => {
  capNhatGiaoDien(!document.body.classList.contains("toi"));
});
