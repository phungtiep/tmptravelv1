-- TMP Travel — demo seed data (Phase 1)
-- Clearly labelled DEMO. Real prices only where marked `fixed`:
--   Mui Ne Jeep Tour 3,400,000 VND/group (fixed)
--   Saigon–Cu Chi–Tay Ninh 3,300,000 VND/group (fixed)
--   HCMC→Vung Tau 1,100,000 VND/leg (fixed)
--   HCMC→Mui Ne / Phan Thiet 1,400,000 VND/leg (fixed)
-- Everything else is `from` (reference price — confirm before booking).
-- NO fake reviews, NO fake customers, NO fake transactions are seeded.

insert into public.categories (slug, name_en, name_vi) values
  ('tour','Tour','Tour'),
  ('activity','Activity','Hoạt động'),
  ('attraction','Attraction','Vé tham quan'),
  ('car','Private Car','Xe riêng'),
  ('transfer','Airport Transfer','Đưa đón sân bay')
on conflict (slug) do nothing;

insert into public.destinations (slug, name_en, name_vi) values
  ('ho-chi-minh-city','Ho Chi Minh City','TP. Hồ Chí Minh'),
  ('cu-chi','Cu Chi','Củ Chi'),
  ('mekong-delta','Mekong Delta','Đồng bằng sông Cửu Long'),
  ('mui-ne','Mui Ne','Mũi Né'),
  ('phan-thiet','Phan Thiet','Phan Thiết'),
  ('da-lat','Da Lat','Đà Lạt'),
  ('nha-trang','Nha Trang','Nha Trang'),
  ('vung-tau','Vung Tau','Vũng Tàu')
on conflict (slug) do nothing;

-- Vehicles: seats_total counts ALL seats incl. driver (pax = seats - 1).
insert into public.vehicles (name_en, name_vi, seats_total, luggage_capacity) values
  ('Sedan 4–5 seats','Sedan 4–5 chỗ',5,2),
  ('SUV 5–7 seats','SUV 5–7 chỗ',7,4),
  ('MPV 7 seats','MPV 7 chỗ',7,5),
  ('Limousine 9 seats','Limousine 9 chỗ',9,8),
  ('Solati 16 seats','Solati 16 chỗ',16,12),
  ('Bus 29 seats','Xe 29 chỗ',29,20),
  ('Bus 45 seats','Xe 45 chỗ',45,30)
on conflict do nothing;

insert into public.vehicle_routes (slug, slug_vi, from_en, from_vi, to_en, to_vi, duration_en, duration_vi) values
  ('ho-chi-minh-to-mui-ne','thue-xe-sai-gon-di-mui-ne','Ho Chi Minh City','TP. Hồ Chí Minh','Mui Ne','Mũi Né','4–4.5 hours','4–4,5 giờ'),
  ('ho-chi-minh-to-phan-thiet','thue-xe-sai-gon-di-phan-thiet','Ho Chi Minh City','TP. Hồ Chí Minh','Phan Thiet','Phan Thiết','4–4.5 hours','4–4,5 giờ'),
  ('ho-chi-minh-to-vung-tau','thue-xe-sai-gon-di-vung-tau','Ho Chi Minh City','TP. Hồ Chí Minh','Vung Tau','Vũng Tàu','2–2.5 hours','2–2,5 giờ'),
  ('ho-chi-minh-to-da-lat','thue-xe-sai-gon-di-da-lat','Ho Chi Minh City','TP. Hồ Chí Minh','Da Lat','Đà Lạt','6–7 hours','6–7 giờ'),
  ('ho-chi-minh-to-nha-trang','thue-xe-sai-gon-di-nha-trang','Ho Chi Minh City','TP. Hồ Chí Minh','Nha Trang','Nha Trang','7–8 hours','7–8 giờ'),
  ('airport-transfer-tan-son-nhat','xe-dua-don-san-bay-tan-son-nhat','Tan Son Nhat Airport','Sân bay Tân Sơn Nhất','Ho Chi Minh City','TP. Hồ Chí Minh','30–60 minutes','30–60 phút')
on conflict (slug) do nothing;

-- Products: the full demo catalogue lives in src/lib/data/products.ts and
-- is the source of truth in Phase 1. These rows mirror the fixed-price
-- products; the rest should be inserted from the same file when the admin
-- import lands (Phase 4). Inserting only the four real-price products here
-- avoids duplicating guessed prices into the database.
insert into public.products (slug, slug_vi, name_en, name_vi, price_vnd, price_kind, price_unit, is_demo, featured, best_seller)
select slug, slug_vi, name_en, name_vi, price_vnd, price_kind, price_unit, true, featured, best_seller
from (values
  ('mui-ne-jeep-tour','tour-mui-ne','Mui Ne Jeep Tour','Tour xe Jeep Mũi Né',3400000,'fixed','group',true,true),
  ('saigon-cu-chi-tay-ninh-tour','tour-sai-gon-cu-chi-tay-ninh','Saigon – Cu Chi – Tay Ninh Day Trip','Tour Sài Gòn – Củ Chi – Tây Ninh 1 ngày',3300000,'fixed','group',true,true)
) as v(slug, slug_vi, name_en, name_vi, price_vnd, price_kind, price_unit, featured, best_seller)
on conflict (slug) do nothing;

insert into public.promotions (title_en, title_vi, discount_pct, valid_until, is_demo) values
  ('10% off your first booking','Giảm 10% cho booking đầu tiên',10,'2026-12-31',true),
  ('5% off Mui Ne Jeep Tour','Giảm 5% tour Jeep Mũi Né',5,'2026-12-31',true),
  ('5% off airport transfers','Giảm 5% đưa đón sân bay',5,'2026-12-31',true),
  ('8% off family bookings (4+ guests)','Giảm 8% booking gia đình (4 khách trở lên)',8,'2026-12-31',true),
  ('10% off Da Lat tours','Giảm 10% tour Đà Lạt',10,'2026-12-31',true)
on conflict do nothing;
