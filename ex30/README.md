# Bài 30: Bảng điều khiển quản trị Admin Dashboard

Bố cục Admin Dashboard gồm Sidebar, Stat Cards, Progress và List Group.

Bootstrap 6.0.0-alpha.2 qua CDN, tệp JS nạp dạng module.

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Cấu trúc

- `ex30/index.html`
- `ex30/css/style.css`
- `ex30/js/script.js`
- `ex30/README.md`

## Nhúng Bootstrap

```html
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css"
/>
<link rel="stylesheet" href="css/style.css" />
...
<script
  type="module"
  src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"
></script>
```

## Đoạn mã tiêu biểu

```html
<div
  class="progress"
  role="progressbar"
  aria-label="Tỉ lệ sinh viên"
  aria-valuenow="80"
  aria-valuemin="0"
  aria-valuemax="100"
>
  <div class="progress-bar theme-primary" style="width: 80%"></div>
</div>
```

```js
bars.map((bar) =>
  bar.animate([{ width: "0%" }, { width: bar.style.width }], {
    duration: 800,
    easing: "ease-out",
  }),
);
```

## Kiểm tra nhanh

```bash
node --check ex30/js/script.js
```

## Quy trình commit

Message theo chuẩn Conventional Commits, ví dụ:

```bash
git init
git add index.html
git commit -m "feat: ex30/tạo khung html cơ bản"
git add css/style.css index.html
git commit -m "style: ex30/khai báo css variables và liên kết stylesheet"
git log --oneline
```

Dựng lại toàn bộ lịch sử từ các thư mục commit `1` đến `28`:

```bash
mkdir ex30 && cd ex30 && git init
for n in $(seq 1 28); do
  cp -r ../commits/$n/. .
  rm message.txt
  git add -A
  git commit -F ../commits/$n/message.txt
done
```

## Ảnh chụp

![Giao diện trang ở màn hình 1280px](images/screenshot.png)
