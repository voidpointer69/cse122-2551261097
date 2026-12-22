# Bài tập HTML và CSS - Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Mô tả

Trang "Bảng giá khoá học" gồm 3 gói Starter, Pro và Team xếp trên lưới `repeat(3, 1fr)`. Gói Pro ở giữa được làm nổi bật bằng viền chàm `2px solid #4f46e5`, nhấc cao `translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`. Trang dùng CSS thuần, hỗ trợ dark mode và có hiệu ứng nâng thẻ khi rê chuột.

## Ảnh demo

Chế độ sáng:

![Giao diện chế độ sáng](images/demo.png)

Chế độ tối:

![Giao diện chế độ tối](images/demo-dark.png)

## Cách sử dụng

Mở file `index.html` bằng trình duyệt hoặc dùng extension **Live Server** trong Visual Studio Code.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── demo.png
│   └── demo-dark.png
├── README.md
└── .gitignore
```

Hai ảnh trong `images/` chỉ dùng cho README, trang web không nạp ảnh nào.

## Code snippet

Lưới 3 cột và thẻ bằng nhau, nút luôn nằm thẳng hàng ở đáy nhờ Flexbox dọc:

```css
.bang-gia {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: 20px;
}

.plan {
  display: flex;
  flex-direction: column;
}

.quyen-loi {
  flex: 1;
}
```

Làm nổi bật gói giữa:

```css
.plan.hot {
  margin-bottom: var(--lift-hot);
  border-color: var(--color-accent-border);
  box-shadow: var(--shadow-hot);
  transform: translateY(var(--lift-hot));
}
```

Cấu trúc một thẻ gói:

```html
<article class="plan hot" aria-labelledby="plan-pro">
  <span class="huy-hieu">PHỔ BIẾN NHẤT</span>
  <h2 id="plan-pro">Pro</h2>
  <p class="gia">
    <span class="so-tien">499</span>
    <span class="don-vi">k/tháng</span>
  </p>
  <ul class="quyen-loi">
    <li>30 bài HTML/CSS/JS</li>
  </ul>
  <button type="button" class="nut nut-chinh" aria-label="Đăng ký gói Pro">
    Đăng ký ngay
  </button>
</article>
```

## Mâu thuẫn, điểm khó hiểu của đề và cách xử lý

1. **Nút thẳng hàng ở đáy và `translateY(-10px)`:** đề yêu cầu ba thẻ cao bằng nhau với nút thẳng hàng ở đáy, nhưng cũng yêu cầu nhấc gói Pro lên 10px. Nếu chỉ dịch thẻ lên thì nút của gói Pro cao hơn hai nút còn lại 10px. Cách xử lý: giữ `transform: translateY(-10px)` và thêm `margin-bottom: -10px` cho `.plan.hot`. Đánh đổi: thẻ Pro cao hơn hai thẻ còn lại 10px ở phía trên, đáy thẻ và nút vẫn thẳng hàng.
2. **Đề được cập nhật ngày 10/12/2026:** nội dung gói Pro đổi từ "Bootstrap 5" thành "Bootstrap 6", bài nộp trước ngày đó chấm theo đề cũ. Bài này làm sau ngày đó nên dùng "Bootstrap 6". Chữ này chỉ là nội dung quyền lợi, trang không nạp Bootstrap.
3. **Tên bảng giá:** tiêu đề đề bài ghi "Bảng giá dịch vụ", còn nội dung trang và ảnh mẫu ghi "Bảng giá khoá học". Trang dùng "Bảng giá khoá học" cho `h1`, còn chân trang giữ đúng tiêu đề của đề.
4. **"Bảng" nhưng là lưới thẻ:** đề gọi là Pricing Table nhưng yêu cầu lưới thẻ `repeat(3, 1fr)`, không phải bảng dữ liệu. Trang không dùng `<table>` nên không có `caption`. Thay vào đó vùng chứa các gói là `<section>` có `aria-label`.
5. **Hiệu ứng chuyển động:** dòng mô tả của trang nhắc "hiệu ứng chuyển động" nhưng đề không nói cụ thể. Trang nâng thẻ lên 4px khi rê chuột bằng `transition`, và tắt hiệu ứng khi người dùng bật giảm chuyển động.
6. **Không yêu cầu JavaScript:** đề chỉ nêu hai tệp `index.html` và `css/style.css`, nên không tạo `js/script.js`.
7. **Dark mode và màu chỉ định:** đề chỉ định cứng màu `#4f46e5` cho nút và viền gói Pro. Nút Pro giữ nguyên màu này ở cả hai chế độ, còn nền, chữ, viền và huy hiệu đổi theo `prefers-color-scheme`. Viền gói Pro ở chế độ tối dùng `#818cf8` để đủ tương phản.
8. **Tệp ngoài danh sách:** đề liệt kê hai tệp, bài nộp có thêm `README.md`, `.gitignore` và ảnh demo theo quy ước chung.

## Quy ước đặt tên

Dù đề yêu cầu quy ước tiếng Anh cho tên thư mục và tệp, tên class trong bài vẫn đặt bằng tiếng Việt không dấu (ví dụ `.khung`, `.bang-gia`, `.huy-hieu`). Riêng `.plan` và `.hot` giữ nguyên vì chính đề chỉ định tên này. Tên biến CSS dùng tiếng Anh (ví dụ `--color-accent`, `--shadow-hot`).

## Tác giả và liên hệ

Repository: [voidpointer69/cse122-2551261097](https://github.com/voidpointer69/cse122-2551261097.git)
