const form = document.querySelector('#frmClb');
const result = document.querySelector('#ketQua');
const fullName = document.querySelector('#hoTen');

const hideResult = () => {
  result?.classList.add('d-none');
};

const checkName = () => {
  fullName.setCustomValidity(fullName.value.trim() ? '' : 'Vui lòng nhập họ và tên');
};

const handleSubmit = (event) => {
  event.preventDefault();
  checkName();

  if (!form.checkValidity()) {
    hideResult();
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const [name, studentId, className] = ['hoTen', 'maSv', 'lop'].map((key) => data.get(key).trim());
  const skills = data.getAll('kn').map((skill) => skill.trim()).join(', ');

  result.textContent = `Đăng ký thành công: ${name} (${studentId} - ${className}) | Kỹ năng: ${skills || 'Chưa chọn'}`;
  result.classList.remove('d-none');
};

if (form && result && fullName) {
  fullName.addEventListener('input', checkName);
  form.addEventListener('submit', handleSubmit);
  form.addEventListener('reset', () => {
    fullName.setCustomValidity('');
    form.classList.remove('was-validated');
    hideResult();
  });
  form.addEventListener('input', hideResult);
}

const yearElement = document.querySelector('#year');

const updateYear = () => {
  if (!yearElement) return;
  const year = String(new Date().getFullYear());
  yearElement.textContent = year;
  yearElement.dateTime = year;
};

updateYear();
setInterval(updateYear, 60000);
