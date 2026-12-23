# Bài tập HTML và CSS - Bài 29: Bố cục cổng thông tin 4 vùng bằng CSS Grid Areas

## Mô tả

Trang "Bảng kết quả học tập" dùng Bootstrap 6.0.0-alpha.2 qua CDN: bảng sinh viên có `caption`, dòng xen kẽ màu và đổi màu khi rê chuột, huy hiệu trạng thái, bọc trong `.table-responsive` để cuộn ngang trên điện thoại. Thanh phân trang đổi trang đang chọn bằng JavaScript, nút Trước và Sau tự khóa ở trang đầu và trang cuối. Năm ở footer tự cập nhật.

## Ảnh demo

![Ảnh preview giao diện](images/screenshot.png)

## Cài đặt

Không cần cài đặt thêm thư viện hay công cụ build. Để chạy HTML thuận tiện và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: _Ritwick Dey_) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở file `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào `index.html` chọn **Open with Live Server**.
- **Mở trực tiếp:** Mở file `index.html` bằng trình duyệt để xem nội dung bài tập. CSS nằm trong `css/style.css`.

## Tệp chính

- `index.html`: cấu trúc trang.
- `css/style.css`: kiểu trình bày và bản đồ vùng lưới.
- `js/scritp.js`: Tương tác và đổi giao diện
- `images/`: screenshot.png.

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
<script type="module" src="js/script.js"></script>
```

## Đoạn mã tiêu biểu

Bảng có `caption` (ẩn bằng `visually-hidden`, trình đọc màn hình vẫn đọc được), đầu bảng tối và ô số thứ tự dùng `scope="row"`:

```html
<div class="table-responsive">
  <table class="table table-striped table-hover align-middle">
    <caption class="visually-hidden">
      Kết quả học tập của 5 sinh viên trong học kỳ 2 - 2026
    </caption>
    <thead data-bs-theme="dark">
      <tr>
        <th scope="col">#</th>
        <th scope="col">Mã SV</th>
        ...
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">1</th>
        <td>2251172001</td>
        <td>Nguyễn Văn An</td>
        <td>64KTPM1</td>
        <td>8.6</td>
        <td><span class="badge theme-success">Đạt</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

Phân trang: số trang dùng `data-page`, nút Trước và Sau dùng `data-step`:

```html
<nav aria-label="Phân trang danh sách sinh viên">
  <ul class="pagination justify-content-center mb-0">
    <li class="page-item disabled">
      <a
        class="page-link"
        href="#"
        data-step="-1"
        aria-label="Trang trước"
        aria-disabled="true"
        tabindex="-1"
        >Trước</a
      >
    </li>
    <li class="page-item active">
      <a
        class="page-link"
        href="#"
        data-page="1"
        aria-label="Trang 1"
        aria-current="page"
        >1</a
      >
    </li>
    <li class="page-item">
      <a class="page-link" href="#" data-page="2" aria-label="Trang 2">2</a>
    </li>
    <li class="page-item">
      <a class="page-link" href="#" data-step="1" aria-label="Trang sau">Sau</a>
    </li>
  </ul>
</nav>
```

Đổi trang đang chọn và khóa nút Trước, Sau ở hai đầu (`js/script.js`):

```js
const showPage = (page) => {
  if (!Number.isInteger(page) || page < 1 || page > pageLinks.length) return;

  pageLinks.map((link) => {
    const isActive = Number(link.dataset.page) === page;
    link.closest(".page-item").classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    return link;
  });

  stepLinks.map((link) => {
    const target = page + Number(link.dataset.step);
    const isDisabled = target < 1 || target > pageLinks.length;
    link.closest(".page-item").classList.toggle("disabled", isDisabled);
    link.setAttribute("aria-disabled", String(isDisabled));
    link.tabIndex = isDisabled ? -1 : 0;
    return link;
  });
};
```

Căn giữa body, đặt chiều cao tối thiểu và thu gọn lề trên màn hình nhỏ (`css/style.css`):

```css
body {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  margin: 0 auto;
}

@media (width < 576px) {
  main.container .card-body.p-7 {
    padding: 1rem !important;
  }
}
```
> [!NOTE]
> Vì nhập Bootstrap qua CDN nên cách duy nhất để đè được padding Bootstrap là !important 

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
