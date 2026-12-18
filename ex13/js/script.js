const cacAnh = document.querySelectorAll(".chu-so");
const loiChao = document.getElementById("loi-chao");

function tachChuSo(n) {
  return [Math.floor(n / 10), n % 10];
}

function capNhat() {
  const bayGio = new Date();
  const cacSo = [
    ...tachChuSo(bayGio.getHours()),
    ...tachChuSo(bayGio.getMinutes()),
    ...tachChuSo(bayGio.getSeconds()),
  ];
  cacAnh.forEach(function (anh, i) {
    anh.src = "images/0" + cacSo[i] + ".gif";
    anh.alt = "Số " + cacSo[i];
  });
}

capNhat();

setInterval(capNhat, 1000);

function chonLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

loiChao.textContent = chonLoiChao();
