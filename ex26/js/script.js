const form = document.querySelector('#frmClb');
const result = document.querySelector('#ketQua');
const fullName = document.querySelector('#hoTen');

const hideResult = () => {
  result?.classList.add('d-none');
};

const checkName = () => {
  fullName.setCustomValidity(fullName.value.trim() ? '' : 'Vui lòng nhập họ và tên');
};
