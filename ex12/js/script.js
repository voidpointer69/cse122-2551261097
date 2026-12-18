const ketQua = document.getElementById("ket-qua");
const loiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const thongBao = document.getElementById("thong-bao");
const oNgay = document.getElementById("o-ngay");
const oThang = document.getElementById("o-thang");
const oNam = document.getElementById("o-nam");
const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function hienThiLich(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  const hopLe =
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay;
  if (!hopLe) {
    return false;
  }
  ketQua.querySelector(".nam").textContent = nam;
  ketQua.querySelector(".thang").textContent = "Tháng " + thang;
  ketQua.querySelector(".ngay").textContent = ngay;
  ketQua.querySelector(".thu").textContent = dinhDangThu.format(date);
  return true;
}

function napNgayHienTai() {
  const homNay = new Date();
  oNgay.value = homNay.getDate();
  oThang.value = homNay.getMonth() + 1;
  oNam.value = homNay.getFullYear();
  hienThiLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
}

napNgayHienTai();

function chonLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

loiChao.textContent = chonLoiChao();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const hopLe = hienThiLich(
    Number(oNgay.value),
    Number(oThang.value),
    Number(oNam.value)
  );
  thongBao.hidden = hopLe;
});
