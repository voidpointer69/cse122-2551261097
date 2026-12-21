# Bài tập HTML và CSS - Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

## Mô tả

Trang thử nghiệm 13 hiệu ứng ảnh: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Nút chọn là các thẻ `radio` ẩn kết hợp `label` và bộ chọn `:checked ~`, nên chuyển hiệu ứng mượt bằng `transition` mà không cần JavaScript. Hiệu ứng Wave dùng bộ lọc `<svg><filter id="song">`, chữ ánh kim dùng `background-clip: text`.

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc trang và bộ lọc SVG.
- `css/style.css`: kiểu trình bày và các hiệu ứng.
- `images/hoahong.gif`: ảnh thử nghiệm.

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
