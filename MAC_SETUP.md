# Chạy TMP Travel trên Mac

## Cách chạy (5 phút)

1. Tải file `tmp-travel-platform-v2.zip` về, bấm đúp để giải nén
   (bản zip này mở bằng Finder, không bị lỗi quyền như bản .tar.gz cũ).
2. Kiểm tra Node — mở Terminal, gõ:
   ```bash
   node -v
   ```
   Phải từ **v20.9 trở lên** (khuyên dùng Node 22). Nếu cũ hơn,
   tải bản mới tại https://nodejs.org rồi mở lại Terminal.
3. Vào thư mục vừa giải nén, cài và chạy:
   ```bash
   cd tmp-travel-platform
   npm install
   npm run dev
   ```
4. Mở http://localhost:3000 — trang tự chuyển sang `/en`.

## Lỗi đã sửa ở bản v2 (28/11/2026)

- **Cảnh báo CSS `@theme` / "Parsing CSS source code failed":**
  nguyên nhân là Tailwind v4 chưa được nối vào Next.js —
  file `globals.css` có `@theme` nhưng không có plugin nào xử lý nó,
  nên CSS build ra chỉ còn 4KB và trang mất hết màu/nút/bố cục.
  Đã sửa bằng cách thêm `@tailwindcss/postcss` + file
  `postcss.config.mjs`. Kiểm chứng: CSS build ra nay là ~35KB,
  có đầy đủ màu thương hiệu (`--color-brand-600`, `.bg-brand-600`),
  và `npm run dev` không còn cảnh báo CSS nữa.
- **File nén cũ (.tar.gz) giữ quyền root:** giải nén trên Mac báo lỗi
  "Cannot change ownership". Bản v2 dùng .zip nên Finder giải nén
  bình thường.

## Lỗi đã sửa ở bản v3 (28/11/2026)

- **Lỗi `Route "/[locale]": Next.js encountered URL data...`**
  (dòng `const { locale } = await params` ở `page.tsx:19`):
  Next.js 16 bật Cache Components nên trang nào đọc `params` /
  `searchParams` cũng phải khai báo `export const instant = false;`.
  Đã thêm cho tất cả 16 trang/layout còn thiếu. Kiểm chứng:
  `npx tsc --noEmit` đạt, `npm run build` đạt, chạy dev mở
  `/vi` và `/en` đều 200 và log không còn lỗi này nữa.
- **Cảnh báo hydration `bis_skin_checked="1"`:** KHÔNG phải lỗi code —
  đó là extension trên trình duyệt tự chèn thuộc tính vào mọi thẻ div.
  Mở web bằng cửa sổ Ẩn danh là hết. Không cần sửa code.

## Có gì mới ở bản v7 (28/11/2026) — Header làm lại từ đầu

- **Header hoàn toàn mới:** dải tiện ích xanh navy trên cùng (hotline +
  Hỗ trợ 24/7 bên trái; tiền tệ, ngôn ngữ, Đặt chỗ của tôi, Đăng nhập
  bên phải) để thanh chính gọn; logo hai màu (TMP xanh navy + Travel
  cam, bỏ dòng chữ phụ); menu dạng chữ, mục đang chọn là chữ xanh đậm
  có gạch chân cam — không còn khung, không còn nút pill; nút tìm kiếm
  dạng icon mở ra bảng tìm kiếm có gợi ý phổ biến (thanh tìm kiếm ở
  header đã bỏ, tìm kiếm chính nằm ở hero); nút WhatsApp xanh lá và
  nút cam "Đặt ngay" (nút "Đặt chỗ của tôi" cũ làm nút chính là vô lý
  nên đã chuyển xuống dải trên). Header dính trên cùng, cuộn xuống mới
  hiện bóng.

## Có gì mới ở bản v6 (28/11/2026) — Kinh nghiệm du lịch + header mới

- **Kinh nghiệm du lịch** (`/[locale]/guides`): 10 bài viết gốc do TMP Travel
  tự viết (tiếng Việt + tiếng Anh), không sao chép nội dung hay ảnh của
  Klook: Jeep tour Mũi Né, Củ Chi – Tây Ninh 1 ngày, Miền Tây 1 ngày,
  Đà Lạt 2–3 ngày, Nha Trang – Cam Ranh, Vũng Tàu 1 ngày, phố cổ & ăn
  uống Hà Nội, Hạ Long 1–2 ngày, Sa Pa, Hội An – Đà Nẵng. Mỗi bài có mục
  lục, mẹo hay, câu hỏi thường gặp, khung liên hệ (hotline / WhatsApp)
  và tour liên quan với giá thật. Ảnh bìa: ảnh thật Mũi Né của bạn hoặc
  Unsplash. Trang chủ có mục "Kinh nghiệm du lịch" (4 bài mới nhất),
  menu và footer đều có link, sitemap đã gồm các bài viết.
