# Bài tập HTML và CSS - Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Mô tả

Thư viện 6 ảnh danh thắng xếp trên lưới 3 cột, mỗi ô cắt tràn bằng `overflow: hidden`, ảnh phóng to mượt bằng `transform: scale(1.12)` khi rê chuột và có lớp phủ tên địa danh dùng `position: absolute` kết hợp `linear-gradient`.

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc trang.
- `css/style.css`: kiểu trình bày và hiệu ứng.
- `images/`: 6 ảnh danh thắng và ảnh preview giao diện trang

## Đoạn mã tiêu biểu

Mỗi ô ảnh trong `index.html`, ảnh có đủ `alt`, `width` và `height`:

```html
<figure class="o-anh">
  <img
    src="images/1-vinh-ha-long.jpg"
    alt="Vịnh Hạ Long"
    width="860"
    height="573"
  />
  <figcaption class="lop-phu">Vịnh Hạ Long</figcaption>
</figure>
```

Lưới 3 cột, mọi ảnh cùng chiều cao nhờ `object-fit` (`css/style.css`):

```css
.luoi-anh {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--khoang-cach);
}

.o-anh img {
  display: block;
  width: 100%;
  height: var(--cao-anh);
  object-fit: cover;
}
```

Phóng to ảnh khi rê chuột:

```css
.o-anh {
  position: relative;
  overflow: hidden;
}

.o-anh img {
  transition: transform var(--thoi-gian) ease;
}

.o-anh:hover img {
  transform: scale(1.12);
}
```

Co lưới theo kích thước màn hình và tôn trọng người dùng tắt hiệu ứng chuyển động:

```css
@media (max-width: 900px) {
  .luoi-anh {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .luoi-anh {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .o-anh img {
    transition: none;
  }
}
```

## Ảnh chụp

![Giao diện trang](images/Screenshot.png)

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
