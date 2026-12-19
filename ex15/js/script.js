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
  capNhatKetQua();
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
    xuLyNut(nut.dataset.giaTri);
  }
});

function tinhGiaTri(chuoi) {
  const thieu = chuoi.split("(").length - chuoi.split(")").length;
  const day = chuoi + ")".repeat(Math.max(thieu, 0));
  const cacMa = day.match(/\d+\.?\d*|\.\d+|[+−×÷%()]/g) || [];
  if (cacMa.join("") !== day) {
    throw new Error("Ký tự không hợp lệ");
  }
  let vt = 0;

  function bieuThucCong() {
    let gia = hangNhan();
    while (cacMa[vt] === "+" || cacMa[vt] === "−") {
      const dau = cacMa[vt++];
      const so = hangNhan();
      gia = dau === "+" ? gia + so : gia - so;
    }
    return gia;
  }

  function hangNhan() {
    let gia = dauSo();
    while (cacMa[vt] === "×" || cacMa[vt] === "÷") {
      const dau = cacMa[vt++];
      const so = dauSo();
      gia = dau === "×" ? gia * so : gia / so;
    }
    return gia;
  }

  function dauSo() {
    if (cacMa[vt] === "−") {
      vt++;
      return -dauSo();
    }
    if (cacMa[vt] === "+") {
      vt++;
      return dauSo();
    }
    return phanTram();
  }

  function phanTram() {
    let gia = soHang();
    while (cacMa[vt] === "%") {
      vt++;
      gia /= 100;
    }
    return gia;
  }

  function soHang() {
    const ma = cacMa[vt++];
    if (ma === "(") {
      const gia = bieuThucCong();
      if (cacMa[vt++] !== ")") {
        throw new Error("Thiếu ngoặc đóng");
      }
      return gia;
    }
    if (ma !== undefined && /^[\d.]/.test(ma)) {
      return parseFloat(ma);
    }
    throw new Error("Sai cú pháp");
  }

  const ketQuaCuoi = bieuThucCong();
  if (vt !== cacMa.length || !Number.isFinite(ketQuaCuoi)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  return ketQuaCuoi;
}

function dinhDangSo(so) {
  return String(parseFloat(so.toPrecision(12))).replace(/^-/, "−");
}

function capNhatKetQua() {
  if (bieuThuc === "") {
    ketQua.textContent = "0";
    return;
  }
  try {
    ketQua.textContent = dinhDangSo(tinhGiaTri(bieuThuc));
  } catch (loi) {
    return;
  }
}

function xoaHet() {
  bieuThuc = "";
  daTinh = false;
  hienThi();
}

function tinhKetQua() {
  if (bieuThuc === "" || daTinh) {
    return;
  }
  try {
    ketQua.textContent = dinhDangSo(tinhGiaTri(bieuThuc));
    daTinh = true;
    hienThi();
  } catch (loi) {
    ketQua.textContent = "Lỗi";
  }
}

function xuLyNut(giaTri) {
  if (giaTri === "C") {
    xoaHet();
  } else if (giaTri === "=") {
    tinhKetQua();
  } else {
    themKyTu(giaTri);
  }
}

const PHIM_DOI = {
  "*": "×",
  "/": "÷",
  "-": "−",
  ",": ".",
  Enter: "=",
  Escape: "C",
  Delete: "C",
  c: "C",
};

document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }
  if (event.key === "Backspace") {
    if (daTinh) {
      xoaHet();
    } else {
      bieuThuc = bieuThuc.slice(0, -1);
      hienThi();
    }
    return;
  }
  const giaTri = PHIM_DOI[event.key] || event.key;
  if (/^[0-9.+×÷−%()=C]$/.test(giaTri)) {
    event.preventDefault();
    xuLyNut(giaTri);
  }
});
