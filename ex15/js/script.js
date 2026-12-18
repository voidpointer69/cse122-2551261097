const phepTinh = document.getElementById("phep-tinh");
const ketQua = document.getElementById("ket-qua");
const banPhim = document.querySelector(".ban-phim");
const TOAN_TU = ["+", "−", "×", "÷"];
let bieuThuc = "";
let daTinh = false;

function dinhDang(chuoi) {
  return chuoi.replace(/[+−×÷]/g, " $& ").trim();
}

function hienThi() {
  phepTinh.textContent = dinhDang(bieuThuc) + (daTinh ? " =" : "");
}

function themKyTu(kyTu) {
  if (daTinh) {
    const soCu = ketQua.textContent;
    const duocDungTiep = /^[\d.−]+$/.test(soCu);
    const laToanTu = TOAN_TU.includes(kyTu) || kyTu === "%";
    bieuThuc = laToanTu && duocDungTiep ? soCu : "";
    daTinh = false;
  }
  if (TOAN_TU.includes(bieuThuc.slice(-1)) && TOAN_TU.includes(kyTu)) {
    bieuThuc = bieuThuc.slice(0, -1);
  }
  if (TOAN_TU.includes(kyTu) && bieuThuc.slice(-1) === "(" && kyTu !== "−") {
    return;
  }
  if (TOAN_TU.includes(kyTu) && bieuThuc === "" && kyTu !== "−") {
    return;
  }
  if (kyTu === "%" && !/[\d)%]$/.test(bieuThuc)) {
    return;
  }
  if (kyTu === ".") {
    const soCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
    if (soCuoi.includes(".")) {
      return;
    }
    kyTu = soCuoi === "" ? "0." : ".";
  }
  const canNhan =
    (kyTu === "(" && /[\d.)%]$/.test(bieuThuc)) ||
    (/^\d/.test(kyTu) && /[)%]$/.test(bieuThuc));
  bieuThuc += (canNhan ? "×" : "") + kyTu;
  hienThi();
}

banPhim.addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (nut) {
    themKyTu(nut.dataset.giaTri);
  }
});