- **Header làm lại cho đẹp hơn:** dính trên cùng, mờ nền + bóng nhẹ; logo
  "T" nền gradient xanh; ô tìm kiếm tinh gọn; tiền tệ + ngôn ngữ gộp
  thành một cụm; hotline hiển thị dạng chữ gọn (không còn nền pill nặng);
  nút "Đặt chỗ của tôi" gradient cam có bóng và nhấc lên khi rê chuột;
  menu dưới có gạch chân động khi rê, mục đang xem có nền xanh nhạt
  (không còn khung viền xanh đậm như trước); WhatsApp thành nút xanh lá.
  Mobile vẫn gọn: logo + icon tìm kiếm + menu.

## Lỗi đã sửa ở bản v5 (28/11/2026) — thiết kế lại kiểu Klook

- Trang chủ dày và giống Klook hơn: hero lớn với thanh tìm kiếm nằm trên
  ảnh, gợi ý tìm kiếm nhanh, dải tin cậy (hotline 24h, WhatsApp, thanh
  toán sau chuyến đi, hủy miễn phí), điểm đến cuộn ngang kèm số tour thật,
  thêm mục bán chạy và điểm tham quan nổi bật, khuyến mãi DEMO dạng dải.
- Thẻ tour kiểu Klook: ảnh 4:3, giá cam, badge chỉ khi dữ liệu có thật
  (Bán chạy; −5% DEMO cho tour Jeep Mũi Né), không bịa sao đánh giá.
- Trang danh sách: sidebar lọc (danh mục / điểm đến / thời lượng / giá
  tối đa) + thanh sắp xếp; mobile gập lại được.
- Trang chi tiết: gallery ảnh lớn + thumbnail, lịch trình dạng timeline,
  chính sách hủy/thanh toán dạng accordion.
- Ảnh thật Mũi Né của bạn (`public/images/mui-ne-*.jpg`) đã dùng cho tour
  Jeep, thẻ điểm đến Mũi Né và tuyến Sài Gòn–Mũi Né.
- Chỉ sửa giao diện — logic đặt chỗ, thanh toán, database không đổi.

## Lỗi đã sửa ở bản v4 (28/11/2026)

- **Cảnh báo "multiple lockfiles / workspace root":** do trên máy còn
  bản copy cũ của project (ví dụ trong Downloads hoặc Thùng rác),
  Next.js đoán nhầm thư mục gốc. Đã ghim `turbopack.root` vào đúng
  thư mục project trong `next.config.ts`, và bạn nên xóa các bản
  copy cũ đi, chỉ giữ một bản duy nhất.

## Nếu chạy mà vẫn báo lỗi cũ — kiểm tra mình đang ở đúng thư mục chưa

Lỗi `instant` ở `page.tsx:19` chỉ còn xảy ra khi Terminal đang chạy
bản code cũ (v1/v2). Kiểm tra nhanh trước khi chạy:

```bash
pwd
grep -n "instant" "src/app/[locale]/page.tsx"
```

- Nếu `grep` in ra `export const instant = false;` thì đúng bản v3/v4.
- Nếu `grep` không in gì, bạn đang ở thư mục bản cũ: đóng Terminal,
  xóa bản cũ (kể cả trong Thùng rác), giải nén lại bản mới nhất rồi
  chạy trong thư mục mới đó.
- Sau khi đổi bản code, xóa cache cũ rồi chạy lại:
  ```bash
  rm -rf .next
  npm install
  npm run dev
  ```

## Lệnh khác

```bash
npm run build      # build production, kiểm tra lỗi
npm start          # chạy bản production (sau khi build)
npm run lint       # kiểm tra ESLint
npm run typecheck  # kiểm tra TypeScript
```

Không cần key gì để chạy thử: chưa có Supabase thì app tự dùng
dữ liệu demo, booking lưu tạm ở `.data/bookings.json`.
