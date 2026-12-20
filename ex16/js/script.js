const danhSach = document.getElementById("danh-sach");
const thongKe = document.getElementById("thong-ke");
const form = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");

let cacViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", xong: true },
  { id: 2, ten: "Làm bài tập CSS Grid", xong: false },
  { id: 3, ten: "Quay video OBS nộp bài", xong: false },
];
let idTiepTheo = 4;

function taoMuc(viec) {
  const muc = document.createElement("li");
  muc.className = viec.xong ? "muc done" : "muc";
  muc.dataset.id = viec.id;

  const oKiem = document.createElement("input");
  oKiem.type = "checkbox";
  oKiem.className = "o-kiem";
  oKiem.checked = viec.xong;
  oKiem.setAttribute("aria-label", "Hoàn thành: " + viec.ten);

  const ten = document.createElement("span");
  ten.className = "ten-viec";
  ten.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", "Xoá: " + viec.ten);

  muc.append(oKiem, ten, nutXoa);
  return muc;
}

function hienThiDanhSach() {
  danhSach.replaceChildren(...cacViec.map(taoMuc));
  capNhatThongKe();
}

hienThiDanhSach();

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === "") {
    oNhap.focus();
    return;
  }
  cacViec.push({ id: idTiepTheo++, ten: ten, xong: false });
  oNhap.value = "";
  hienThiDanhSach();
  oNhap.focus();
});

function batTat(id, giuTieuDiem) {
  const viec = cacViec.find(function (v) {
    return v.id === id;
  });
  viec.xong = !viec.xong;
  hienThiDanhSach();
  if (giuTieuDiem) {
    danhSach.querySelector('[data-id="' + id + '"] .o-kiem').focus();
  }
}

danhSach.addEventListener("click", function (event) {
  const muc = event.target.closest(".muc");
  if (!muc) {
    return;
  }
  const id = Number(muc.dataset.id);
  if (event.target.closest(".nut-xoa")) {
    xoaViec(id);
    return;
  }
  batTat(id, event.target.classList.contains("o-kiem"));
});

function xoaViec(id) {
  cacViec = cacViec.filter(function (v) {
    return v.id !== id;
  });
  hienThiDanhSach();
  oNhap.focus();
}

function capNhatThongKe() {
  const con = cacViec.filter(function (v) {
    return !v.xong;
  }).length;
  thongKe.textContent = "Còn " + con + " việc chưa hoàn thành";
}
