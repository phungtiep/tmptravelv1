/**
 * DEMO CATALOGUE — clearly labelled demo data for presentation.
 *
 * REAL prices (from Thuy's business, use exactly):
 *  - Mui Ne Jeep Tour: 3,400,000 VND / group
 *  - Saigon – Cu Chi – Tay Ninh day trip: 3,300,000 VND / group
 *  - HCMC → Vung Tau one-way: 1,100,000 VND / leg
 *  - HCMC → Mui Ne / Phan Thiet private car: 1,400,000 VND / leg (7-seat)
 * All other prices are "from / tham khảo" reference prices and are labelled
 * as such in the UI — confirm before booking. `priceVnd: null` = quote only.
 *
 * Ratings: NO fake ratings. `rating` is always null in this demo file —
 * the UI shows "Chưa có đánh giá / No reviews yet" until real reviews exist.
 *
 * Seat convention: "chỗ" = TOTAL seats incl. driver; passenger capacity =
 * seats − 1. Vehicle `seats` below is the total; `passengers` is derived.
 */

export type ProductCategory =
  | "tour"
  | "activity"
  | "attraction"
  | "car"
  | "transfer";

export type PriceUnit = "person" | "group" | "leg" | "day" | "hour";

export interface ProductImage {
  src: string;
  altEn: string;
  altVi: string;
}

export interface ItineraryStop {
  titleEn: string;
  titleVi: string;
  textEn: string;
  textVi: string;
}

export interface Product {
  id: string;
  slug: string;
  slugVi: string;
  category: ProductCategory;
  destinationId: string;
  nameEn: string;
  nameVi: string;
  shortEn: string;
  shortVi: string;
  descriptionEn: string;
  descriptionVi: string;
  highlightsEn: string[];
  highlightsVi: string[];
  itinerary: ItineraryStop[];
  includedEn: string[];
  includedVi: string[];
  excludedEn: string[];
  excludedVi: string[];
  /** Null = contact for quote. Otherwise a price in VND. */
  priceVnd: number | null;
  /** "fixed" = real confirmed price; "from" = reference price, confirm first. */
  priceKind: "fixed" | "from" | "quote";
  priceUnit: PriceUnit;
  durationEn: string;
  durationVi: string;
  /** Always null in demo data — never invent ratings. */
  rating: null;
  images: ProductImage[];
  cancellationEn: string;
  cancellationVi: string;
  isDemo: true;
  featured?: boolean;
  bestSeller?: boolean;
}

export interface Destination {
  id: string;
  slug: string;
  nameEn: string;
  nameVi: string;
  image: string;
  blurbEn: string;
  blurbVi: string;
}

export interface VehicleType {
  id: string;
  nameEn: string;
  nameVi: string;
  /** Total seats incl. driver. */
  seats: number;
  luggage: number;
  image: string;
  featuresEn: string[];
  featuresVi: string[];
}

export interface CarRoute {
  id: string;
  slug: string;
  slugVi: string;
  fromEn: string;
  fromVi: string;
  toEn: string;
  toVi: string;
  durationEn: string;
  durationVi: string;
  priceVnd: number | null;
  priceKind: "fixed" | "from" | "quote";
  image: string;
}

export interface Promotion {
  code: string;
  titleEn: string;
  titleVi: string;
  discountPct: number;
  validUntil: string;
  termsEn: string;
  termsVi: string;
  isDemo: true;
}

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const DESTINATIONS: Destination[] = [
  { id: "hcmc", slug: "ho-chi-minh-city", nameEn: "Ho Chi Minh City", nameVi: "TP. Hồ Chí Minh", image: u("photo-1583417319070-4a69db38a482"), blurbEn: "Vietnam's buzzing southern metropolis — street food, history and river life.", blurbVi: "Thành phố sôi động nhất miền Nam — ẩm thực đường phố, lịch sử và sông nước." },
  { id: "cu-chi", slug: "cu-chi", nameEn: "Cu Chi", nameVi: "Củ Chi", image: u("photo-1508009603885-50cf7c579365"), blurbEn: "The famous wartime tunnel network, an hour from the city.", blurbVi: "Hệ thống địa đạo nổi tiếng thời chiến, cách thành phố khoảng một giờ." },
  { id: "mekong", slug: "mekong-delta", nameEn: "Mekong Delta", nameVi: "Đồng bằng sông Cửu Long", image: u("photo-1544551763-46a013bb70d5"), blurbEn: "Floating markets, fruit orchards and slow river life.", blurbVi: "Chợ nổi, vườn trái cây và nhịp sống sông nước chậm rãi." },
  { id: "mui-ne", slug: "mui-ne", nameEn: "Mui Ne", nameVi: "Mũi Né", image: "/images/mui-ne-red-dunes.jpg", blurbEn: "White and red sand dunes, fishing village and beach resorts.", blurbVi: "Đồi cát trắng và đỏ, làng chài và khu nghỉ dưỡng biển." },
  { id: "phan-thiet", slug: "phan-thiet", nameEn: "Phan Thiet", nameVi: "Phan Thiết", image: u("photo-1519046904884-53103b34b206"), blurbEn: "Coastal city with long beaches, seafood and Cham towers.", blurbVi: "Thành phố biển với bãi dài, hải sản và tháp Chăm." },
  { id: "da-lat", slug: "da-lat", nameEn: "Da Lat", nameVi: "Đà Lạt", image: u("photo-1506905925346-21bda4d32df4"), blurbEn: "Cool mountain air, pine forests, waterfalls and flower gardens.", blurbVi: "Không khí núi mát lạnh, rừng thông, thác nước và vườn hoa." },
  { id: "nha-trang", slug: "nha-trang", nameEn: "Nha Trang", nameVi: "Nha Trang", image: u("photo-1552465011-b4e21bf6e79a"), blurbEn: "Turquoise bay, islands, snorkelling and cable-car views.", blurbVi: "Vịnh xanh ngọc, đảo, lặn ngắm san hô và cáp treo." },
  { id: "vung-tau", slug: "vung-tau", nameEn: "Vung Tau", nameVi: "Vũng Tàu", image: u("photo-1507525428034-b723cf961d3e"), blurbEn: "The nearest beach escape from Ho Chi Minh City.", blurbVi: "Bãi biển gần TP. Hồ Chí Minh nhất." },
];

