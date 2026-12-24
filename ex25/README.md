# Bài 25: Trang du lịch với Navbar & Grid

Trang giới thiệu điểm đến của CSE.TLU Travel dùng Bootstrap 6.0.0-alpha.2 qua CDN: thanh điều hướng co giãn, trên màn hình nhỏ menu chuyển thành Drawer (hộp `<dialog>`), khối Hero và lưới 12 cột gồm 3 Card địa danh (3 cột từ 768px, xếp chồng 1 cột trên màn hình nhỏ). Ảnh card cùng chiều cao nhờ `object-fit: cover`. Năm ở footer tự cập nhật, card xuất hiện lần lượt bằng Web Animations API.

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc trang.
- `css/style.css`: kiểu trình bày trang.
- `js/script.js`: Cập nhật giao diện.
- `images/`: ảnh 3 danh lam thắng cảnh và 1 ảnh preview UI.


## Nhúng Bootstrap

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
...
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Đoạn mã tiêu biểu

```html
<button class="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#menu" aria-controls="menu" aria-label="Mở menu">
  <span class="navbar-toggler-icon" aria-hidden="true"></span>
</button>
<dialog class="drawer drawer-end" id="menu" aria-labelledby="menu-title">
  ...
</dialog>
```

```css
.card-img-top {
  width: 100%;
  height: var(--card-img-height);
  object-fit: cover;
}
```

## Ảnh chụp

![Giao diện trang ở màn hình 1280px](images/screenshot.png)

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
