# Bài 26: Form đăng ký CLB Lập trình Web

Card có header màu, lưới biểu mẫu, radio, checkbox và thông báo kết quả bằng JavaScript.

Bootstrap 6.0.0-alpha.2 qua CDN, tệp JS nạp dạng module.

## Cấu trúc

- `ex26/index.html`
- `ex26/css/style.css`
- `ex26/js/script.js`
- `ex26/README.md`

## Chạy bài

```bash
cd ex26
python3 -m http.server 8000
```

Mở http://localhost:8000. Nếu có Node.js, có thể dùng `npx serve .` thay cho Python.

## Nhúng Bootstrap

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
...
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Đoạn mã tiêu biểu

```js
const handleSubmit = (event) => {
  event.preventDefault();
  checkName();

  if (!form.checkValidity()) {
    hideResult();
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const skills = data.getAll('kn').join(', ');
  result.textContent = `Đăng ký thành công: ${data.get('hoTen').trim()} | Kỹ năng: ${skills}`;
  result.classList.remove('d-none');
};
```

```html
<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="alert"></div>
```

## Kiểm tra nhanh

```bash
node --check ex26/js/script.js
```

## Quy trình commit

Message theo chuẩn Conventional Commits, ví dụ:

```bash
git init
git add index.html
git commit -m "feat: ex26/tạo khung html cơ bản"
git add css/style.css index.html
git commit -m "style: ex26/khai báo css variables và liên kết stylesheet"
git log --oneline
```

Dựng lại toàn bộ lịch sử từ các thư mục commit `1` đến `26`:

```bash
mkdir ex26 && cd ex26 && git init
for n in $(seq 1 26); do
  cp -r ../commits/$n/. .
  rm message.txt
  git add -A
  git commit -F ../commits/$n/message.txt
done
```

## Ảnh chụp

![Giao diện trang ở màn hình 1280px](screenshot.png)
