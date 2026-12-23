# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion

Card danh lam thắng cảnh, hộp thoại `<dialog>` cập nhật theo địa danh và Accordion dựng trên `<details>`.

Bootstrap 6.0.0-alpha.2 qua CDN, tệp JS nạp dạng module.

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
- `js/script.js`: tương tác trang 
- `images/`: Các ảnh danh lam thắng cảnh cùng ảnh preview UI

## Nhúng Bootstrap

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="css/style.css">
...
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

## Đoạn mã tiêu biểu

```js
const updateDialog = (event) => {
  const { title, info } = event.relatedTarget?.dataset ?? {};
  dialogTitle.textContent = title || 'Chi tiết địa danh';
  dialogBody.textContent = info || 'Thông tin đang được cập nhật.';
};

dialog.addEventListener('show.bs.dialog', updateDialog);
```

```html
<details class="accordion-item" name="ac" open>
  <summary class="accordion-header">Kinh nghiệm du lịch</summary>
  <div class="accordion-body">...</div>
</details>
```

## Kiểm tra nhanh

```bash
node --check ex27/js/script.js
```

## Ảnh chụp

![Giao diện trang ở màn hình 1280px](images/screenshot.png)

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
