# Bài 28: Trình chiếu ảnh Carousel & Tabs

Carousel có chú thích, thanh chỉ mục và Nav Pills / Tab Content.

Bootstrap 6.0.0-alpha.2 qua CDN, tệp JS nạp dạng module.

## Cấu trúc

- `ex28/index.html`
- `ex28/css/style.css`
- `ex28/images/`
- `ex28/README.md`

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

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
<button
  type="button"
  data-bs-target="#trinh"
  data-bs-slide-to="1"
  aria-label="Đến ảnh 2"
></button>
```

```html
<button
  class="nav-link"
  id="tab2"
  type="button"
  role="tab"
  data-bs-toggle="tab"
  data-bs-target="#t2"
  aria-controls="t2"
  aria-selected="false"
>
  Lịch trình
</button>
```

## Ảnh chụp

![Preview giao diện trang](images/screenshot.png)

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
