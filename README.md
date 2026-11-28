# TMP Travel — Explore Vietnam, Book Your Journey

A Klook-inspired online travel booking platform (OTA) for TMP Travel — built
with its own branding (never Klook's logo or IP). Tours, attraction tickets,
private cars with drivers and airport transfers, booked online.

**Phase 1 status:** working foundation — homepage, search/filter, product
detail, booking engine (server-validated prices), admin dashboard (read-only
demo), SEO basics, payment adapter (sandbox only), Supabase schema + seed.
See `ARCHITECTURE.md` for the full picture.

## v10 — Booking widget: date placeholder, customer copy, DEMO labels removed (28/11/2026)

- **Giá Jeep Tour:** kiểm tra trực tiếp trang live tmptravel.info.vn —
  giá Jeep đúng là "From ₫3,400,000 / group", Total ₫3,400,000. Giá
  ₫650,000/người trong ảnh chụp thứ 2 của Thuy là giá của tour khác
  (Saigon Street Food Tour, giá tham khảo theo người) — không phải giá
  Jeep. Nếu ảnh đó chụp trên trang Jeep thì đó là trang cũ còn lưu
  trong cache điện thoại.
- **Ô ngày trống:** ô chọn ngày trong widget đặt tour (và ô tìm kiếm)
  giờ hiện chữ "Chọn ngày"/"Select a date" khi chưa chọn — trước đây
  Safari trên iPhone không hiện gì nên ô trông trống trơn.
- **Chữ "dân dev" lọt ra ngoài:** dòng "Final price is re-validated
  server-side… browser-sent prices are never trusted" dưới tổng tiền
  đã đổi thành câu cho khách: "Giá cuối cùng sẽ được xác nhận trước
  khi bạn hoàn tất đặt chỗ."
- **Nhãn DEMO DATA:** đã gỡ khỏi trang chi tiết tour và khỏi footer —
  khách vào web live không nên thấy chữ DEMO. Ghi chú demo vẫn còn
  trong README/admin.

## v9 — Mobile hero + floating bar fixes (28/11/2026)

- **Hero bị cắt trên điện thoại (lỗi Thuy báo 13:45, xem trên iPhone):**
  hero đặt chiều cao cố định 560px nhưng nội dung xếp chồng trên mobile
  (badge + tiêu đề 4 dòng + phụ đề + ô tìm kiếm 5 hàng) cao hơn 560px,
  lại căn giữa nên dòng đầu tiêu đề bị đẩy ra khỏi mép trên (khuất sau
  header) và dòng hotline/WhatsApp tràn xuống đè lên các thẻ danh mục
  (vệt chữ mờ "ine 84…" / "Whats…" trong ảnh chụp). Sửa: hero dùng
  `min-h` thay cho `h` cố định, thêm đệm `py-12`, tiêu đề mobile nhỏ
  lại (`text-4xl` thay cho `text-5xl`) — hero giờ cao theo nội dung.
- **Nút nổi che nội dung:** cụm 3 nút tròn/viên góc phải dưới (gọi,
  WhatsApp, "Đặt ngay") trôi trên nội dung và che mất chữ thẻ
  Attractions khi cuộn. Thay bằng thanh tác vụ cố định full-width ở
  đáy màn hình mobile: nền trắng đặc, 3 nút đều nhau Gọi ngay /
  WhatsApp / Đặt ngay, có đệm safe-area; nội dung cuối trang đã có
  sẵn 96px đệm nên không bị che.
- **Ô ngày đi trống trên mobile:** ô `type="date"` chưa chọn ngày thì
  Safari mobile không hiện gì. Thêm nhãn nhỏ "Ngày đi"/"Date" (và
  "Số khách"/"Guests") phía trên ô nhập.

## v8 — Header icons + wrap fix (28/11/2026)

- **Header icons:** every nav item now has an icon (Tour = compass, Hoạt
  động = ticket, Điểm tham quan = landmark, Thuê xe riêng = car, Đưa đón
  sân bay = plane, Kinh nghiệm du lịch = book) — desktop and mobile menu.
- **"Đặt ngay" wrap bug fixed:** the orange CTA (and WhatsApp pill) now
  has `whitespace-nowrap` so it never wraps to two lines. Nav text
  tightened to 14px so the icons fit in one row.
- **"Điểm đến" removed from the nav:** it linked to the exact same page
  as "Tour" (`/tours`), a duplicate — removing it made room for the
  icons. It can come back when a real destinations page exists.

## v7 — Creative header rebuild (28/11/2026)

- **Header rebuilt from scratch** (`src/components/Header.tsx`): deep-navy
  utility strip on top (hotline + 24/7 support left; currency, language,
  My Bookings, Login right) so the main bar is clean; main bar has the
  two-tone logo (TMP navy + Travel orange, no tagline), a text-only nav
  whose active item is bold navy with an orange underline bar — no
  boxes, pills or outlines anywhere — a search icon that opens a panel
  with popular searches (the header search bar is gone; search lives in
  the hero), a green WhatsApp pill and a gradient-orange "Book now" CTA
  (the old "My Bookings" CTA was illogical as the main action). Sticky
  with a shadow that appears on scroll; mobile menu uses an orange left
  bar for the active item.

## v6 — Travel Guides + header redesign (28/11/2026)

- **Travel Guides (`/[locale]/guides`, `/[locale]/guides/[slug]`)** — 10
  original guides, written by TMP Travel in our own words (VI + EN), in
  `src/lib/data/guides.ts`: Mui Ne Jeep Tour, Cu Chi – Tay Ninh 1 day,
  Mekong Delta 1 day, Da Lat 2–3 days, Nha Trang – Cam Ranh, Vung Tau
  1 day, Hanoi Old Quarter food walk, Ha Long 1–2 days, Sa Pa, Hoi An –
  Da Nang. Each guide has sections, tips, FAQ, a CTA box (hotline /
  WhatsApp) and related products with real prices only. No Klook text or
  images were copied; covers are Thuy's real Mui Ne photos or Unsplash.
- Header nav, homepage section (latest 4 guides) and footer now link to
  the guides; guides are in `sitemap.xml` and detail pages carry
  Article JSON-LD.
- **Header redesigned** (Klook-style polish, TMP branding kept): sticky
  with backdrop blur + soft shadow; gradient-blue logo mark; refined
  search pill; currency + language merged into one pill group; hotline
  as clean text; gradient orange CTA pill with hover lift; nav row with
  animated underlines and a soft blue pill for the active item; WhatsApp
  as a green pill; mobile menu stays clean (logo + search icon + menu).

## v5 — Klook-style redesign (28/11/2026)

Design pass only — no booking, payment or database logic changed:
- Homepage: larger hero with search overlaid + popular-search chips, trust
  strip (24h hotline, WhatsApp, pay after trip, free cancellation),
  horizontal-scroll destination cards with real tour counts, best-sellers
  and top-attractions sections, DEMO promo strip.
- ProductCard rebuilt Klook-style: 4:3 photo, badges only when data
  supports them (Best seller; −5% DEMO on the Mui Ne Jeep Tour), orange
  price, no fake star ratings.
- Listing page: desktop filter sidebar (category / destination / duration /
  max price) + sort bar; collapsible filters on mobile.
- Detail page: gallery with main image + thumbnails, itinerary timeline,
  cancellation/payment accordions, related products as ProductCards.
- Slimmer header, denser footer with payment text (cash after trip /
  bank transfer — no fake logos).
- Real photos: Thuy's own Mui Ne photos in `public/images/` (red dunes,
  jeep dunes, Fairy Stream, fishing village) now power the Mui Ne Jeep
  Tour gallery, the Mui Ne destination card and the HCMC–Mui Ne route.
  Other destinations still use Unsplash — real photos still needed.
