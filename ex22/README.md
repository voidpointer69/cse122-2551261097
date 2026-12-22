# Bài tập HTML, CSS và JavaScript - Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables và JS

## Mô tả

Bảng màu khai báo bằng biến CSS trong `:root` (chế độ Sáng) và được ghi đè trong `body.toi` (chế độ Tối). Nút gạt `role="switch"` thêm hoặc bỏ class `toi` trên `<body>` bằng JavaScript, màu chuyển mượt bằng `transition`. Tên class sử dụng tiếng Việt không dấu vì đề bài yêu cầu vậy.

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc trang.
- `css/style.css`: bảng biến màu và kiểu trình bày.
- `js/script.js`: xử lý nút gạt.
- `images/Screenshot.png`: ảnh preview giao diện

## Đoạn mã tiêu biểu

Nút gạt trong `index.html`, dùng `role="switch"` và `aria-checked` để trình đọc màn hình biết trạng thái:

```html
<button type="button" class="cong-gat" id="cong-gat" role="switch" aria-checked="false" aria-label="Chế độ tối">
  <span class="chot"></span>
</button>
```

Bảng màu Sáng khai báo trong `:root`, chế độ Tối chỉ ghi đè những biến cần đổi (`css/style.css`):

```css
:root {
  --nen: #ffffff;
  --chu: #0f172a;
  --the: #f1f5f9;
  --nhan: #2563eb;
}

body.toi {
  --nen: #0f172a;
  --chu: #e2e8f0;
  --the: #1e293b;
  --nhan: #60a5fa;
}
```

Chuyển màu mượt bằng `transition`:

```css
body,
.the,
h2,
.cong-gat,
.chot {
  transition:
    background-color var(--thoi-gian) ease,
    color var(--thoi-gian) ease,
    border-color var(--thoi-gian) ease,
    transform var(--thoi-gian) ease;
}
```

Bật hoặc tắt chế độ Tối và cập nhật dòng trạng thái (`js/script.js`):

```js
const capNhatGiaoDien = (laToi) => {
  document.body.classList.toggle("toi", laToi);
  nutGat.setAttribute("aria-checked", String(laToi));
  trangThai.textContent = laToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (mặc định).";
};

nutGat.addEventListener("click", () => {
  capNhatGiaoDien(!document.body.classList.contains("toi"));
});
```

## Ảnh chụp

![Giao diện trang](images/Screenshot.png)

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
