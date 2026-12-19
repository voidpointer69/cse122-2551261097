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