export const VEHICLES: VehicleType[] = [
  { id: "sedan", nameEn: "Sedan 4–5 seats", nameVi: "Sedan 4–5 chỗ", seats: 5, luggage: 2, image: u("photo-1502877338535-766e1452684a"), featuresEn: ["Air conditioning", "English-speaking driver on request", "Free cancellation 24h before"], featuresVi: ["Điều hòa", "Tài xế nói tiếng Anh theo yêu cầu", "Hủy miễn phí trước 24h"] },
  { id: "suv", nameEn: "SUV 5–7 seats", nameVi: "SUV 5–7 chỗ", seats: 7, luggage: 4, image: u("photo-1568605117036-5fe5e7bab0b7"), featuresEn: ["Extra legroom", "Large luggage space", "Family friendly"], featuresVi: ["Chỗ ngồi rộng", "Khoang hành lý lớn", "Phù hợp gia đình"] },
  { id: "mpv7", nameEn: "MPV 7 seats", nameVi: "MPV 7 chỗ", seats: 7, luggage: 5, image: u("photo-1549317661-bd32c8ce0db2"), featuresEn: ["6 passengers + driver", "Sliding doors", "Ideal for airport transfers"], featuresVi: ["6 hành khách + tài xế", "Cửa trượt", "Lý tưởng cho đưa đón sân bay"] },
  { id: "limousine", nameEn: "Limousine 9 seats", nameVi: "Limousine 9 chỗ", seats: 9, luggage: 8, image: u("photo-1555215695-3004980ad54e"), featuresEn: ["VIP reclining seats", "8 passengers + driver", "Premium interior"], featuresVi: ["Ghế VIP ngả lưng", "8 hành khách + tài xế", "Nội thất cao cấp"] },
  { id: "solati16", nameEn: "Solati 16 seats", nameVi: "Solati 16 chỗ", seats: 16, luggage: 12, image: u("photo-1449965408869-eaa3f722e40d"), featuresEn: ["15 passengers + driver", "Group travel", "Luggage trailer on request"], featuresVi: ["15 hành khách + tài xế", "Đi theo đoàn", "Xe kéo hành lý theo yêu cầu"] },
  { id: "bus29", nameEn: "Bus 29 seats", nameVi: "Xe 29 chỗ", seats: 29, luggage: 20, image: u("photo-1469854523086-cc02fe5d8800"), featuresEn: ["28 passengers + driver", "Tour groups", "On-board storage"], featuresVi: ["28 hành khách + tài xế", "Đoàn du lịch", "Khoang chứa đồ"] },
  { id: "bus45", nameEn: "Bus 45 seats", nameVi: "Xe 45 chỗ", seats: 45, luggage: 30, image: u("photo-1469854523086-cc02fe5d8800"), featuresEn: ["44 passengers + driver", "Large groups & events", "Air conditioning"], featuresVi: ["44 hành khách + tài xế", "Đoàn lớn & sự kiện", "Điều hòa"] },
];

export const CAR_ROUTES: CarRoute[] = [
  { id: "hcmc-mui-ne", slug: "ho-chi-minh-to-mui-ne", slugVi: "thue-xe-sai-gon-di-mui-ne", fromEn: "Ho Chi Minh City", fromVi: "TP. Hồ Chí Minh", toEn: "Mui Ne", toVi: "Mũi Né", durationEn: "4–4.5 hours", durationVi: "4–4,5 giờ", priceVnd: 1400000, priceKind: "fixed", image: "/images/mui-ne-jeep-dunes.jpg" },
  { id: "hcmc-phan-thiet", slug: "ho-chi-minh-to-phan-thiet", slugVi: "thue-xe-sai-gon-di-phan-thiet", fromEn: "Ho Chi Minh City", fromVi: "TP. Hồ Chí Minh", toEn: "Phan Thiet", toVi: "Phan Thiết", durationEn: "4–4.5 hours", durationVi: "4–4,5 giờ", priceVnd: 1400000, priceKind: "fixed", image: u("photo-1519046904884-53103b34b206") },
  { id: "hcmc-vung-tau", slug: "ho-chi-minh-to-vung-tau", slugVi: "thue-xe-sai-gon-di-vung-tau", fromEn: "Ho Chi Minh City", fromVi: "TP. Hồ Chí Minh", toEn: "Vung Tau", toVi: "Vũng Tàu", durationEn: "2–2.5 hours", durationVi: "2–2,5 giờ", priceVnd: 1100000, priceKind: "fixed", image: u("photo-1507525428034-b723cf961d3e") },
  { id: "hcmc-da-lat", slug: "ho-chi-minh-to-da-lat", slugVi: "thue-xe-sai-gon-di-da-lat", fromEn: "Ho Chi Minh City", fromVi: "TP. Hồ Chí Minh", toEn: "Da Lat", toVi: "Đà Lạt", durationEn: "6–7 hours", durationVi: "6–7 giờ", priceVnd: 2200000, priceKind: "from", image: u("photo-1506905925346-21bda4d32df4") },
  { id: "hcmc-nha-trang", slug: "ho-chi-minh-to-nha-trang", slugVi: "thue-xe-sai-gon-di-nha-trang", fromEn: "Ho Chi Minh City", fromVi: "TP. Hồ Chí Minh", toEn: "Nha Trang", toVi: "Nha Trang", durationEn: "7–8 hours", durationVi: "7–8 giờ", priceVnd: 3500000, priceKind: "from", image: u("photo-1552465011-b4e21bf6e79a") },
  { id: "tsn-airport", slug: "airport-transfer-tan-son-nhat", slugVi: "xe-dua-don-san-bay-tan-son-nhat", fromEn: "Tan Son Nhat Airport", fromVi: "Sân bay Tân Sơn Nhất", toEn: "Ho Chi Minh City", toVi: "TP. Hồ Chí Minh", durationEn: "30–60 minutes", durationVi: "30–60 phút", priceVnd: 450000, priceKind: "from", image: u("photo-1436491865332-7a61a109cc05") },
];

const CANCEL_EN =
  "Free cancellation up to 24 hours before the start time. Within 24 hours, the booking is non-refundable.";
const CANCEL_VI =
  "Hủy miễn phí đến 24 giờ trước giờ khởi hành. Trong vòng 24 giờ, booking không được hoàn tiền.";

function img(id: string, altEn: string, altVi: string): ProductImage {
  return { src: u(id), altEn, altVi };
}

/** Real photo shipped with the project (Thuy's own Mui Ne photos). */
function localImg(src: string, altEn: string, altVi: string): ProductImage {
  return { src, altEn, altVi };
}

