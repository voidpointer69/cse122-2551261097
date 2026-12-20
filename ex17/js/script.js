const form = document.getElementById("form-dk");
const trangThai = document.getElementById("trang-thai");
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function kiemTraHoTen(giaTri) {
  const ten = giaTri.trim();
  if (ten === "") {
    return "Vui lòng nhập họ và tên";
  }
  return ten.length >= 2 ? "" : "Họ và tên phải có ít nhất 2 ký tự";
}

function kiemTraEmail(giaTri) {
  const email = giaTri.trim();
  if (email === "") {
    return "Vui lòng nhập email";
  }
  if (!email.includes("@")) {
    return "Email không hợp lệ (thiếu @)";
  }
  return REGEX_EMAIL.test(email)
    ? ""
    : "Email không hợp lệ (thiếu tên miền)";
}

function kiemTraMatKhau(giaTri) {
  return giaTri.length >= 6 ? "" : "Mật khẩu phải có ít nhất 6 ký tự";
}

function kiemTraXacNhan(giaTri) {
  if (giaTri === "") {
    return "Vui lòng nhập lại mật khẩu";
  }
  const matKhau = document.getElementById("mat-khau").value;
  return giaTri === matKhau ? "" : "Mật khẩu xác nhận không khớp";
}

const cacTruong = {
  "ho-ten": kiemTraHoTen,
  email: kiemTraEmail,
  "mat-khau": kiemTraMatKhau,
  "xac-nhan": kiemTraXacNhan,
};

function kiemTraTruong(oNhap) {
  const loi = cacTruong[oNhap.id](oNhap.value);
  const thongBao = document.getElementById(oNhap.id + "-tb");
  oNhap.classList.toggle("loi", loi !== "");
  oNhap.classList.toggle("ok", loi === "");
  oNhap.setAttribute("aria-invalid", String(loi !== ""));
  thongBao.className = loi === "" ? "tb ok" : "tb loi";
  thongBao.textContent = loi === "" ? "✓ Hợp lệ" : "✗ " + loi;
  return loi === "";
}

function xoaPhanHoi() {
  form.querySelectorAll("input").forEach(function (oNhap) {
    oNhap.classList.remove("loi", "ok");
    oNhap.setAttribute("aria-invalid", "false");
    document.getElementById(oNhap.id + "-tb").textContent = "";
  });
}

form.addEventListener("input", function (event) {
  const oNhap = event.target;
  if (!cacTruong[oNhap.id]) {
    return;
  }
  trangThai.textContent = "";
  kiemTraTruong(oNhap);
  const oXacNhan = document.getElementById("xac-nhan");
  if (oNhap.id === "mat-khau" && oXacNhan.value !== "") {
    kiemTraTruong(oXacNhan);
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();
  let oLoiDau = null;
  Object.keys(cacTruong).forEach(function (id) {
    const oNhap = document.getElementById(id);
    if (!kiemTraTruong(oNhap) && oLoiDau === null) {
      oLoiDau = oNhap;
    }
  });
  if (oLoiDau !== null) {
    trangThai.textContent = "";
    oLoiDau.focus();
    return;
  }
  form.reset();
  xoaPhanHoi();
  trangThai.textContent = "Đăng ký thành công!";
});