- Mobile: floating contact bar can no longer cover form fields
  (`body` bottom padding on small screens).

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in when you have the keys (optional in Phase 1)
npm run dev                  # http://localhost:3000  → redirects to /en
npm run build
npm start
npm run lint
npm run typecheck
```

No keys are required to run Phase 1: without Supabase env vars the app falls
back to the local demo catalogue (`src/lib/data/products.ts`) and bookings
are stored in the gitignored `.data/bookings.json` (dev only).

## What is real vs demo

| Area | Status |
|---|---|
| Mui Ne Jeep Tour 3,400,000đ/group; Saigon–Cu Chi–Tay Ninh 3,300,000đ/group; HCMC→Vung Tau 1,100,000đ/leg; HCMC→Mui Ne/Phan Thiet 1,400,000đ/leg | **Real prices** from Thuy's business |
| Other prices | Labelled “from / tham khảo” — confirm before booking |
| Ratings / reviews | **None** — the UI shows “No reviews yet” until real reviews exist |
| Promotions | **Demo** codes, clearly labelled |
| Payments | Sandbox/mock only — no real money moves |
| Bookings | Saved to Supabase when configured, else local `.data/` JSON (dev) |
| Auth | Supabase Auth stub — needs project keys to enable |

## Environment variables

See `.env.example`. Required for production:

- `NEXT_PUBLIC_SITE_URL` — production: `https://tmptravel.vn` (domain NOT yet
  pointed to Vercel — do not claim it is live)
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` — **server-only**, never in frontend code
- Optional: `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`,
  `NEXT_PUBLIC_GOOGLE_ADS_ID`
- Payments (Phase 3): VNPay / MoMo / ZaloPay / Stripe merchant keys

## Supabase setup

1. Create a project at https://supabase.com (Thuy to provide access).
2. Run `supabase/migrations/0001_init.sql` in the SQL editor (or `supabase db push`).
3. Run `supabase/seed.sql` for the demo catalogue.
4. Enable Auth providers (Email + Google) and set the first admin's
   `profiles.is_admin = true` manually.
5. Set the env vars above in `.env.local` (local) and Vercel (production).

## Deploy to Vercel

1. Push this repo to GitHub (Thuy to create the repo).
2. Import it in Vercel, set the env vars above.
3. Deploy. Point `tmptravel.vn` DNS to Vercel **only when Thuy confirms**
   (currently not pointed — confirmed 23/11/2026).
4. Verify: homepage, a tour page, one booking flow, `/sitemap.xml`,
   `/robots.txt`.

## Project structure

```
src/
  app/            [locale]/ (home, tours, tours/[slug], private-car,
                  airport-transfer, booking/[slug], booking/confirmation,
                  contact, about, legal pages, account) · admin/ · api/bookings
  components/     Header, Footer, ProductCard, SearchBar, BookingWidget,
                  CheckoutForm, CurrencyProvider, NewsletterForm, JsonLd
  lib/            data/products.ts (demo catalogue) · bookings.ts (server
                  price validation, booking codes) · format.ts · i18n.ts
                  analytics.ts · payments/adapter.ts · supabase/
supabase/         migrations/0001_init.sql · seed.sql
```

## Still needed from Thuy

- Supabase project + keys (URL, anon key, service-role key)
- Payment merchant accounts: VNPay / MoMo / ZaloPay / Stripe
- Real photos of tours, cars and destinations (current images are Unsplash)
- Real reviews (none are invented — the site shows an honest empty state)
- Confirmation of the “from” reference prices before they are presented as fixed
- Domain pointing: confirm when `tmptravel.vn` should go live on Vercel
- Admin account: who the first admin user is

## Notes

- Hotline everywhere: **+84 844 232 144** (`tel:+84844232144`), WhatsApp
  https://wa.me/84844232144
- Seat convention: “chỗ” = total seats incl. driver; passenger capacity = seats − 1.
- No office address, tax code or business licence is published — those must
  come from official data, never invented.
- The existing BackOffice at tmptravel.cloud is separate and untouched.
