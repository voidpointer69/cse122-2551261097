# Bài 28: Trình chiếu ảnh Carousel & Tabs

Carousel có chú thích, thanh chỉ mục và Nav Pills / Tab Content.

Bootstrap 6.0.0-alpha.2 qua CDN, tệp JS nạp dạng module.

## Cấu trúc

- `ex28/index.html`
- `ex28/css/style.css`
- `ex28/js/script.js`
- `ex28/images/`
- `ex28/README.md`

## Chạy bài

```bash
cd ex28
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

```html
<button type="button" data-bs-target="#trinh" data-bs-slide-to="1" aria-label="Đến ảnh 2"></button>
```

```html
<button class="nav-link" id="tab2" type="button" role="tab" data-bs-toggle="tab" data-bs-target="#t2" aria-controls="t2" aria-selected="false">Lịch trình</button>
```

## Kiểm tra nhanh

```bash
node --check ex28/js/script.js
```

## Quy trình commit

Message theo chuẩn Conventional Commits, ví dụ:

```bash
git init
git add index.html
git commit -m "feat: ex28/tạo khung html cơ bản"
git add css/style.css index.html
git commit -m "style: ex28/khai báo css variables và liên kết stylesheet"
git log --oneline
```

Dựng lại toàn bộ lịch sử từ các thư mục commit `1` đến `26`:

```bash
mkdir ex28 && cd ex28 && git init
for n in $(seq 1 26); do
  cp -r ../commits/$n/. .
  rm message.txt
  git add -A
  git commit -F ../commits/$n/message.txt
done
```

## Ảnh chụp

![Giao diện trang ở màn hình 1280px](images/screenshot.png)