export const PRODUCTS: Product[] = [
  {
    id: "mui-ne-jeep-tour", slug: "mui-ne-jeep-tour", slugVi: "tour-mui-ne",
    category: "tour", destinationId: "mui-ne",
    nameEn: "Mui Ne Jeep Tour", nameVi: "Tour xe Jeep Mũi Né",
    shortEn: "Sunrise over the white dunes, red dunes, fishing village and Fairy Stream by vintage Jeep.",
    shortVi: "Ngắm bình minh trên đồi cát trắng, đồi cát đỏ, làng chài và Suối Tiên bằng xe Jeep cổ điển.",
    descriptionEn: "A half-day Jeep adventure across Mui Ne's famous sand dunes. Watch the sunrise over the White Dunes, slide down the Red Dunes, visit the fishing village and wade through the Fairy Stream — all with a local driver who knows every photo spot.",
    descriptionVi: "Hành trình Jeep nửa ngày khám phá đồi cát Mũi Né. Ngắm bình minh trên Đồi Cát Trắng, trượt cát tại Đồi Cát Đỏ, thăm làng chài và lội Suối Tiên — cùng tài xế địa phương biết mọi góc chụp đẹp.",
    highlightsEn: ["Sunrise at the White Sand Dunes", "Red Sand Dunes sliding", "Mui Ne fishing village", "Fairy Stream walk", "Vintage open-top Jeep"],
    highlightsVi: ["Bình minh tại Đồi Cát Trắng", "Trượt cát Đồi Cát Đỏ", "Làng chài Mũi Né", "Đi bộ Suối Tiên", "Xe Jeep mui trần cổ điển"],
    itinerary: [
      { titleEn: "04:30 — Pickup", titleVi: "04:30 — Đón khách", textEn: "Pickup at your Mui Ne / Phan Thiet hotel.", textVi: "Đón khách tại khách sạn Mũi Né / Phan Thiết." },
      { titleEn: "05:00 — White Sand Dunes", titleVi: "05:00 — Đồi Cát Trắng", textEn: "Sunrise, photos and optional ATV ride (extra).", textVi: "Ngắm bình minh, chụp ảnh và lái xe ATV (phí riêng)." },
      { titleEn: "07:00 — Red Sand Dunes", titleVi: "07:00 — Đồi Cát Đỏ", textEn: "Sand sliding and panoramic views.", textVi: "Trượt cát và ngắm toàn cảnh." },
      { titleEn: "08:00 — Fishing village & Fairy Stream", titleVi: "08:00 — Làng chài & Suối Tiên", textEn: "Colourful boats, then a gentle walk through the stream.", textVi: "Thuyền thúng đầy màu sắc, sau đó đi bộ nhẹ nhàng qua suối." },
      { titleEn: "09:30 — Return", titleVi: "09:30 — Về lại khách sạn", textEn: "Drop-off at your hotel.", textVi: "Trả khách tại khách sạn." },
    ],
    includedEn: ["Private Jeep with driver", "Hotel pickup and drop-off in Mui Ne / Phan Thiet", "Entrance fees to the dunes"],
    includedVi: ["Xe Jeep riêng có tài xế", "Đón và trả tại khách sạn Mũi Né / Phan Thiết", "Vé vào đồi cát"],
    excludedEn: ["ATV rental", "Meals and drinks", "Tips"],
    excludedVi: ["Thuê xe ATV", "Ăn uống", "Tiền tip"],
    priceVnd: 3400000, priceKind: "fixed", priceUnit: "group",
    durationEn: "Half day (approx. 5 hours)", durationVi: "Nửa ngày (khoảng 5 giờ)",
    rating: null,
    images: [
      localImg("/images/mui-ne-red-dunes.jpg", "Red sand dunes at sunrise, Mui Ne", "Đồi cát đỏ lúc bình minh, Mũi Né"),
      localImg("/images/mui-ne-jeep-dunes.jpg", "Jeep on the sand dunes, Mui Ne", "Xe Jeep trên đồi cát, Mũi Né"),
      localImg("/images/mui-ne-fairy-stream.jpg", "Fairy Stream, Mui Ne", "Suối Tiên, Mũi Né"),
      localImg("/images/mui-ne-fishing-village.jpg", "Mui Ne fishing village", "Làng chài Mũi Né"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true, bestSeller: true,
  },
  {
    id: "cu-chi-tunnels-tour", slug: "cu-chi-tunnels-tour", slugVi: "tour-dia-dao-cu-chi",
    category: "tour", destinationId: "cu-chi",
    nameEn: "Cu Chi Tunnels Tour", nameVi: "Tour Địa đạo Củ Chi",
    shortEn: "Crawl through history in the legendary tunnel network, with a private car from Saigon.",
    shortVi: "Chui qua lịch sử trong hệ thống địa đạo huyền thoại, xe riêng từ Sài Gòn.",
    descriptionEn: "Explore the Cu Chi tunnels — 200 km of underground passages used during the war. Walk the jungle trails, try the tunnel crawl, and see hidden trapdoors and workshops with a local guide.",
    descriptionVi: "Khám phá địa đạo Củ Chi — 200 km đường hầm dưới lòng đất. Đi bộ đường rừng, thử chui hầm và xem bẫy, xưởng ngụy trang cùng hướng dẫn viên địa phương.",
    highlightsEn: ["Ben Dinh or Ben Duoc tunnels", "Tunnel crawl experience", "Jungle trails and trapdoors", "Private car from Ho Chi Minh City"],
    highlightsVi: ["Địa đạo Bến Dinh hoặc Bến Dược", "Trải nghiệm chui hầm", "Đường rừng và hầm bẫy", "Xe riêng từ TP. Hồ Chí Minh"],
    itinerary: [
      { titleEn: "08:00 — Pickup in Saigon", titleVi: "08:00 — Đón tại Sài Gòn", textEn: "Private car pickup at your hotel.", textVi: "Xe riêng đón tại khách sạn." },
      { titleEn: "09:30 — Cu Chi tunnels", titleVi: "09:30 — Địa đạo Củ Chi", textEn: "Guided tour, documentary film and tunnel crawl.", textVi: "Tham quan có hướng dẫn, xem phim tư liệu và chui hầm." },
      { titleEn: "12:00 — Return", titleVi: "12:00 — Về lại Sài Gòn", textEn: "Drop-off at your hotel.", textVi: "Trả khách tại khách sạn." },
    ],
    includedEn: ["Private car with driver", "Entrance ticket", "Local guide"],
    includedVi: ["Xe riêng có tài xế", "Vé vào cổng", "Hướng dẫn viên địa phương"],
    excludedEn: ["Meals", "Shooting range (extra)", "Tips"],
    excludedVi: ["Ăn uống", "Bắn súng (phí riêng)", "Tiền tip"],
    priceVnd: 990000, priceKind: "from", priceUnit: "person",
    durationEn: "Half day (approx. 5 hours)", durationVi: "Nửa ngày (khoảng 5 giờ)",
    rating: null,
    images: [
      img("photo-1508009603885-50cf7c579365", "Vietnam countryside", "Vùng quê Việt Nam"),
      img("photo-1528127269322-539801943592", "Vietnam landscape", "Phong cảnh Việt Nam"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true, bestSeller: true,
  },
  {
    id: "saigon-cu-chi-tay-ninh", slug: "saigon-cu-chi-tay-ninh-tour", slugVi: "tour-sai-gon-cu-chi-tay-ninh",
    category: "tour", destinationId: "cu-chi",
    nameEn: "Saigon – Cu Chi – Tay Ninh Day Trip", nameVi: "Tour Sài Gòn – Củ Chi – Tây Ninh 1 ngày",
    shortEn: "Cu Chi tunnels in the morning, Ba Den Mountain and Cao Dai Temple in the afternoon — one private car, one day.",
    shortVi: "Sáng địa đạo Củ Chi, chiều núi Bà Đen và Tòa Thánh Cao Đài — một xe riêng, một ngày.",
    descriptionEn: "A full day from Saigon: the Cu Chi tunnels, the cable car up Ba Den Mountain for panoramic views, and the colourful Cao Dai Holy See in Tay Ninh — all by private car with a driver who waits for you at every stop.",
    descriptionVi: "Một ngày trọn vẹn từ Sài Gòn: địa đạo Củ Chi, cáp treo lên núi Bà Đen ngắm toàn cảnh và Tòa Thánh Cao Đài đầy màu sắc ở Tây Ninh — xe riêng có tài xế chờ ở mọi điểm dừng.",
    highlightsEn: ["Cu Chi tunnels", "Ba Den Mountain cable car", "Cao Dai Holy See", "Private car all day"],
    highlightsVi: ["Địa đạo Củ Chi", "Cáp treo núi Bà Đen", "Tòa Thánh Cao Đài", "Xe riêng cả ngày"],
    itinerary: [
      { titleEn: "07:30 — Pickup", titleVi: "07:30 — Đón khách", textEn: "Pickup at your Saigon hotel.", textVi: "Đón tại khách sạn Sài Gòn." },
      { titleEn: "09:00 — Cu Chi tunnels", titleVi: "09:00 — Địa đạo Củ Chi", textEn: "Guided tunnel visit.", textVi: "Tham quan địa đạo có hướng dẫn." },
      { titleEn: "12:30 — Ba Den Mountain", titleVi: "12:30 — Núi Bà Đen", textEn: "Cable car and summit views.", textVi: "Cáp treo và ngắm cảnh trên đỉnh." },
      { titleEn: "15:30 — Cao Dai Temple", titleVi: "15:30 — Tòa Thánh Cao Đài", textEn: "Visit the Holy See in Tay Ninh.", textVi: "Thăm Tòa Thánh Cao Đài Tây Ninh." },
      { titleEn: "18:30 — Return to Saigon", titleVi: "18:30 — Về lại Sài Gòn", textEn: "Drop-off at your hotel.", textVi: "Trả khách tại khách sạn." },
    ],
    includedEn: ["Private car with driver for the full day", "Fuel, tolls and parking"],
    includedVi: ["Xe riêng có tài xế cả ngày", "Xăng, phí cầu đường và bãi đỗ"],
    excludedEn: ["Entrance tickets and cable car", "Meals", "Guide (on request)"],
    excludedVi: ["Vé tham quan và cáp treo", "Ăn uống", "Hướng dẫn viên (theo yêu cầu)"],
    priceVnd: 3300000, priceKind: "fixed", priceUnit: "group",
    durationEn: "Full day (approx. 11 hours)", durationVi: "Cả ngày (khoảng 11 giờ)",
    rating: null,
    images: [
      img("photo-1506905925346-21bda4d32df4", "Ba Den Mountain, Tay Ninh", "Núi Bà Đen, Tây Ninh"),
      img("photo-1508009603885-50cf7c579365", "Vietnam countryside", "Vùng quê Việt Nam"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true, bestSeller: true,
  },
  {
    id: "mekong-delta-tour", slug: "mekong-delta-tour", slugVi: "tour-mien-tay-mekong",
    category: "tour", destinationId: "mekong",
    nameEn: "Mekong Delta Tour", nameVi: "Tour Miền Tây – Đồng bằng sông Cửu Long",
    shortEn: "Floating markets, sampan rides, coconut candy workshops and tropical fruit gardens.",
    shortVi: "Chợ nổi, xuồng ba lá, lò kẹo dừa và vườn trái cây nhiệt đới.",
    descriptionEn: "Cruise the Mekong's canals by sampan, visit a floating market, taste tropical fruit in a local orchard and watch coconut candy being made by hand.",
    descriptionVi: "Đi xuồng ba lá qua kênh rạch Mekong, thăm chợ nổi, thưởng thức trái cây nhiệt đới trong vườn nhà dân và xem làm kẹo dừa thủ công.",
    highlightsEn: ["Floating market", "Sampan canal cruise", "Coconut candy workshop", "Tropical fruit tasting"],
    highlightsVi: ["Chợ nổi", "Xuồng ba lá qua kênh", "Lò kẹo dừa", "Thưởng thức trái cây"],
    itinerary: [
      { titleEn: "08:00 — Pickup", titleVi: "08:00 — Đón khách", textEn: "Pickup in Saigon, drive to My Tho.", textVi: "Đón tại Sài Gòn, đi Mỹ Tho." },
      { titleEn: "10:00 — River cruise", titleVi: "10:00 — Du thuyền sông", textEn: "Boat to the islands, sampan through canals.", textVi: "Thuyền ra cồn, xuồng ba lá qua kênh rạch." },
      { titleEn: "12:00 — Local lunch", titleVi: "12:00 — Ăn trưa địa phương", textEn: "Mekong specialties at a riverside restaurant.", textVi: "Đặc sản miền Tây tại nhà hàng ven sông." },
      { titleEn: "15:00 — Return", titleVi: "15:00 — Về lại Sài Gòn", textEn: "Drive back to Saigon.", textVi: "Về lại Sài Gòn." },
    ],
    includedEn: ["Private car with driver", "Boat and sampan", "Local lunch", "English-speaking guide"],
    includedVi: ["Xe riêng có tài xế", "Thuyền và xuồng ba lá", "Ăn trưa địa phương", "Hướng dẫn viên tiếng Anh"],
    excludedEn: ["Drinks", "Tips"],
    excludedVi: ["Đồ uống", "Tiền tip"],
    priceVnd: 1150000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 8 hours)", durationVi: "Cả ngày (khoảng 8 giờ)",
    rating: null,
    images: [
      img("photo-1544551763-46a013bb70d5", "Mekong Delta river life", "Sông nước miền Tây"),
      img("photo-1559592413-7cec4d0cae2b", "Vietnam lanterns", "Đèn lồng Việt Nam"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true,
  },
  {
    id: "hcmc-city-tour", slug: "ho-chi-minh-city-tour", slugVi: "tour-thanh-pho-ho-chi-minh",
    category: "tour", destinationId: "hcmc",
    nameEn: "Ho Chi Minh City Tour", nameVi: "Tour Thành phố Hồ Chí Minh",
    shortEn: "War Remnants Museum, Notre-Dame, Ben Thanh Market and the city's best street food, by private car.",
    shortVi: "Bảo tàng Chứng tích Chiến tranh, Nhà thờ Đức Bà, chợ Bến Thành và ẩm thực đường phố, bằng xe riêng.",
    descriptionEn: "See Saigon's highlights in one day with a private car and local guide: colonial landmarks, the War Remnants Museum, Ben Thanh Market and a street-food tasting walk.",
    descriptionVi: "Khám phá Sài Gòn trong một ngày bằng xe riêng và hướng dẫn viên địa phương: công trình thuộc địa, Bảo tàng Chứng tích Chiến tranh, chợ Bến Thành và dạo ẩm thực đường phố.",
    highlightsEn: ["Notre-Dame Cathedral & Post Office", "War Remnants Museum", "Ben Thanh Market", "Street-food tasting"],
    highlightsVi: ["Nhà thờ Đức Bà & Bưu điện", "Bảo tàng Chứng tích Chiến tranh", "Chợ Bến Thành", "Thưởng thức ẩm thực đường phố"],
    itinerary: [
      { titleEn: "09:00 — Pickup & landmarks", titleVi: "09:00 — Đón khách & tham quan", textEn: "Notre-Dame, Post Office, Opera House.", textVi: "Nhà thờ Đức Bà, Bưu điện, Nhà hát Lớn." },
      { titleEn: "11:00 — War Remnants Museum", titleVi: "11:00 — Bảo tàng Chứng tích Chiến tranh", textEn: "Guided visit.", textVi: "Tham quan có hướng dẫn." },
      { titleEn: "13:00 — Ben Thanh & food", titleVi: "13:00 — Bến Thành & ẩm thực", textEn: "Market walk and street-food tasting.", textVi: "Dạo chợ và thưởng thức món đường phố." },
    ],
    includedEn: ["Private car with driver", "Local guide", "Entrance tickets"],
    includedVi: ["Xe riêng có tài xế", "Hướng dẫn viên địa phương", "Vé tham quan"],
    excludedEn: ["Meals", "Tips"],
    excludedVi: ["Ăn uống", "Tiền tip"],
    priceVnd: 850000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 8 hours)", durationVi: "Cả ngày (khoảng 8 giờ)",
    rating: null,
    images: [
      img("photo-1583417319070-4a69db38a482", "Ho Chi Minh City", "TP. Hồ Chí Minh"),
      img("photo-1528127269322-539801943592", "Vietnam", "Việt Nam"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true, bestSeller: true,
  },
  {
    id: "da-lat-city-tour", slug: "da-lat-city-tour", slugVi: "tour-thanh-pho-da-lat",
    category: "tour", destinationId: "da-lat",
    nameEn: "Da Lat City Tour", nameVi: "Tour Thành phố Đà Lạt",
    shortEn: "Waterfalls, flower gardens, the Crazy House and the old railway station in the cool highlands.",
    shortVi: "Thác nước, vườn hoa, nhà Crazy House và ga xe lửa cổ giữa cao nguyên mát lạnh.",
    descriptionEn: "A relaxed day in Da Lat: Datanla waterfall, the flower gardens, the quirky Crazy House, the French-era railway station and a coffee stop with mountain views.",
    descriptionVi: "Một ngày thư thả ở Đà Lạt: thác Datanla, vườn hoa, nhà Crazy House độc đáo, ga xe lửa thời Pháp và dừng chân uống cà phê ngắm núi.",
    highlightsEn: ["Datanla waterfall", "Crazy House", "Da Lat flower gardens", "Old railway station"],
    highlightsVi: ["Thác Datanla", "Nhà Crazy House", "Vườn hoa Đà Lạt", "Ga xe lửa cổ"],
    itinerary: [
      { titleEn: "08:30 — Pickup", titleVi: "08:30 — Đón khách", textEn: "Pickup at your Da Lat hotel.", textVi: "Đón tại khách sạn Đà Lạt." },
      { titleEn: "09:00 — Waterfall & gardens", titleVi: "09:00 — Thác & vườn hoa", textEn: "Datanla waterfall and flower gardens.", textVi: "Thác Datanla và vườn hoa." },
      { titleEn: "13:00 — Crazy House & station", titleVi: "13:00 — Crazy House & ga cổ", textEn: "Afternoon landmarks and coffee.", textVi: "Tham quan buổi chiều và cà phê." },
    ],
    includedEn: ["Private car with driver", "Entrance tickets"],
    includedVi: ["Xe riêng có tài xế", "Vé tham quan"],
    excludedEn: ["Meals", "Tips"],
    excludedVi: ["Ăn uống", "Tiền tip"],
    priceVnd: 1450000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 8 hours)", durationVi: "Cả ngày (khoảng 8 giờ)",
    rating: null,
    images: [img("photo-1506905925346-21bda4d32df4", "Da Lat mountains", "Núi Đà Lạt")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "phan-thiet-tour", slug: "phan-thiet-tour", slugVi: "tour-phan-thiet",
    category: "tour", destinationId: "phan-thiet",
    nameEn: "Phan Thiet Tour", nameVi: "Tour Phan Thiết",
    shortEn: "Cham towers, fishing harbour, red dunes and a seafood lunch by the sea.",
    shortVi: "Tháp Chăm, cảng cá, đồi cát đỏ và bữa trưa hải sản bên biển.",
    descriptionEn: "Discover Phan Thiet beyond the beach: ancient Cham towers, the busy fishing harbour, the red sand dunes and a fresh seafood lunch.",
    descriptionVi: "Khám phá Phan Thiết ngoài bãi biển: tháp Chăm cổ, cảng cá nhộn nhịp, đồi cát đỏ và bữa trưa hải sản tươi.",
    highlightsEn: ["Poshanu Cham Towers", "Phan Thiet fishing harbour", "Red sand dunes", "Seafood lunch"],
    highlightsVi: ["Tháp Chăm Poshanu", "Cảng cá Phan Thiết", "Đồi cát đỏ", "Ăn trưa hải sản"],
    itinerary: [
      { titleEn: "08:30 — Pickup", titleVi: "08:30 — Đón khách", textEn: "Pickup at your hotel.", textVi: "Đón tại khách sạn." },
      { titleEn: "09:00 — Cham towers & harbour", titleVi: "09:00 — Tháp Chăm & cảng cá", textEn: "Morning sightseeing.", textVi: "Tham quan buổi sáng." },
      { titleEn: "12:00 — Seafood lunch & dunes", titleVi: "12:00 — Hải sản & đồi cát", textEn: "Lunch, then the red dunes at golden hour.", textVi: "Ăn trưa, sau đó đồi cát đỏ lúc hoàng hôn." },
    ],
    includedEn: ["Private car with driver", "Entrance tickets", "Seafood lunch"],
    includedVi: ["Xe riêng có tài xế", "Vé tham quan", "Ăn trưa hải sản"],
    excludedEn: ["Drinks", "Tips"],
    excludedVi: ["Đồ uống", "Tiền tip"],
    priceVnd: 1300000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 8 hours)", durationVi: "Cả ngày (khoảng 8 giờ)",
    rating: null,
    images: [img("photo-1519046904884-53103b34b206", "Phan Thiet beach", "Bãi biển Phan Thiết")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "nha-trang-tour", slug: "nha-trang-tour", slugVi: "tour-nha-trang",
    category: "tour", destinationId: "nha-trang",
    nameEn: "Nha Trang Tour", nameVi: "Tour Nha Trang",
    shortEn: "Island hopping, snorkelling, Po Nagar towers and a mud bath in Vietnam's bay city.",
    shortVi: "Đi đảo, lặn ngắm san hô, tháp Bà Ponagar và tắm bùn tại thành phố biển.",
    descriptionEn: "A day on Nha Trang bay: island hopping by boat, snorkelling over coral, the ancient Po Nagar Cham Towers and a relaxing mud bath.",
    descriptionVi: "Một ngày trên vịnh Nha Trang: đi đảo bằng thuyền, lặn ngắm san hô, tháp Chăm Ponagar cổ và tắm bùn thư giãn.",
    highlightsEn: ["Island hopping", "Snorkelling", "Po Nagar Cham Towers", "Mud bath"],
    highlightsVi: ["Đi đảo", "Lặn ngắm san hô", "Tháp Bà Ponagar", "Tắm bùn"],
    itinerary: [
      { titleEn: "08:30 — Boat departure", titleVi: "08:30 — Lên thuyền", textEn: "Island hopping and snorkelling.", textVi: "Đi đảo và lặn ngắm san hô." },
      { titleEn: "13:00 — Po Nagar & mud bath", titleVi: "13:00 — Tháp Bà & tắm bùn", textEn: "Afternoon landmarks and relaxation.", textVi: "Tham quan buổi chiều và thư giãn." },
    ],
    includedEn: ["Boat trip", "Snorkelling gear", "Entrance tickets"],
    includedVi: ["Thuyền đi đảo", "Dụng cụ lặn", "Vé tham quan"],
    excludedEn: ["Meals", "Mud bath fee (extra)", "Tips"],
    excludedVi: ["Ăn uống", "Phí tắm bùn (riêng)", "Tiền tip"],
    priceVnd: 1600000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 8 hours)", durationVi: "Cả ngày (khoảng 8 giờ)",
    rating: null,
    images: [img("photo-1552465011-b4e21bf6e79a", "Nha Trang bay", "Vịnh Nha Trang")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "vietnam-private-tour", slug: "vietnam-private-tour", slugVi: "tour-viet-nam-rieng",
    category: "tour", destinationId: "hcmc",
    nameEn: "Vietnam Private Tour (Multi-day)", nameVi: "Tour Việt Nam riêng (nhiều ngày)",
    shortEn: "A tailor-made multi-day journey — Saigon, Mekong, Mui Ne, Da Lat and beyond, with your own car and driver.",
    shortVi: "Hành trình nhiều ngày thiết kế riêng — Sài Gòn, Miền Tây, Mũi Né, Đà Lạt và hơn nữa, xe riêng có tài xế.",
    descriptionEn: "Tell us your dates and wishes and we build a private multi-day itinerary: hotels, car and driver, guides and tickets — one booking, one team looking after you from arrival to departure.",
    descriptionVi: "Cho chúng tôi biết ngày đi và mong muốn, chúng tôi sẽ thiết kế lịch trình riêng nhiều ngày: khách sạn, xe và tài xế, hướng dẫn viên và vé tham quan — một booking, một đội ngũ chăm sóc từ lúc đến đến lúc về.",
    highlightsEn: ["Tailor-made itinerary", "Private car and driver throughout", "Hotels and tickets arranged", "English-speaking support on WhatsApp"],
    highlightsVi: ["Lịch trình thiết kế riêng", "Xe riêng và tài xế suốt hành trình", "Đặt khách sạn và vé", "Hỗ trợ tiếng Anh qua WhatsApp"],
    itinerary: [
      { titleEn: "Day 1 — Arrival in Saigon", titleVi: "Ngày 1 — Đến Sài Gòn", textEn: "Airport pickup and city highlights.", textVi: "Đón sân bay và tham quan thành phố." },
      { titleEn: "Day 2+ — Your route", titleVi: "Ngày 2+ — Hành trình của bạn", textEn: "Mekong, Mui Ne, Da Lat or Nha Trang — your choice.", textVi: "Miền Tây, Mũi Né, Đà Lạt hoặc Nha Trang — tùy bạn chọn." },
    ],
    includedEn: ["Private car with driver", "Airport transfers", "Itinerary planning"],
    includedVi: ["Xe riêng có tài xế", "Đưa đón sân bay", "Thiết kế lịch trình"],
    excludedEn: ["Hotels (quoted separately)", "Entrance tickets", "Meals"],
    excludedVi: ["Khách sạn (báo giá riêng)", "Vé tham quan", "Ăn uống"],
    priceVnd: null, priceKind: "quote", priceUnit: "group",
    durationEn: "Multi-day, tailor-made", durationVi: "Nhiều ngày, thiết kế riêng",
    rating: null,
    images: [
      img("photo-1528127269322-539801943592", "Ha Long Bay, Vietnam", "Vịnh Hạ Long, Việt Nam"),
      img("photo-1488646953014-85cb44e25828", "Travelling in Vietnam", "Du lịch Việt Nam"),
    ],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true, featured: true,
  },
  {
    id: "saigon-street-food-tour", slug: "saigon-street-food-tour", slugVi: "tour-am-thuc-duong-pho-sai-gon",
    category: "activity", destinationId: "hcmc",
    nameEn: "Saigon Street Food Tour", nameVi: "Tour Ẩm thực đường phố Sài Gòn",
    shortEn: "Eat your way through Saigon by night — banh mi, pho, seafood and Vietnamese coffee with a local foodie.",
    shortVi: "Ăn xuyên Sài Gòn về đêm — bánh mì, phở, hải sản và cà phê Việt cùng người dân địa phương.",
    descriptionEn: "An evening food walk through Saigon's backstreets: family-run stalls, a seafood alley, banh mi and egg coffee — with stories behind every dish.",
    descriptionVi: "Buổi tối dạo ẩm thực qua hẻm nhỏ Sài Gòn: quán gia đình, hẻm hải sản, bánh mì và cà phê trứng — cùng câu chuyện sau mỗi món ăn.",
    highlightsEn: ["6–8 tastings included", "Local foodie guide", "Hidden backstreet stalls", "Egg coffee finale"],
    highlightsVi: ["6–8 món nếm kèm theo", "Hướng dẫn viên ẩm thực địa phương", "Quán hẻm ẩn mình", "Kết thúc bằng cà phê trứng"],
    itinerary: [
      { titleEn: "18:00 — Meet & eat", titleVi: "18:00 — Gặp nhau & ăn", textEn: "Meet your guide and start tasting.", textVi: "Gặp hướng dẫn viên và bắt đầu thưởng thức." },
      { titleEn: "21:00 — Finish", titleVi: "21:00 — Kết thúc", textEn: "Egg coffee and drop-off.", textVi: "Cà phê trứng và đưa về." },
    ],
    includedEn: ["All food tastings", "Local guide", "Bottled water"],
    includedVi: ["Tất cả món nếm", "Hướng dẫn viên địa phương", "Nước suối"],
    excludedEn: ["Hotel transfer (on request)", "Tips"],
    excludedVi: ["Đưa đón khách sạn (theo yêu cầu)", "Tiền tip"],
    priceVnd: 650000, priceKind: "from", priceUnit: "person",
    durationEn: "Evening (approx. 3 hours)", durationVi: "Buổi tối (khoảng 3 giờ)",
    rating: null,
    images: [img("photo-1559592413-7cec4d0cae2b", "Vietnamese lanterns and food street", "Đèn lồng và phố ẩm thực Việt Nam")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "mui-ne-sunrise-dunes", slug: "mui-ne-sunrise-sand-dunes", slugVi: "tour-doi-cat-mui-ne-binh-minh",
    category: "activity", destinationId: "mui-ne",
    nameEn: "Mui Ne Sunrise Sand Dunes (ATV)", nameVi: "Đồi cát Mũi Né bình minh (ATV)",
    shortEn: "Ride an ATV across the white dunes at sunrise — the most photographed morning in Mui Ne.",
    shortVi: "Lái ATV qua đồi cát trắng lúc bình minh — buổi sáng được chụp ảnh nhiều nhất Mũi Né.",
    descriptionEn: "An early-morning ATV ride over the White Sand Dunes as the sun rises, followed by the Red Dunes and a fishing-village photo stop.",
    descriptionVi: "Lái ATV buổi sáng sớm qua Đồi Cát Trắng khi mặt trời mọc, sau đó thăm Đồi Cát Đỏ và làng chài.",
    highlightsEn: ["Sunrise ATV ride", "White and Red Dunes", "Fishing village photo stop"],
    highlightsVi: ["Lái ATV lúc bình minh", "Đồi Cát Trắng và Đỏ", "Dừng chụp ảnh làng chài"],
    itinerary: [
      { titleEn: "04:30 — Pickup", titleVi: "04:30 — Đón khách", textEn: "Hotel pickup.", textVi: "Đón tại khách sạn." },
      { titleEn: "05:00 — ATV at sunrise", titleVi: "05:00 — ATV bình minh", textEn: "ATV ride on the White Dunes.", textVi: "Lái ATV trên Đồi Cát Trắng." },
    ],
    includedEn: ["ATV rental", "Jeep transfer", "Hotel pickup"],
    includedVi: ["Thuê xe ATV", "Xe Jeep đưa đón", "Đón tại khách sạn"],
    excludedEn: ["Meals", "Tips"],
    excludedVi: ["Ăn uống", "Tiền tip"],
    priceVnd: 1800000, priceKind: "from", priceUnit: "group",
    durationEn: "Half day (approx. 4 hours)", durationVi: "Nửa ngày (khoảng 4 giờ)",
    rating: null,
    images: [localImg("/images/mui-ne-jeep-dunes.jpg", "ATV and Jeep on the Mui Ne sand dunes", "Xe ATV và Jeep trên đồi cát Mũi Né")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "nha-trang-island-tour", slug: "nha-trang-island-hopping", slugVi: "tour-dao-nha-trang",
    category: "activity", destinationId: "nha-trang",
    nameEn: "Nha Trang Island Hopping", nameVi: "Tour Đảo Nha Trang",
    shortEn: "Snorkel coral reefs, swim at a sandbar and lunch on a floating restaurant.",
    shortVi: "Lặn ngắm rạn san hô, bơi tại bãi cát và ăn trưa trên nhà hàng nổi.",
    descriptionEn: "A boat day in Nha Trang bay: snorkelling, a white-sand sandbar and a seafood lunch on a floating restaurant.",
    descriptionVi: "Một ngày thuyền trên vịnh Nha Trang: lặn ngắm san hô, bãi cát trắng và ăn trưa hải sản trên nhà hàng nổi.",
    highlightsEn: ["Snorkelling over coral", "Sandbar swimming", "Floating restaurant lunch"],
    highlightsVi: ["Lặn ngắm san hô", "Bơi tại bãi cát", "Ăn trưa nhà hàng nổi"],
    itinerary: [
      { titleEn: "08:30 — Depart", titleVi: "08:30 — Khởi hành", textEn: "Boat from Nha Trang harbour.", textVi: "Thuyền rời cảng Nha Trang." },
      { titleEn: "15:30 — Return", titleVi: "15:30 — Về bờ", textEn: "Back to the harbour.", textVi: "Về lại cảng." },
    ],
    includedEn: ["Boat trip", "Snorkelling gear", "Seafood lunch"],
    includedVi: ["Thuyền đi đảo", "Dụng cụ lặn", "Ăn trưa hải sản"],
    excludedEn: ["Drinks", "Tips"],
    excludedVi: ["Đồ uống", "Tiền tip"],
    priceVnd: 1100000, priceKind: "from", priceUnit: "person",
    durationEn: "Full day (approx. 7 hours)", durationVi: "Cả ngày (khoảng 7 giờ)",
    rating: null,
    images: [img("photo-1544551763-46a013bb70d5", "Snorkelling in Vietnam", "Lặn biển Việt Nam")],
    cancellationEn: CANCEL_EN, cancellationVi: CANCEL_VI,
    isDemo: true,
  },
  {
    id: "vinwonders-nha-trang", slug: "vinwonders-nha-trang-ticket", slugVi: "ve-vinwonders-nha-trang",
    category: "attraction", destinationId: "nha-trang",
    nameEn: "VinWonders Nha Trang Ticket", nameVi: "Vé VinWonders Nha Trang",
    shortEn: "Cable car over the bay, water park, aquarium and rides — one ticket, a full day of fun.",
    shortVi: "Cáp treo qua vịnh, công viên nước, thủy cung và trò chơi — một vé, cả ngày vui chơi.",
    descriptionEn: "Ride the famous sea-crossing cable car to Hon Tre Island for VinWonders: water park, aquarium, rides and shows.",
    descriptionVi: "Đi cáp treo vượt biển ra đảo Hòn Tre để đến VinWonders: công viên nước, thủy cung, trò chơi và biểu diễn.",
    highlightsEn: ["Sea-crossing cable car", "Water park & aquarium", "Rides and shows"],
    highlightsVi: ["Cáp treo vượt biển", "Công viên nước & thủy cung", "Trò chơi và biểu diễn"],
    itinerary: [
      { titleEn: "09:00 — Cable car", titleVi: "09:00 — Cáp treo", textEn: "Cross the bay to Hon Tre Island.", textVi: "Qua vịnh ra đảo Hòn Tre." },
      { titleEn: "All day — Park", titleVi: "Cả ngày — Công viên", textEn: "Enjoy the park at your own pace.", textVi: "Vui chơi tự do cả ngày." },
    ],
    includedEn: ["Cable car return", "Park entrance"],
    includedVi: ["Cáp treo khứ hồi", "Vé vào công viên"],
    excludedEn: ["Meals", "Locker rental"],
    excludedVi: ["Ăn uống", "Thuê tủ đồ"],
    priceVnd: 800000, priceKind: "from", priceUnit: "person",
    durationEn: "1 day", durationVi: "1 ngày",
    rating: null,
    images: [img("photo-1552465011-b4e21bf6e79a", "Nha Trang bay", "Vịnh Nha Trang")],
    cancellationEn: "Non-refundable once issued. Date change allowed up to 24 hours before.",
    cancellationVi: "Không hoàn tiền sau khi phát hành. Đổi ngày được đến 24 giờ trước.",
    isDemo: true,
  },
];

export const PROMOTIONS: Promotion[] = [
  { code: "WELCOME10", titleEn: "10% off your first booking", titleVi: "Giảm 10% cho booking đầu tiên", discountPct: 10, validUntil: "2026-12-31", termsEn: "Demo promotion. One use per customer.", termsVi: "Khuyến mãi demo. Một lần mỗi khách.", isDemo: true },
  { code: "JEEP5", titleEn: "5% off Mui Ne Jeep Tour", titleVi: "Giảm 5% tour Jeep Mũi Né", discountPct: 5, validUntil: "2026-12-31", termsEn: "Demo promotion. Applies to the Mui Ne Jeep Tour.", termsVi: "Khuyến mãi demo. Áp dụng tour Jeep Mũi Né.", isDemo: true },
  { code: "AIRPORT5", titleEn: "5% off airport transfers", titleVi: "Giảm 5% đưa đón sân bay", discountPct: 5, validUntil: "2026-12-31", termsEn: "Demo promotion.", termsVi: "Khuyến mãi demo.", isDemo: true },
  { code: "FAMILY8", titleEn: "8% off family bookings (4+ guests)", titleVi: "Giảm 8% booking gia đình (4 khách trở lên)", discountPct: 8, validUntil: "2026-12-31", termsEn: "Demo promotion.", termsVi: "Khuyến mãi demo.", isDemo: true },
  { code: "DALAT10", titleEn: "10% off Da Lat tours", titleVi: "Giảm 10% tour Đà Lạt", discountPct: 10, validUntil: "2026-12-31", termsEn: "Demo promotion.", termsVi: "Khuyến mãi demo.", isDemo: true },
];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug || p.slugVi === slug);
}

export function findDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter((p) =>
    [p.nameEn, p.nameVi, p.shortEn, p.shortVi, p.slug, p.slugVi]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

export function filterProducts(opts: {
  query?: string;
  category?: string;
  destination?: string;
  maxPrice?: number;
  duration?: string;
  sort?: "popular" | "price_asc" | "price_desc";
}): Product[] {
  let list = searchProducts(opts.query ?? "");
  if (opts.category && opts.category !== "all") {
    list = list.filter((p) => p.category === opts.category);
  }
  if (opts.destination && opts.destination !== "all") {
    list = list.filter((p) => p.destinationId === opts.destination);
  }
  if (opts.duration && opts.duration !== "all") {
    // Duration is derived from the product's own duration label — no new data invented.
    list = list.filter((p) => {
      const d = p.durationEn.toLowerCase();
      if (opts.duration === "half") return d.startsWith("half day");
      if (opts.duration === "full") return d.startsWith("full day");
      if (opts.duration === "multi") return d.startsWith("multi-day");
      if (opts.duration === "short") return d.includes("hour") && !d.startsWith("half day") && !d.startsWith("full day");
      return true;
    });
  }
  const maxPrice = opts.maxPrice;
  if (maxPrice) {
    list = list.filter((p) => p.priceVnd !== null && p.priceVnd <= maxPrice);
  }
  if (opts.sort === "price_asc") {
    list = [...list].sort((a, b) => (a.priceVnd ?? Infinity) - (b.priceVnd ?? Infinity));
  } else if (opts.sort === "price_desc") {
    list = [...list].sort((a, b) => (b.priceVnd ?? -1) - (a.priceVnd ?? -1));
  } else {
    list = [...list].sort(
      (a, b) => Number(b.bestSeller ?? false) - Number(a.bestSeller ?? false),
    );
  }
  return list;
}
