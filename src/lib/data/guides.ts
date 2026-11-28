/**
 * TRAVEL GUIDES — all content written ORIGINAL by TMP Travel, in our own
 * words, from general travel knowledge. Nothing here is copied from Klook
 * or any other site — no Klook text, no Klook images.
 *
 * Prices: only TMP Travel's real prices are stated as fixed
 * (Jeep 3.400.000đ/nhóm, Cu Chi–Tay Ninh 3.300.000đ/nhóm,
 * HCMC–Vung Tau 1.100.000đ/lượt, HCMC–Mui Ne 1.400.000đ/lượt).
 * Every other price or opening time is labelled "tham khảo — kiểm tra
 * lại trước khi đi" or omitted. No invented ticket/hotel prices, no
 * fake ratings or "sold" counts.
 */

export type GuideCategory =
  | "destination"
  | "itinerary"
  | "food"
  | "seasonal";

export const GUIDE_CATEGORIES: { id: GuideCategory; en: string; vi: string }[] = [
  { id: "destination", en: "Destination", vi: "Điểm đến" },
  { id: "itinerary", en: "Itinerary", vi: "Lịch trình" },
  { id: "food", en: "Food", vi: "Ẩm thực" },
  { id: "seasonal", en: "Seasonal", vi: "Theo mùa" },
];

export interface GuideSection {
  headingEn: string;
  headingVi: string;
  paragraphsEn: string[];
  paragraphsVi: string[];
}

export interface GuideFaq {
  qEn: string;
  qVi: string;
  aEn: string;
  aVi: string;
}

export interface Guide {
  id: string;
  slug: string;
  category: GuideCategory;
  /** Destination name shown on the card (not tied to the product catalogue). */
  destinationEn: string;
  destinationVi: string;
  cover: string;
  coverAltEn: string;
  coverAltVi: string;
  titleEn: string;
  titleVi: string;
  excerptEn: string;
  excerptVi: string;
  readingMinutes: number;
  publishedAt: string;
  sections: GuideSection[];
  tipsEn: string[];
  tipsVi: string[];
  faq: GuideFaq[];
  /** Product ids from the catalogue, shown as "You may also like". */
  relatedProductIds: string[];
  /** Car route id from CAR_ROUTES, shown in the CTA box with its real price. */
  relatedRouteId?: string;
}

const u = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

export const GUIDES: Guide[] = [
  {
    id: "mui-ne-jeep-tour",
    slug: "mui-ne-jeep-tour",
    category: "destination",
    destinationEn: "Mui Ne",
    destinationVi: "Mũi Né",
    cover: "/images/mui-ne-red-dunes.jpg",
    coverAltEn: "Red sand dunes at sunrise, Mui Ne",
    coverAltVi: "Đồi cát đỏ lúc bình minh, Mũi Né",
    titleEn: "Mui Ne Jeep Tour Guide: Sand Dunes, Sunrise & What to Bring",
    titleVi: "Kinh nghiệm đi Jeep tour đồi cát Mũi Né – Phan Thiết",
    excerptEn:
      "Sunrise over the white dunes, sand sliding on the red dunes, the fishing village and Fairy Stream — everything you need to know before your Jeep morning in Mui Ne.",
    excerptVi:
      "Bình minh trên đồi cát trắng, trượt cát ở đồi cát đỏ, làng chài và Suối Tiên — tất cả những gì bạn cần biết trước buổi sáng đi Jeep ở Mũi Né.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Best time to go",
        headingVi: "Đi lúc nào đẹp nhất",
        paragraphsEn: [
          "The classic Mui Ne Jeep tour starts before dawn, around 4:30 in the morning, so you reach the White Sand Dunes in time for sunrise. The light in the first hour is soft and golden, the sand is cool underfoot, and the dunes are at their emptiest — this is when the best photos happen.",
          "The dry season, roughly November to April, is the most comfortable time to visit: blue skies, little rain and a sea breeze that keeps the dunes bearable even at midday. From May to October it can rain in short, heavy bursts, usually in the afternoon, so a sunrise tour still works well. Sunset tours are the other good option — the Red Dunes glow orange in the late light and the temperature drops fast.",
        ],
        paragraphsVi: [
          "Tour Jeep Mũi Né truyền thống bắt đầu trước bình minh, khoảng 4:30 sáng, để bạn kịp đến Đồi Cát Trắng lúc mặt trời mọc. Ánh sáng giờ đầu tiên mềm và vàng, cát còn mát chân và đồi cát vắng nhất — đây là lúc chụp ảnh đẹp nhất.",
          "Mùa khô, khoảng tháng 11 đến tháng 4, là thời điểm dễ chịu nhất: trời xanh, ít mưa và gió biển giúp đồi cát đỡ nóng ngay cả buổi trưa. Từ tháng 5 đến tháng 10 có thể mưa rào ngắn, thường vào buổi chiều, nên tour bình minh vẫn đi tốt. Tour hoàng hôn là lựa chọn tốt còn lại — Đồi Cát Đỏ rực cam trong nắng chiều và nhiệt độ hạ nhanh.",
        ],
      },
      {
        headingEn: "The Jeep route: what you will see",
        headingVi: "Lịch trình Jeep tour: bạn sẽ đi đâu",
        paragraphsEn: [
          "A typical half-day Jeep tour — about five hours — covers four stops. First the White Sand Dunes for sunrise, where you can ride an ATV across the ridges (ATV rental is extra, so check the price on the spot). Then the Red Sand Dunes, smaller but perfect for sand sliding on a plastic board, which is usually included.",
          "After the dunes the Jeep drops down to the fishing village, where hundreds of round basket boats bob in the bay — best in the early morning when the boats come in with the catch. The last stop is Fairy Stream, a shallow red-clay creek you walk through barefoot between orange and white sand walls. It is a gentle, cooling end to a hot, sandy morning.",
        ],
        paragraphsVi: [
          "Tour Jeep nửa ngày — khoảng 5 giờ — thường có bốn điểm dừng. Đầu tiên là Đồi Cát Trắng để ngắm bình minh, nơi bạn có thể lái xe ATV qua các sống cát (thuê ATV tính phí riêng, bạn kiểm tra giá tại chỗ). Sau đó là Đồi Cát Đỏ, nhỏ hơn nhưng rất hợp để trượt cát bằng ván nhựa, thường đã bao gồm trong tour.",
          "Sau đồi cát, xe Jeep xuống làng chài, nơi hàng trăm thuyền thúng neo đậu trong vịnh — đẹp nhất vào sáng sớm khi thuyền về với mẻ cá. Điểm cuối là Suối Tiên, con suối cạn với lòng đất sét đỏ mà bạn lội chân trần giữa hai bờ cát cam và trắng. Đó là cái kết nhẹ nhàng, mát mẻ cho một buổi sáng nắng cát.",
        ],
      },
      {
        headingEn: "What to bring — and how to book",
        headingVi: "Chuẩn bị gì — và đặt tour thế nào",
        paragraphsEn: [
          "Pack light but smart: sunscreen, a hat, sunglasses, a bottle of water and a camera or phone with plenty of battery. Wear sandals or shoes you can slip off easily — you will walk barefoot in the Fairy Stream and on the dunes. A light jacket helps at 4:30 in the morning, when the open-top Jeep feels cool.",
          "TMP Travel runs the Mui Ne Jeep Tour as a private group tour for 3.400.000đ per group, with hotel pickup and drop-off in Mui Ne or Phan Thiet and dune entrance fees included. You pay after the trip by cash or bank transfer — no deposit needed — and cancellation is free up to 24 hours before. If you are coming from Ho Chi Minh City, a private car to Mui Ne costs 1.400.000đ per leg, so you can arrive the evening before and catch the sunrise the next morning.",
        ],
        paragraphsVi: [
          "Chuẩn bị gọn nhưng đủ: kem chống nắng, mũ, kính râm, một chai nước và máy ảnh hoặc điện thoại đầy pin. Mang dép hoặc giày dễ cởi — bạn sẽ đi chân trần ở Suối Tiên và trên đồi cát. Một chiếc áo khoác nhẹ sẽ hữu ích lúc 4:30 sáng, khi xe Jeep mui trần còn se lạnh.",
          "TMP Travel chạy tour Jeep Mũi Né theo nhóm riêng với giá 3.400.000đ/nhóm, bao gồm đón trả tại khách sạn ở Mũi Né hoặc Phan Thiết và vé vào đồi cát. Bạn thanh toán sau chuyến đi bằng tiền mặt hoặc chuyển khoản — không cần đặt cọc — và hủy miễn phí đến 24 giờ trước giờ đi. Nếu bạn đi từ TP. Hồ Chí Minh, xe riêng đến Mũi Né giá 1.400.000đ/lượt, bạn có thể đến từ tối hôm trước và ngắm bình minh vào sáng hôm sau.",
        ],
      },
    ],
    tipsEn: [
      "Book the sunrise slot — the dunes are empty and the light is best before 7:00.",
      "Bring cash in small notes for ATV rental, drinks and tips.",
      "Wear sandals: you walk barefoot in the Fairy Stream and on the sand.",
      "Ask your driver for the photo spots — local drivers know the angles tourists miss.",
      "Drink water before the dunes: there is almost no shade out there.",
    ],
    tipsVi: [
      "Đặt khung giờ bình minh — đồi cát vắng và ánh sáng đẹp nhất trước 7:00.",
      "Mang theo tiền mặt mệnh giá nhỏ để thuê ATV, mua nước và tip.",
      "Mang dép: bạn sẽ đi chân trần ở Suối Tiên và trên cát.",
      "Hỏi tài xế các góc chụp ảnh — tài xế địa phương biết những góc khách hay bỏ lỡ.",
      "Uống nước trước khi lên đồi cát: ngoài đó gần như không có bóng râm.",
    ],
    faq: [
      {
        qEn: "How long does the Jeep tour take?",
        qVi: "Tour Jeep mất bao lâu?",
        aEn: "About five hours, from the 4:30 pickup to the return to your hotel around 9:30. It is a half-day tour, so you still have the rest of the day free for the beach.",
        aVi: "Khoảng 5 giờ, từ lúc đón 4:30 đến khi trả khách khoảng 9:30. Đây là tour nửa ngày nên bạn vẫn còn cả buổi chiều để tắm biển.",
      },
      {
        qEn: "Is the price per person or per group?",
        qVi: "Giá tính theo người hay theo nhóm?",
        aEn: "Per group: 3.400.000đ for your whole private group, with a private Jeep and driver. You pay after the trip, by cash or bank transfer.",
        aVi: "Tính theo nhóm: 3.400.000đ cho cả nhóm riêng của bạn, xe Jeep riêng có tài xế. Bạn thanh toán sau chuyến đi bằng tiền mặt hoặc chuyển khoản.",
      },
      {
        qEn: "Should I book in advance?",
        qVi: "Có cần đặt trước không?",
        aEn: "Yes, at least a day ahead for the sunrise slot, which fills first. Cancellation is free up to 24 hours before the tour.",
        aVi: "Nên đặt trước ít nhất một ngày, nhất là khung giờ bình minh vì thường hết chỗ trước. Hủy miễn phí đến 24 giờ trước giờ đi.",
      },
    ],
    relatedProductIds: ["mui-ne-jeep-tour", "mui-ne-sunrise-dunes", "phan-thiet-tour"],
    relatedRouteId: "hcmc-mui-ne",
  },
  {
    id: "cu-chi-tay-ninh-1-day",
    slug: "cu-chi-tay-ninh-1-day",
    category: "itinerary",
    destinationEn: "Cu Chi & Tay Ninh",
    destinationVi: "Củ Chi & Tây Ninh",
    cover: u("photo-1508009603885-50cf7c579365"),
    coverAltEn: "Vietnam countryside on the road to Cu Chi",
    coverAltVi: "Vùng quê Việt Nam trên đường đi Củ Chi",
    titleEn: "Saigon – Cu Chi – Tay Ninh in One Day: Itinerary & Tips",
    titleVi: "Sài Gòn – Củ Chi – Tây Ninh 1 ngày: lịch trình & kinh nghiệm",
    excerptEn:
      "Cu Chi tunnels in the morning, Ba Den Mountain and the Cao Dai Temple in the afternoon — how to fit all three into one long, rewarding day from Saigon.",
    excerptVi:
      "Sáng địa đạo Củ Chi, chiều núi Bà Đen và Tòa Thánh Cao Đài — cách xếp cả ba điểm vào một ngày dài trọn vẹn từ Sài Gòn.",
    readingMinutes: 7,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Morning: the Cu Chi tunnels",
        headingVi: "Buổi sáng: địa đạo Củ Chi",
        paragraphsEn: [
          "Leave Saigon around 7:30 and you reach Cu Chi in about an hour and a half. The tunnel network is the headline: you walk the jungle trails, watch a short documentary, see hidden trapdoors and workshops, and — if you want — crawl a short stretch of the tunnels yourself. It is narrower and darker than most people expect, and you can skip the crawl without missing the visit.",
          "There are two main sites, Ben Dinh and Ben Duoc. Ben Dinh is closer to the city and busier; Ben Duoc is further out and quieter, and many travellers find it the more rewarding visit. Either way, go early: the tunnels are cooler and calmer before the midday tour buses arrive.",
        ],
        paragraphsVi: [
          "Rời Sài Gòn khoảng 7:30, bạn đến Củ Chi sau khoảng một tiếng rưỡi. Điểm nhấn là hệ thống địa đạo: bạn đi bộ đường rừng, xem phim tư liệu ngắn, xem hầm bẫy và xưởng ngụy trang, và nếu muốn — tự chui thử một đoạn hầm. Hầm hẹp và tối hơn đa số mọi người tưởng, và bạn có thể bỏ qua phần chui hầm mà vẫn tham quan đầy đủ.",
          "Có hai điểm chính là Bến Dinh và Bến Dược. Bến Dinh gần thành phố hơn và đông hơn; Bến Dược xa hơn và vắng hơn, nhiều du khách thấy đáng đi hơn. Dù chọn điểm nào, hãy đi sớm: địa đạo mát và yên tĩnh hơn trước khi các đoàn xe tour buổi trưa đến.",
        ],
      },
      {
        headingEn: "Afternoon: Ba Den Mountain and the Cao Dai Temple",
        headingVi: "Buổi chiều: núi Bà Đen và Tòa Thánh Cao Đài",
        paragraphsEn: [
          "From Cu Chi, drive west into Tay Ninh province. Ba Den Mountain rises out of the flat delta, and the cable car takes you to the summit for a wide view over rice fields and, on a clear day, all the way to Cambodia. The summit also has a large pagoda complex, so allow at least an hour and a half. Cable car and entrance tickets are paid on the spot — prices change, so check the current price before you go.",
          "Finish at the Cao Dai Holy See in Tay Ninh town, one of Vietnam's most unusual temples: a pastel-coloured cathedral where the Cao Dai faith holds its daily prayers. The midday prayer is the most atmospheric time to visit, but go quietly, dress modestly and follow the temple's photography rules. From there it is about two hours back to Saigon.",
        ],
        paragraphsVi: [
          "Từ Củ Chi, bạn chạy về phía tây vào tỉnh Tây Ninh. Núi Bà Đen nhô lên giữa đồng bằng, cáp treo đưa bạn lên đỉnh ngắm toàn cảnh ruộng lúa và — ngày trời quang — nhìn xa sang tận Campuchia. Trên đỉnh còn có quần thể chùa lớn, nên dành ít nhất một tiếng rưỡi. Vé cáp treo và vé tham quan trả tại chỗ — giá có thể thay đổi, bạn kiểm tra giá hiện hành trước khi đi.",
          "Điểm cuối là Tòa Thánh Cao Đài ở thành phố Tây Ninh, một trong những ngôi đền lạ nhất Việt Nam: nhà thờ màu pastel nơi đạo Cao Đài cử hành lễ cầu nguyện hằng ngày. Lễ buổi trưa là thời điểm ấn tượng nhất, nhưng bạn nhớ đi nhẹ nhàng, ăn mặc kín đáo và tuân thủ quy định chụp ảnh của đền. Từ đây về Sài Gòn mất khoảng hai giờ.",
        ],
      },
      {
        headingEn: "How the day works with a private car",
        headingVi: "Đi bằng xe riêng thì ngày hôm đó ra sao",
        paragraphsEn: [
          "This is a long day — around eleven hours door to door — and a private car makes it comfortable: one driver waits for you at every stop, you set the pace, and you can skip or linger wherever you like. TMP Travel runs the Saigon – Cu Chi – Tay Ninh day trip for 3.300.000đ per group, with fuel, tolls and parking included.",
          "Bring water, sunscreen and a hat, and wear shoes you can walk in — the tunnels and the mountain both involve uneven ground. Pack a light lunch or stop for food in Tay Ninh town; the route has plenty of roadside restaurants. If you only have a morning free, the Cu Chi tunnels alone make a good half-day trip from Saigon.",
        ],
        paragraphsVi: [
          "Đây là một ngày dài — khoảng 11 giờ từ lúc đi đến lúc về — và xe riêng giúp chuyến đi thoải mái hơn: một tài xế chờ bạn ở mọi điểm dừng, bạn tự quyết nhịp độ, muốn bỏ qua hay nán lại đâu cũng được. TMP Travel chạy tour Sài Gòn – Củ Chi – Tây Ninh 1 ngày giá 3.300.000đ/nhóm, đã bao gồm xăng, phí cầu đường và bãi đỗ.",
          "Mang theo nước, kem chống nắng và mũ, đi giày dễ đi bộ — cả địa đạo lẫn núi Bà Đen đều có địa hình gồ ghề. Bạn có thể mang theo bữa trưa nhẹ hoặc dừng ăn ở thành phố Tây Ninh, dọc đường có nhiều quán ăn. Nếu chỉ rảnh buổi sáng, riêng địa đạo Củ Chi cũng đã là một tour nửa ngày rất đáng đi từ Sài Gòn.",
        ],
      },
    ],
    tipsEn: [
      "Start at 7:30 — the tunnels are cooler and quieter in the morning.",
      "Dress modestly for the Cao Dai Temple and follow its photography rules.",
      "Wear proper walking shoes; the tunnels and the mountain are uneven ground.",
      "Entrance tickets and the Ba Den cable car are paid on the spot — check current prices first.",
      "Keep water in the car; the afternoon sun in Tay Ninh is strong.",
    ],
    tipsVi: [
      "Khởi hành lúc 7:30 — buổi sáng địa đạo mát và vắng hơn.",
      "Ăn mặc kín đáo khi vào Tòa Thánh Cao Đài và tuân thủ quy định chụp ảnh.",
      "Mang giày đi bộ đàng hoàng; địa đạo và núi Bà Đen đều gồ ghề.",
      "Vé tham quan và cáp treo Bà Đen trả tại chỗ — kiểm tra giá hiện hành trước.",
      "Để sẵn nước trong xe; nắng chiều ở Tây Ninh rất gắt.",
    ],
    faq: [
      {
        qEn: "Can you really do all three in one day?",
        qVi: "Có đi hết cả ba điểm trong một ngày được không?",
        aEn: "Yes, with an early start and a private car — the route is designed as a full-day trip of about 11 hours. If you prefer a slower pace, split it: Cu Chi in the morning and Tay Ninh another day.",
        aVi: "Được, nếu khởi hành sớm và đi xe riêng — lịch trình này vốn thiết kế cho một ngày trọn vẹn khoảng 11 giờ. Nếu bạn thích thong thả hơn, có thể tách ra: Củ Chi buổi sáng, Tây Ninh một ngày khác.",
      },
      {
        qEn: "What is included in the 3.300.000đ price?",
        qVi: "Giá 3.300.000đ bao gồm những gì?",
        aEn: "A private car with a driver for the full day, including fuel, tolls and parking. Entrance tickets, the cable car and meals are paid separately on the spot.",
        aVi: "Xe riêng có tài xế cả ngày, đã gồm xăng, phí cầu đường và bãi đỗ. Vé tham quan, cáp treo và ăn uống trả riêng tại chỗ.",
      },
      {
        qEn: "Is the tunnel crawl suitable for everyone?",
        qVi: "Chui hầm có phù hợp với mọi người không?",
        aEn: "No — the tunnels are narrow, low and dark. Anyone with claustrophobia, knee problems or a large frame should skip the crawl and enjoy the above-ground visit instead.",
        aVi: "Không — hầm hẹp, thấp và tối. Ai sợ không gian kín, đau đầu gối hoặc người lớn nên bỏ qua phần chui hầm và tham quan phần trên mặt đất.",
      },
    ],
    relatedProductIds: ["saigon-cu-chi-tay-ninh-tour", "cu-chi-tunnels-tour"],
  },
  {
    id: "mekong-delta-1-day",
    slug: "mekong-delta-1-day",
    category: "itinerary",
    destinationEn: "Mekong Delta",
    destinationVi: "Đồng bằng sông Cửu Long",
    cover: u("photo-1544551763-46a013bb70d5"),
    coverAltEn: "River life in the Mekong Delta",
    coverAltVi: "Sông nước miền Tây",
    titleEn: "Mekong Delta in One Day from Saigon: Floating Markets & Food",
    titleVi: "Miền Tây 1 ngày từ Sài Gòn: chợ nổi, xuồng ba lá & ăn gì",
    excerptEn:
      "My Tho, Ben Tre or Cai Be — which river town to pick, what a sampan ride actually feels like, and what to eat on a one-day Mekong trip.",
    excerptVi:
      "Mỹ Tho, Bến Tre hay Cái Bè — nên chọn bến sông nào, đi xuồng ba lá cảm giác ra sao, và ăn gì trong một ngày về Miền Tây.",
    readingMinutes: 7,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Which town: My Tho, Ben Tre or Cai Be?",
        headingVi: "Chọn bến nào: Mỹ Tho, Bến Tre hay Cái Bè?",
        paragraphsEn: [
          "Most one-day trips from Saigon head to My Tho, about an hour and a half away. It is the easiest option: boat to the river islands, a sampan ride through the narrow canals, a coconut candy workshop and a fruit garden, all before lunch. Ben Tre, just across the river, is quieter and greener, with more time on the canals and less time in the tourist stops.",
          "Cai Be is the place for a real floating market, but it needs a very early start — the market is busiest at dawn and fades by mid-morning. If the floating market is the reason you are going, leave Saigon at 5:30 or stay overnight in the Delta. Otherwise My Tho or Ben Tre gives you the full river experience in a normal day.",
        ],
        paragraphsVi: [
          "Đa số tour 1 ngày từ Sài Gòn đi Mỹ Tho, cách khoảng một tiếng rưỡi. Đây là lựa chọn dễ nhất: thuyền ra cồn, xuồng ba lá qua kênh rạch hẹp, lò kẹo dừa và vườn trái cây, tất cả trước bữa trưa. Bến Tre, ngay bên kia sông, yên tĩnh và xanh hơn, nhiều thời gian trên kênh rạch và ít điểm dừng du lịch hơn.",
          "Cái Bè là nơi có chợ nổi thật, nhưng cần khởi hành rất sớm — chợ đông nhất lúc bình minh và thưa dần vào giữa buổi sáng. Nếu chợ nổi là lý do bạn đi, hãy rời Sài Gòn lúc 5:30 hoặc ngủ lại một đêm ở Miền Tây. Còn không, Mỹ Tho hoặc Bến Tre vẫn cho bạn trọn vẹn trải nghiệm sông nước trong một ngày bình thường.",
        ],
      },
      {
        headingEn: "What the day feels like",
        headingVi: "Một ngày ở Miền Tây diễn ra thế nào",
        paragraphsEn: [
          "The heart of the trip is the water. You cross the wide river by boat, then switch to a sampan — a small wooden rowing boat — that slips under low-hanging branches through canals barely wider than the boat itself. On the islands you stop at a family coconut candy workshop, taste honey tea and tropical fruit in a garden orchard, and listen to don ca tai tu, the Delta's traditional music.",
          "Lunch is usually at a riverside restaurant, and the signature dish to try is deep-fried elephant ear fish, served whole with rice paper, herbs and a sweet-sour dipping sauce. It is theatrical, delicious and very Mekong. Most tours are back in Saigon by late afternoon.",
        ],
        paragraphsVi: [
          "Trái tim của chuyến đi là sông nước. Bạn qua sông lớn bằng thuyền, rồi đổi sang xuồng ba lá — thuyền gỗ nhỏ chèo tay — luồn dưới những cành cây thấp qua kênh rạch chỉ rộng hơn thuyền một chút. Trên cồn, bạn ghé lò kẹo dừa của một gia đình, uống trà mật ong và ăn trái cây trong vườn, nghe đờn ca tài tử, âm nhạc truyền thống của Miền Tây.",
          "Bữa trưa thường ở nhà hàng ven sông, món nên thử là cá tai tượng chiên xù, dọn nguyên con với bánh tráng, rau thơm và nước mắm chua ngọt. Vừa đẹp mắt vừa ngon, rất Miền Tây. Đa số tour về đến Sài Gòn vào cuối buổi chiều.",
        ],
      },
      {
        headingEn: "Getting there and what to bring",
        headingVi: "Đi lại và chuẩn bị gì",
        paragraphsEn: [
          "A private car from Saigon is the simplest way: your driver waits while you are on the water, and you leave whenever you are ready. TMP Travel's Mekong Delta tour is available from 1.150.000đ per person (reference price — confirmed before booking), including the car, boat, sampan and lunch. For a fully private group day, message the hotline for a quote.",
          "Bring a hat and sunscreen — the sun on the water is stronger than it feels — and a light rain jacket in the wet season. Wear shoes you can get wet stepping in and out of boats. Cash in small notes is handy for fruit, drinks and tips at the family stops.",
        ],
        paragraphsVi: [
          "Xe riêng từ Sài Gòn là cách đơn giản nhất: tài xế chờ trong lúc bạn đi thuyền, và bạn rời đi bất cứ khi nào sẵn sàng. Tour Miền Tây của TMP Travel có giá từ 1.150.000đ/người (giá tham khảo — xác nhận trước khi đặt), đã gồm xe, thuyền, xuồng ba lá và ăn trưa. Muốn đi riêng cả nhóm, bạn nhắn hotline để báo giá.",
          "Mang mũ và kem chống nắng — nắng trên mặt nước gắt hơn cảm giác — và áo mưa nhẹ vào mùa mưa. Đi giày có thể ướt khi bước lên xuống thuyền. Tiền mặt mệnh giá nhỏ tiện mua trái cây, nước uống và tip ở các điểm dừng gia đình.",
        ],
      },
    ],
    tipsEn: [
      "For a real floating market, leave Saigon at dawn — by 10:00 the market is mostly gone.",
      "Sit in the middle of the sampan and keep your hands inside the boat on narrow canals.",
      "Try the elephant ear fish at lunch — it is the Delta's signature dish.",
      "Bring small cash notes for fruit stalls and family workshops.",
      "The sun on the water is fierce: hat and sunscreen are not optional.",
    ],
    tipsVi: [
      "Muốn thấy chợ nổi thật, hãy rời Sài Gòn lúc bình minh — đến 10:00 chợ đã thưa.",
      "Ngồi giữa xuồng ba lá và giữ tay trong thuyền khi qua kênh hẹp.",
      "Thử cá tai tượng chiên xù vào bữa trưa — món đặc trưng của Miền Tây.",
      "Mang tiền lẻ để mua trái cây và tip ở các điểm dừng gia đình.",
      "Nắng trên mặt nước rất gắt: mũ và kem chống nắng là bắt buộc.",
    ],
    faq: [
      {
        qEn: "Is one day enough for the Mekong Delta?",
        qVi: "Đi Miền Tây 1 ngày có đủ không?",
        aEn: "Yes for a first taste — river cruise, sampan, candy workshop and lunch all fit in a day from Saigon. For floating markets and a slower pace, stay overnight in Can Tho or Chau Doc.",
        aVi: "Đủ cho lần đầu — du thuyền sông, xuồng ba lá, lò kẹo dừa và bữa trưa đều xếp vừa trong một ngày từ Sài Gòn. Muốn xem chợ nổi và đi thong thả, hãy ngủ lại Cần Thơ hoặc Châu Đốc.",
      },
      {
        qEn: "What is the best season to go?",
        qVi: "Mùa nào đi Miền Tây đẹp nhất?",
        aEn: "The dry season, roughly December to April, has the most reliable weather. The fruit season peaks around May to August, when the orchards are fullest — but afternoon rain is common then.",
        aVi: "Mùa khô, khoảng tháng 12 đến tháng 4, thời tiết ổn định nhất. Mùa trái cây rộ nhất khoảng tháng 5 đến tháng 8, vườn đầy trái — nhưng chiều hay có mưa rào.",
      },
      {
        qEn: "Can I do the trip with children?",
        qVi: "Đi cùng trẻ em có được không?",
        aEn: "Yes — the boat rides are gentle and children usually love the sampan. Bring life jackets for small children (ask the operator) and keep them seated in the boat.",
        aVi: "Được — đi thuyền nhẹ nhàng và trẻ em thường rất thích xuồng ba lá. Mang theo áo phao cho trẻ nhỏ (hỏi nhà tour) và giữ trẻ ngồi yên trong thuyền.",
      },
    ],
    relatedProductIds: ["mekong-delta-tour"],
  },
  {
    id: "da-lat-2-3-days",
    slug: "da-lat-2-3-days",
    category: "destination",
    destinationEn: "Da Lat",
    destinationVi: "Đà Lạt",
    cover: u("photo-1506905925346-21bda4d32df4"),
    coverAltEn: "Mountain scenery around Da Lat",
    coverAltVi: "Núi đồi quanh Đà Lạt",
    titleEn: "Da Lat in 2–3 Days: Weather, Must-Sees & Getting There",
    titleVi: "Đà Lạt 2–3 ngày: thời tiết, điểm đến & cách đi",
    excerptEn:
      "Cool mountain air, waterfalls, flower gardens and the Crazy House — how to spend two or three unhurried days in the highlands.",
    excerptVi:
      "Không khí núi mát lạnh, thác nước, vườn hoa và nhà Crazy House — cách dành 2–3 ngày thong thả ở cao nguyên.",
    readingMinutes: 9,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Weather: what to expect",
        headingVi: "Thời tiết: nên chuẩn bị gì",
        paragraphsEn: [
          "Da Lat sits about 1,500 metres above sea level, so it is cool all year — typically 15 to 24 degrees, with chilly mornings and evenings. The dry season runs roughly from November to April, with sunny days and misty mornings. The rainy season, May to October, brings short afternoon showers, and the town feels at its greenest then.",
          "Whatever the season, pack a jacket. Mornings can drop below 15 degrees, and an open-air cafe at 7:00 in the morning feels genuinely cold if you only brought a T-shirt. A light rain jacket is worth carrying from May to October.",
        ],
        paragraphsVi: [
          "Đà Lạt nằm ở độ cao khoảng 1.500 m so với mực nước biển nên mát quanh năm — thường 15 đến 24 độ, sáng và tối se lạnh. Mùa khô khoảng tháng 11 đến tháng 4, ngày nắng, sáng sớm có sương mù. Mùa mưa tháng 5 đến tháng 10 có mưa rào ngắn buổi chiều, thành phố lúc này xanh nhất.",
          "Dù đi mùa nào, hãy mang theo áo khoác. Buổi sáng có thể xuống dưới 15 độ, ngồi quán cà phê ngoài trời lúc 7:00 sáng mà chỉ mặc áo thun thì lạnh thật. Từ tháng 5 đến tháng 10 nên mang thêm áo mưa nhẹ.",
        ],
      },
      {
        headingEn: "A relaxed 2–3 day plan",
        headingVi: "Lịch trình 2–3 ngày thong thả",
        paragraphsEn: [
          "Day one is for the town itself: the flower gardens, the old French railway station with its colourful facade, and the Crazy House — an expressionist guesthouse that feels like walking through a tree. Finish at the night market, where strawberries, artichokes and woollen scarves are the classic souvenirs.",
          "Day two is for the outdoors: Datanla waterfall, where you can ride the alpine coaster down through the pines, and a coffee stop with a mountain view. With a third day, add a sunrise at a hilltop cafe, a lake walk around Xuan Huong Lake, or a half-day out to the countryside villages. Da Lat rewards slow mornings more than packed schedules.",
        ],
        paragraphsVi: [
          "Ngày đầu dành cho thành phố: vườn hoa, ga xe lửa cổ kiểu Pháp với mặt tiền nhiều màu, và nhà Crazy House — ngôi nhà khách theo trường phái biểu hiện như bước vào trong một cái cây. Kết thúc ở chợ đêm, nơi dâu tây, atisô và khăn len là quà lưu niệm quen thuộc.",
          "Ngày hai dành cho thiên nhiên: thác Datanla, nơi bạn có thể đi máng trượt xuyên rừng thông, và một quán cà phê ngắm núi. Có ngày thứ ba, thêm buổi bình minh ở quán cà phê trên đồi, dạo quanh hồ Xuân Hương, hoặc nửa ngày ra các làng quê xung quanh. Đà Lạt hợp với buổi sáng chậm rãi hơn là lịch trình dày đặc.",
        ],
      },
      {
        headingEn: "Getting there from Saigon or Phan Thiet",
        headingVi: "Đi từ Sài Gòn hoặc Phan Thiết thế nào",
        paragraphsEn: [
          "From Ho Chi Minh City the drive takes six to seven hours through the mountains. A private car from TMP Travel starts from 2.200.000đ per leg (reference price — confirmed before booking), which works well for families and groups who want to stop for photos on the way. Flying to Lien Khuong Airport is faster — about an hour in the air plus the 30-kilometre transfer into town — but flight prices change often, so check before you book.",
          "From Phan Thiet and Mui Ne the drive is shorter, around three to four hours up the mountain road, and it pairs naturally with a beach-and-highlands trip: dunes in the morning, pine forest by the afternoon. Ask the hotline for a combined quote if you want one car for the whole route.",
        ],
        paragraphsVi: [
          "Từ TP. Hồ Chí Minh, lái xe mất 6–7 giờ qua đèo núi. Xe riêng của TMP Travel có giá từ 2.200.000đ/lượt (giá tham khảo — xác nhận trước khi đặt), hợp cho gia đình và nhóm muốn dừng chụp ảnh dọc đường. Bay đến sân bay Liên Khương nhanh hơn — khoảng một giờ bay cộng 30 km đường vào thành phố — nhưng giá vé máy bay thay đổi thường xuyên, bạn kiểm tra trước khi đặt.",
          "Từ Phan Thiết và Mũi Né, đường đi ngắn hơn, khoảng 3–4 giờ lên đèo, và kết hợp tự nhiên với chuyến biển — cao nguyên: sáng đồi cát, chiều rừng thông. Muốn một xe cho cả hành trình, bạn nhắn hotline để báo giá gộp.",
        ],
      },
    ],
    tipsEn: [
      "Pack a jacket even in summer — Da Lat mornings can drop below 15°C.",
      "Start sightseeing after 8:00; the misty early morning is for coffee, not photos.",
      "Weekends get busy — book hotels and cars early for Friday to Sunday.",
      "Try the local strawberries and artichoke tea at the night market.",
      "The alpine coaster at Datanla is best in the morning, before the queues.",
    ],
    tipsVi: [
      "Mang áo khoác ngay cả mùa hè — sáng Đà Lạt có thể dưới 15°C.",
      "Bắt đầu tham quan sau 8:00; sáng sớm sương mù hợp uống cà phê hơn chụp ảnh.",
      "Cuối tuần đông khách — đặt khách sạn và xe sớm cho thứ Sáu đến Chủ nhật.",
      "Thử dâu tây và trà atisô ở chợ đêm.",
      "Máng trượt ở Datanla nên đi buổi sáng, trước khi đông khách xếp hàng.",
    ],
    faq: [
      {
        qEn: "How many days do I need in Da Lat?",
        qVi: "Đi Đà Lạt mấy ngày là đủ?",
        aEn: "Two days cover the town and the waterfall; three days let you slow down, add a sunrise cafe and a countryside half-day. Less than two days feels rushed.",
        aVi: "Hai ngày đủ cho thành phố và thác nước; ba ngày để thong thả, thêm quán cà phê bình minh và nửa ngày ngoại ô. Dưới hai ngày sẽ hơi gấp.",
      },
      {
        qEn: "Car or flight from Saigon?",
        qVi: "Đi xe hay máy bay từ Sài Gòn?",
        aEn: "A private car is cheaper for groups and lets you stop along the way; a flight is faster but you still need a car from Lien Khuong Airport into town. For a family of four or more, the car usually wins on comfort and price.",
        aVi: "Xe riêng rẻ hơn cho nhóm đông và dừng được dọc đường; máy bay nhanh hơn nhưng vẫn cần xe từ sân bay Liên Khương vào thành phố. Gia đình từ bốn người trở lên thường đi xe thoải mái và rẻ hơn.",
      },
      {
        qEn: "When is the flower season?",
        qVi: "Mùa hoa Đà Lạt vào lúc nào?",
        aEn: "Flowers bloom year-round in the gardens, but the city is at its most floral from December to March, when the flower festival season and the cool dry weather overlap.",
        aVi: "Hoa nở quanh năm trong các vườn, nhưng thành phố rực rỡ nhất từ tháng 12 đến tháng 3, khi mùa lễ hội hoa trùng với thời tiết khô mát.",
      },
    ],
    relatedProductIds: ["da-lat-city-tour", "vietnam-private-tour"],
    relatedRouteId: "hcmc-da-lat",
  },
  {
    id: "nha-trang-cam-ranh",
    slug: "nha-trang-cam-ranh",
    category: "destination",
    destinationEn: "Nha Trang",
    destinationVi: "Nha Trang",
    cover: u("photo-1552465011-b4e21bf6e79a"),
    coverAltEn: "Nha Trang bay",
    coverAltVi: "Vịnh Nha Trang",
    titleEn: "Nha Trang & Cam Ranh: Beaches, Islands & Airport Tips",
    titleVi: "Nha Trang – Cam Ranh: biển, đảo & mẹo di chuyển từ sân bay",
    excerptEn:
      "Turquoise bay, island hopping, Po Nagar towers and a mud bath — plus how to get from Cam Ranh Airport into the city without the hassle.",
    excerptVi:
      "Vịnh xanh ngọc, đi đảo, tháp Bà Ponagar và tắm bùn — cùng cách đi từ sân bay Cam Ranh vào thành phố không rắc rối.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "The bay: islands and beaches",
        headingVi: "Vịnh biển: đảo và bãi tắm",
        paragraphsEn: [
          "Nha Trang is built around one of Vietnam's most beautiful bays. The city beach, Tran Phu, is a long sweep of sand with a promenade — good for a morning walk and an evening breeze, though the water is calmest early in the day. The real magic is offshore: a boat day to the islands for snorkelling over coral, swimming at a sandbar and lunch on a floating restaurant.",
          "Vinpearl's island park, VinWonders, is reached by the famous sea-crossing cable car — a ride that is almost worth the trip on its own. Check the current ticket price before you go, as it changes, and go on a weekday if you can: weekends bring long queues for the rides.",
        ],
        paragraphsVi: [
          "Nha Trang ôm một trong những vịnh đẹp nhất Việt Nam. Bãi biển Trần Phú dài với đường dạo bộ — hợp đi dạo buổi sáng và hóng gió buổi tối, nước êm nhất vào đầu ngày. Điều kỳ diệu thật sự nằm ngoài khơi: một ngày thuyền ra đảo lặn ngắm san hô, bơi ở bãi cát và ăn trưa trên nhà hàng nổi.",
          "Khu vui chơi trên đảo VinWonders đến bằng cáp treo vượt biển nổi tiếng — riêng chuyến cáp treo đã gần như đáng đi. Kiểm tra giá vé hiện hành trước khi đi vì giá có thể thay đổi, và nếu được hãy đi ngày thường: cuối tuần xếp hàng trò chơi rất lâu.",
        ],
      },
      {
        headingEn: "In town: towers, mud baths and seafood",
        headingVi: "Trong thành phố: tháp cổ, tắm bùn và hải sản",
        paragraphsEn: [
          "The Po Nagar Cham Towers, built between the 7th and 12th centuries, sit on a hill above the Cai River and are the town's oldest sight — go in the late afternoon for warm light and fewer people. Afterwards, a mud bath is the classic Nha Trang ritual: warm mineral mud, then a soak in a hot mineral pool. It sounds odd and feels wonderful.",
          "For dinner, head to the seafood restaurants along the beach road or the local streets behind it. Nha Trang's grilled fish, squid and shellfish are the freshest on the south-central coast, and prices are best at the busy family-run places rather than the tourist-front restaurants.",
        ],
        paragraphsVi: [
          "Tháp Bà Ponagar, xây từ thế kỷ 7 đến thế kỷ 12, nằm trên đồi bên sông Cái và là di tích cổ nhất thành phố — nên đi vào cuối buổi chiều khi nắng ấm và vắng người. Sau đó, tắm bùn là nghi thức quen thuộc của Nha Trang: bùn khoáng ấm, rồi ngâm mình trong hồ khoáng nóng. Nghe lạ nhưng cảm giác rất dễ chịu.",
          "Bữa tối, hãy đến các quán hải sản dọc đường biển hoặc các con phố địa phương phía sau. Cá nướng, mực và hải sản Nha Trang tươi nhất vùng duyên hải Nam Trung Bộ, giá tốt nhất ở những quán gia đình đông khách thay vì nhà hàng mặt tiền du lịch.",
        ],
      },
      {
        headingEn: "Cam Ranh Airport: getting into town",
        headingVi: "Sân bay Cam Ranh: đi vào thành phố thế nào",
        paragraphsEn: [
          "Cam Ranh International Airport is about 35 kilometres south of Nha Trang, and the drive takes 30 to 45 minutes depending on traffic. The easiest arrival is a pre-booked private car: your driver waits at arrivals with a name board, the price is fixed before you land, and there is no queueing or bargaining after a flight.",
          "TMP Travel runs private cars from Ho Chi Minh City to Nha Trang from 3.500.000đ per leg (reference price — confirmed before booking), and can arrange airport pickup in Cam Ranh on request — message the hotline with your flight number and arrival time. If you are travelling onward to Da Lat or Mui Ne, Nha Trang also works well as a stop on a longer south-central route.",
        ],
        paragraphsVi: [
          "Sân bay quốc tế Cam Ranh cách Nha Trang khoảng 35 km về phía nam, lái xe mất 30–45 phút tùy giao thông. Cách đến dễ nhất là đặt xe riêng trước: tài xế chờ ở sảnh đến với bảng tên, giá chốt trước khi bạn hạ cánh, không phải xếp hàng hay mặc cả sau chuyến bay.",
          "TMP Travel chạy xe riêng từ TP. Hồ Chí Minh đến Nha Trang với giá từ 3.500.000đ/lượt (giá tham khảo — xác nhận trước khi đặt), và có thể sắp xếp đón tại sân bay Cam Ranh theo yêu cầu — bạn nhắn hotline kèm số hiệu chuyến bay và giờ đến. Nếu bạn đi tiếp Đà Lạt hoặc Mũi Né, Nha Trang cũng là điểm dừng hợp lý trên hành trình dài miền Trung.",
        ],
      },
    ],
    tipsEn: [
      "Book the cable car and island tours on a weekday to skip the weekend queues.",
      "Check VinWonders ticket prices before you go — they change.",
      "Pre-book your Cam Ranh airport car; the arrivals hall gets chaotic at peak times.",
      "Go to Po Nagar in the late afternoon for the best light and fewest people.",
      "Sunscreen and a hat: the bay sun reflects off the water and burns fast.",
    ],
    tipsVi: [
      "Đặt cáp treo và tour đảo vào ngày thường để tránh xếp hàng cuối tuần.",
      "Kiểm tra giá vé VinWonders trước khi đi — giá có thể thay đổi.",
      "Đặt trước xe đón sân bay Cam Ranh; sảnh đến rất đông vào giờ cao điểm.",
      "Thăm tháp Bà Ponagar vào cuối buổi chiều để có nắng đẹp và vắng người.",
      "Kem chống nắng và mũ: nắng vịnh phản chiếu trên mặt nước, cháy nắng rất nhanh.",
    ],
    faq: [
      {
        qEn: "How far is Cam Ranh Airport from Nha Trang city?",
        qVi: "Sân bay Cam Ranh cách trung tâm Nha Trang bao xa?",
        aEn: "About 35 kilometres, a 30–45 minute drive. A pre-booked private car is the smoothest option — the driver waits at arrivals with a name board.",
        aVi: "Khoảng 35 km, lái xe 30–45 phút. Xe riêng đặt trước là cách êm nhất — tài xế chờ ở sảnh đến với bảng tên.",
      },
      {
        qEn: "What is the best season for Nha Trang?",
        qVi: "Mùa nào đi Nha Trang đẹp nhất?",
        aEn: "The dry season, roughly January to August, has the calmest seas for island trips and snorkelling. October to December can bring rain and rougher water, so check the forecast before booking boat days.",
        aVi: "Mùa khô, khoảng tháng 1 đến tháng 8, biển lặng nhất để đi đảo và lặn. Tháng 10 đến tháng 12 có thể mưa và sóng lớn, nên kiểm tra dự báo trước khi đặt ngày đi thuyền.",
      },
      {
        qEn: "Is the mud bath worth it?",
        qVi: "Tắm bùn có đáng thử không?",
        aEn: "Yes — it is Nha Trang's signature experience and most visitors love it. Go in the late afternoon when it is quieter, and check the current price on the spot.",
        aVi: "Đáng thử — đây là trải nghiệm đặc trưng của Nha Trang và đa số du khách đều thích. Đi vào cuối buổi chiều khi vắng hơn, và kiểm tra giá hiện hành tại chỗ.",
      },
    ],
    relatedProductIds: ["nha-trang-tour", "nha-trang-island-hopping", "vinwonders-nha-trang-ticket"],
    relatedRouteId: "hcmc-nha-trang",
  },
  {
    id: "vung-tau-1-day",
    slug: "vung-tau-1-day",
    category: "itinerary",
    destinationEn: "Vung Tau",
    destinationVi: "Vũng Tàu",
    cover: u("photo-1507525428034-b723cf961d3e"),
    coverAltEn: "Vung Tau beach",
    coverAltVi: "Bãi biển Vũng Tàu",
    titleEn: "Vung Tau in One Day from Saigon: Beaches, Christ Statue & Food",
    titleVi: "Vũng Tàu 1 ngày từ Sài Gòn: biển, tượng Chúa & ăn gì",
    excerptEn:
      "The nearest beach escape from Saigon — Back Beach, the giant Christ statue, the lighthouse and a seafood dinner, all in one easy day.",
    excerptVi:
      "Bãi biển gần Sài Gòn nhất — Bãi Sau, tượng Chúa Kitô khổng lồ, hải đăng và bữa tối hải sản, tất cả trong một ngày dễ dàng.",
    readingMinutes: 6,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Morning: the beach and the Christ statue",
        headingVi: "Buổi sáng: bãi biển và tượng Chúa",
        paragraphsEn: [
          "Leave Saigon early — around 7:00 — and you are on the sand by 9:30. Back Beach (Bai Sau) is the long, wide stretch most visitors choose: gentle waves, umbrellas for rent and plenty of space. Front Beach (Bai Truoc) is smaller and calmer, better for a quiet walk than a swim.",
          "Then climb to the Christ the King statue on Small Mountain. The walk up is more than 800 steps, so go before the midday heat, carry water and take your time — the view over the bay from the statue's arms is the best panorama in town. Wear proper shoes; the steps are steep and uneven.",
        ],
        paragraphsVi: [
          "Rời Sài Gòn sớm — khoảng 7:00 — bạn sẽ ra đến bãi cát lúc 9:30. Bãi Sau là bãi dài và rộng mà đa số du khách chọn: sóng nhẹ, có dù cho thuê và rất nhiều chỗ. Bãi Trước nhỏ và lặng hơn, hợp đi dạo yên tĩnh hơn là tắm biển.",
          "Sau đó leo lên tượng Chúa Kitô Vua trên Núi Nhỏ. Đường lên hơn 800 bậc thang, nên đi trước nắng trưa, mang theo nước và đi từ từ — tầm nhìn ra vịnh từ cánh tay tượng là toàn cảnh đẹp nhất thành phố. Mang giày đàng hoàng; bậc thang dốc và không đều.",
        ],
      },
      {
        headingEn: "Afternoon: the lighthouse and seafood",
        headingVi: "Buổi chiều: hải đăng và hải sản",
        paragraphsEn: [
          "The Vung Tau lighthouse, built in the French era, sits on the hill above the town and gives you a 360-degree view of the sea, the city and the mountains. It is a short drive from the statue and a good spot for late-afternoon photos. Below it, the old streets around the harbour are worth a slow wander.",
          "Dinner is the reward: Vung Tau is famous for fresh seafood at local prices, and for banh khot — small crispy savoury pancakes topped with shrimp, eaten with herbs and fish sauce. The best places are the busy family restaurants, not the big tourist-front ones. Eat well, then drive back to Saigon in the evening.",
        ],
        paragraphsVi: [
          "Hải đăng Vũng Tàu, xây thời Pháp, nằm trên đồi phía trên thành phố và cho tầm nhìn 360 độ ra biển, thành phố và núi. Từ tượng Chúa lái xe một đoạn ngắn là đến, hợp chụp ảnh cuối buổi chiều. Phía dưới, các con phố cũ quanh bến cảng rất đáng đi dạo thong thả.",
          "Bữa tối là phần thưởng: Vũng Tàu nổi tiếng hải sản tươi giá địa phương, và bánh khọt — bánh nhỏ giòn nhân tôm, ăn kèm rau thơm và nước mắm. Quán ngon nhất là những quán gia đình đông khách, không phải nhà hàng lớn mặt tiền du lịch. Ăn no rồi tối lái xe về lại Sài Gòn.",
        ],
      },
      {
        headingEn: "Getting there: the easy day trip",
        headingVi: "Đi lại: chuyến đi trong ngày dễ dàng",
        paragraphsEn: [
          "Vung Tau is the closest beach to Saigon — about two to two and a half hours by car. A private car from TMP Travel costs 1.100.000đ per leg, with your own driver for the whole day, so you can leave early, stop wherever you like and come home after dinner without worrying about the last bus or ferry.",
          "Weekends get busy, so leave early and expect traffic on the way back in the evening. If you can, go on a weekday: the beach is quieter, the statue steps are emptier and the seafood restaurants are calmer.",
        ],
        paragraphsVi: [
          "Vũng Tàu là bãi biển gần Sài Gòn nhất — khoảng 2 đến 2,5 giờ lái xe. Xe riêng của TMP Travel giá 1.100.000đ/lượt, tài xế riêng cả ngày, bạn có thể đi sớm, dừng ở đâu tùy thích và về sau bữa tối mà không lo chuyến xe hay phà cuối cùng.",
          "Cuối tuần đông khách, nên đi sớm và chuẩn bị kẹt xe trên đường về buổi tối. Nếu được, hãy đi ngày thường: bãi biển vắng hơn, bậc thang tượng Chúa thưa hơn và quán hải sản cũng thong thả hơn.",
        ],
      },
    ],
    tipsEn: [
      "Leave Saigon by 7:00 to beat the traffic and get a good spot on Back Beach.",
      "Climb the Christ statue before noon — the 800+ steps are hard in the afternoon heat.",
      "Try banh khot at a busy local shop, not a tourist-front restaurant.",
      "A private car at 1.100.000đ per leg means no worrying about the last bus home.",
      "Weekdays are much quieter than weekends at the beach and the statue.",
    ],
    tipsVi: [
      "Rời Sài Gòn trước 7:00 để tránh kẹt xe và có chỗ đẹp ở Bãi Sau.",
      "Leo tượng Chúa trước buổi trưa — hơn 800 bậc thang rất mệt dưới nắng chiều.",
      "Ăn bánh khọt ở quán địa phương đông khách, không phải nhà hàng mặt tiền du lịch.",
      "Xe riêng 1.100.000đ/lượt thì khỏi lo chuyến xe cuối về nhà.",
      "Ngày thường vắng hơn cuối tuần nhiều, cả bãi biển lẫn tượng Chúa.",
    ],
    faq: [
      {
        qEn: "How long is the drive from Saigon?",
        qVi: "Đi từ Sài Gòn mất bao lâu?",
        aEn: "About two to two and a half hours by car, depending on traffic. Leave early on weekends — the return trip in the evening can be slower.",
        aVi: "Khoảng 2 đến 2,5 giờ lái xe, tùy giao thông. Cuối tuần nên đi sớm — đường về buổi tối có thể chậm hơn.",
      },
      {
        qEn: "Which beach is best for swimming?",
        qVi: "Tắm biển ở bãi nào tốt nhất?",
        aEn: "Back Beach (Bai Sau) is the best for swimming — wide, sandy and with gentle waves. Front Beach is better for walking and watching the fishing boats.",
        aVi: "Bãi Sau tắm tốt nhất — rộng, cát mịn, sóng nhẹ. Bãi Trước hợp đi dạo và ngắm thuyền cá hơn.",
      },
      {
        qEn: "Can I do Vung Tau as a day trip?",
        qVi: "Đi Vũng Tàu trong ngày được không?",
        aEn: "Yes — it is the classic Saigon day trip. Leave at 7:00, beach and statue in the morning, lighthouse and seafood in the afternoon, back in Saigon after dinner.",
        aVi: "Được — đây là chuyến đi trong ngày kinh điển từ Sài Gòn. Đi lúc 7:00, sáng tắm biển và leo tượng Chúa, chiều hải đăng và hải sản, tối về lại Sài Gòn sau bữa ăn.",
      },
    ],
    relatedProductIds: [],
    relatedRouteId: "hcmc-vung-tau",
  },
  {
    id: "ha-noi-old-quarter-food",
    slug: "ha-noi-old-quarter-food",
    category: "food",
    destinationEn: "Hanoi",
    destinationVi: "Hà Nội",
    cover: u("photo-1509030450996-dd1a26dda07a"),
    coverAltEn: "Old Quarter street in Hanoi",
    coverAltVi: "Phố cổ Hà Nội",
    titleEn: "Hanoi Old Quarter & Food Walk: Pho, Bun Cha & Long Bien",
    titleVi: "Hà Nội phố cổ & ăn uống: food walk quanh Long Biên",
    excerptEn:
      "A self-guided food walk through the Old Quarter — pho at dawn, bun cha at lunch, egg coffee in the afternoon — and the street food around Long Bien Bridge.",
    excerptVi:
      "Tự đi bộ ăn uống qua phố cổ — phở sáng sớm, bún chả buổi trưa, cà phê trứng buổi chiều — và ẩm thực đường phố quanh cầu Long Biên.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "The Old Quarter on foot",
        headingVi: "Đi bộ phố cổ",
        paragraphsEn: [
          "Hanoi's Old Quarter is best explored on foot, slowly. The old streets are narrow and named after the trades that once filled them — silk, silver, herbs — and every corner has a family-run shop or a tiny plastic-stool eatery. Start at Hoan Kiem Lake in the early morning, when locals practise tai chi by the water, then wander north into the maze of streets.",
          "The trick to crossing the road is the famous one: walk slowly and steadily, and let the motorbikes flow around you. Do not run, do not stop suddenly. After a few crossings it becomes second nature — and it is the most Hanoi skill you will take home.",
        ],
        paragraphsVi: [
          "Phố cổ Hà Nội hợp đi bộ thong thả nhất. Các phố cổ hẹp và mang tên nghề từng buôn bán ở đó — lụa, bạc, thuốc bắc — góc nào cũng có cửa hàng gia đình hay quán ăn ghế nhựa nhỏ. Bắt đầu từ hồ Hoàn Kiếm vào sáng sớm, khi người dân tập thể dục bên hồ, rồi lang thang về phía bắc vào mê cung phố cổ.",
          "Bí quyết qua đường thì nổi tiếng rồi: đi chậm và đều, để xe máy tự luồn quanh bạn. Đừng chạy, đừng dừng đột ngột. Qua vài lần là quen — và đó là kỹ năng Hà Nội nhất bạn mang về.",
        ],
      },
      {
        headingEn: "What to eat, and when",
        headingVi: "Ăn gì, và ăn lúc nào",
        paragraphsEn: [
          "Breakfast is pho — a steaming bowl of beef or chicken noodle soup, eaten at a small shop with a queue of locals. The best pho shops often sell out by 9:00, so go early. At lunch, bun cha is the Hanoi classic: grilled pork in a sweet-sour broth with rice noodles and a pile of herbs. The Obama lunch spot made it world-famous, but any busy bun cha shop will do.",
          "In the afternoon, slow down with egg coffee — strong Vietnamese coffee topped with a thick, sweet egg-yolk foam — in a tiny cafe in the Old Quarter. Prices are modest everywhere; the rule is simple: eat where the locals queue, and check the menu price before you sit down, as prices vary between shops.",
        ],
        paragraphsVi: [
          "Bữa sáng là phở — tô phở bò hoặc gà bốc khói, ăn ở quán nhỏ có hàng người địa phương xếp hàng. Quán phở ngon thường hết hàng trước 9:00, nên đi sớm. Bữa trưa, bún chả là món kinh điển của Hà Nội: thịt nướng trong nước dùng chua ngọt với bún và rau thơm. Quán bún chả mà ông Obama từng ăn đã nổi tiếng thế giới, nhưng quán bún chả đông khách nào cũng ngon.",
          "Buổi chiều, chậm lại với cà phê trứng — cà phê Việt đậm đặc phủ lớp kem trứng ngọt sánh — trong quán nhỏ ở phố cổ. Giá cả nhìn chung vừa phải; nguyên tắc đơn giản: ăn ở nơi người địa phương xếp hàng, và xem giá trên thực đơn trước khi ngồi, vì giá khác nhau giữa các quán.",
        ],
      },
      {
        headingEn: "Long Bien: the bridge and the food streets",
        headingVi: "Long Biên: cầu và phố ẩm thực",
        paragraphsEn: [
          "East of the Old Quarter, the Long Bien Bridge — a rust-red steel railway bridge from the French era — crosses the Red River. Walking across is not officially encouraged for tourists, but the area underneath and around it is a food lover's stop: the Long Bien wholesale market wakes before dawn with fruit, vegetables and flowers, and the streets nearby fill with small eateries as the day goes on.",
          "Come at dusk for the liveliest scene: grilled corn and sweet potatoes from street vendors, small beer halls with plastic stools, and a view back over the river to the city lights. It is Hanoi at its most local — less polished than the Old Quarter, and all the better for it.",
        ],
        paragraphsVi: [
          "Phía đông phố cổ, cầu Long Biên — cầu thép sơn đỏ gỉ từ thời Pháp — bắc qua sông Hồng. Đi bộ qua cầu không được khuyến khích chính thức với du khách, nhưng khu vực bên dưới và xung quanh cầu là điểm dừng cho người mê ẩm thực: chợ đầu mối Long Biên thức dậy trước bình minh với trái cây, rau củ và hoa, các phố quanh đó dần đầy quán ăn nhỏ trong ngày.",
          "Đến vào lúc chạng vạng là sôi động nhất: ngô nướng và khoai nướng của người bán rong, quán bia hơi ghế nhựa, và tầm nhìn ngược ra sông về phía đèn thành phố. Đây là Hà Nội địa phương nhất — kém bóng bẩy hơn phố cổ, và vì thế càng đáng đến.",
        ],
      },
    ],
    tipsEn: [
      "Eat where locals queue — and check the menu price before you sit down.",
      "Cross streets slowly and steadily; never run or stop suddenly.",
      "The best pho shops sell out by 9:00 — go early.",
      "Carry small cash notes; many street stalls do not take cards.",
      "Visit Long Bien at dusk for the liveliest street food scene.",
    ],
    tipsVi: [
      "Ăn ở nơi người địa phương xếp hàng — và xem giá thực đơn trước khi ngồi.",
      "Qua đường chậm và đều; đừng bao giờ chạy hay dừng đột ngột.",
      "Quán phở ngon hết hàng trước 9:00 — hãy đi sớm.",
      "Mang tiền mặt mệnh giá nhỏ; nhiều quán vỉa hè không nhận thẻ.",
      "Đến Long Biên lúc chạng vạng để thấy phố ẩm thực sôi động nhất.",
    ],
    faq: [
      {
        qEn: "What should I eat first in Hanoi?",
        qVi: "Đến Hà Nội nên ăn gì đầu tiên?",
        aEn: "Pho for breakfast, bun cha for lunch and egg coffee in the afternoon — the three dishes that define Hanoi food. Then explore from there.",
        aVi: "Phở cho bữa sáng, bún chả cho bữa trưa và cà phê trứng buổi chiều — ba món định nghĩa ẩm thực Hà Nội. Sau đó cứ khám phá tiếp.",
      },
      {
        qEn: "Is the Old Quarter walkable?",
        qVi: "Phố cổ có đi bộ được không?",
        aEn: "Yes — it is the best way to see it. The streets are narrow and mostly flat, but pavements are often blocked by parked bikes, so you will walk on the road. Wear comfortable shoes.",
        aVi: "Được — đi bộ là cách xem phố cổ hay nhất. Phố hẹp và khá bằng phẳng, nhưng vỉa hè thường bị xe đậu chắn nên bạn sẽ đi dưới lòng đường. Mang giày thoải mái.",
      },
      {
        qEn: "How much money should I carry?",
        qVi: "Nên mang theo bao nhiêu tiền mặt?",
        aEn: "Street food is cheap — a bowl of pho or bun cha costs little, so a few hundred thousand dong in small notes covers a full day of eating. Most small stalls are cash-only.",
        aVi: "Ẩm thực đường phố rẻ — một tô phở hay bún chả không tốn bao nhiêu, vài trăm nghìn đồng tiền lẻ đủ cho cả ngày ăn uống. Đa số quán nhỏ chỉ nhận tiền mặt.",
      },
    ],
    relatedProductIds: [],
  },
  {
    id: "ha-long-1-2-days",
    slug: "ha-long-1-2-days",
    category: "destination",
    destinationEn: "Ha Long Bay",
    destinationVi: "Vịnh Hạ Long",
    cover: u("photo-1528127269322-539801943592"),
    coverAltEn: "Ha Long Bay limestone karsts",
    coverAltVi: "Vịnh Hạ Long",
    titleEn: "Ha Long Bay in 1–2 Days: Cruise or Day Trip?",
    titleVi: "Hạ Long 1–2 ngày: du thuyền hay đi trong ngày?",
    excerptEn:
      "Overnight cruise or a single day on the water — how to choose, when to go, and what the bay actually looks like beyond the postcards.",
    excerptVi:
      "Ngủ đêm trên du thuyền hay chỉ một ngày trên mặt nước — chọn thế nào, đi mùa nào, và vịnh thật sự ra sao ngoài bưu thiếp.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Day trip or overnight cruise?",
        headingVi: "Đi trong ngày hay ngủ đêm trên du thuyền?",
        paragraphsEn: [
          "Ha Long Bay is about two and a half to three hours from Hanoi by expressway, so a day trip is possible — but it is a long day, and you only see the bay for a few hours. An overnight cruise is the better experience: you watch the karsts change colour at sunset, sleep on the water, and wake to mist over the bay. Two days and one night is the sweet spot for most travellers.",
          "Cruises vary widely in quality and price. Check what is included before you book — meals, kayaking, cave tickets and transfers are sometimes extra, and the details matter more than the headline price. Book through a reputable operator and confirm the itinerary in writing. Prices change by season, so treat any quoted figure as a reference and confirm before paying.",
        ],
        paragraphsVi: [
          "Vịnh Hạ Long cách Hà Nội khoảng 2,5–3 giờ đi đường cao tốc, nên đi trong ngày vẫn được — nhưng đó là ngày dài và bạn chỉ thấy vịnh vài giờ. Ngủ đêm trên du thuyền là trải nghiệm tốt hơn: bạn xem núi đá đổi màu lúc hoàng hôn, ngủ trên mặt nước và thức dậy với sương mù trên vịnh. Hai ngày một đêm là lựa chọn vừa nhất cho đa số du khách.",
          "Du thuyền rất khác nhau về chất lượng và giá. Kiểm tra kỹ những gì đã bao gồm trước khi đặt — bữa ăn, chèo kayak, vé hang động và xe đưa đón đôi khi tính riêng, và chi tiết này quan trọng hơn giá niêm yết. Đặt qua đơn vị uy tín và xác nhận lịch trình bằng văn bản. Giá thay đổi theo mùa, nên coi mọi con số báo giá là tham khảo và xác nhận trước khi thanh toán.",
        ],
      },
      {
        headingEn: "What you will see on the water",
        headingVi: "Bạn sẽ thấy gì trên mặt nước",
        paragraphsEn: [
          "The bay's signature is its limestone karsts — nearly two thousand islands rising straight out of emerald water. Most cruises visit Sung Sot (Surprise) Cave, the largest in the bay, with cathedral-sized chambers, and Ti Top Island, where a short climb gives you the classic postcard view over the bay. Kayaking through the floating villages and quiet lagoons is the part travellers remember most.",
          "Between stops there is a lot of simply watching: fishing boats, floating houses, the light shifting on the water. That slow time is the point of the cruise, and it is why a rushed day trip can feel thin by comparison.",
        ],
        paragraphsVi: [
          "Điểm đặc trưng của vịnh là núi đá vôi — gần hai nghìn đảo nhô thẳng lên khỏi mặt nước xanh ngọc. Đa số du thuyền ghé hang Sửng Sốt, hang lớn nhất vịnh với những khoang rộng như nhà thờ, và đảo Ti Tốp, nơi leo một đoạn ngắn là có tầm nhìn bưu thiếp quen thuộc ra vịnh. Chèo kayak qua làng chài nổi và đầm nước lặng là phần du khách nhớ nhất.",
          "Giữa các điểm dừng là rất nhiều thời gian chỉ để ngắm: thuyền đánh cá, nhà nổi, ánh sáng đổi trên mặt nước. Thời gian chậm rãi đó chính là ý nghĩa của chuyến du thuyền, và đó là lý do tour đi trong ngày vội vã có thể thấy hụt hẫng.",
        ],
      },
      {
        headingEn: "Best season and practical tips",
        headingVi: "Mùa đẹp nhất và mẹo thực tế",
        paragraphsEn: [
          "The best months are October to April, when the air is dry and cool and the bay is at its clearest. September to November is a favourite window: warm days, less rain and golden light. Summer brings heat, haze and the chance of storms — and in storm season cruises can be cancelled at short notice, so keep your schedule flexible.",
          "Pack motion-sickness medicine if you are prone to it, a light jacket for the evening deck, and a waterproof bag for your camera. Bring cash for drinks and tips on board. And book early for weekends and holidays: the good cabins sell out first.",
        ],
        paragraphsVi: [
          "Thời điểm đẹp nhất là tháng 10 đến tháng 4, khi trời khô mát và vịnh trong nhất. Tháng 9 đến tháng 11 là khung được yêu thích: ngày ấm, ít mưa, nắng vàng. Mùa hè nóng, có sương mù và nguy cơ bão — mùa bão du thuyền có thể hủy gấp, nên giữ lịch trình linh hoạt.",
          "Mang theo thuốc chống say sóng nếu bạn dễ say, áo khoác nhẹ cho boong tàu buổi tối và túi chống nước cho máy ảnh. Mang tiền mặt để mua đồ uống và tip trên tàu. Đặt sớm cho cuối tuần và ngày lễ: cabin tốt hết trước.",
        ],
      },
    ],
    tipsEn: [
      "Two days and one night beats a rushed day trip — the bay is best at sunset and dawn.",
      "Check exactly what the cruise price includes: meals, kayaking and cave tickets are often extra.",
      "October to April is the best season; summer can bring storm cancellations.",
      "Book early for weekends and holidays — the good cabins sell out first.",
      "Bring motion-sickness medicine and a waterproof bag for your camera.",
    ],
    tipsVi: [
      "Hai ngày một đêm hơn hẳn tour đi trong ngày vội vã — vịnh đẹp nhất lúc hoàng hôn và bình minh.",
      "Kiểm tra kỹ giá du thuyền bao gồm gì: bữa ăn, kayak và vé hang thường tính riêng.",
      "Tháng 10 đến tháng 4 là mùa đẹp nhất; mùa hè có thể hủy vì bão.",
      "Đặt sớm cho cuối tuần và ngày lễ — cabin tốt hết trước.",
      "Mang thuốc chống say sóng và túi chống nước cho máy ảnh.",
    ],
    faq: [
      {
        qEn: "Is one day enough for Ha Long Bay?",
        qVi: "Đi Hạ Long 1 ngày có đủ không?",
        aEn: "You will see the highlights, but it is a long day from Hanoi and you miss the sunset and the early-morning mist. If you can, stay one night on a cruise.",
        aVi: "Bạn sẽ thấy các điểm chính, nhưng đó là ngày dài từ Hà Nội và bạn bỏ lỡ hoàng hôn cùng sương sớm. Nếu được, hãy ngủ một đêm trên du thuyền.",
      },
      {
        qEn: "When is the best time to visit?",
        qVi: "Mùa nào đi Hạ Long đẹp nhất?",
        aEn: "October to April, with September to November as a favourite window for warm days and clear light. Summer is hot and hazy, with a chance of storm cancellations.",
        aVi: "Tháng 10 đến tháng 4, trong đó tháng 9 đến tháng 11 được yêu thích vì ngày ấm và nắng đẹp. Mùa hè nóng, sương mù, có nguy cơ hủy vì bão.",
      },
      {
        qEn: "How long is the drive from Hanoi?",
        qVi: "Đi từ Hà Nội mất bao lâu?",
        aEn: "About two and a half to three hours by expressway. Most cruises include the transfer from Hanoi in the package — confirm this when you book.",
        aVi: "Khoảng 2,5–3 giờ đi đường cao tốc. Đa số du thuyền đã gồm xe đưa đón từ Hà Nội trong gói — bạn xác nhận điều này khi đặt.",
      },
    ],
    relatedProductIds: [],
  },
  {
    id: "sa-pa-guide",
    slug: "sa-pa-guide",
    category: "seasonal",
    destinationEn: "Sa Pa",
    destinationVi: "Sa Pa",
    cover: u("photo-1464822759023-fed622ff2c3b"),
    coverAltEn: "Mountain terraces in northern Vietnam",
    coverAltVi: "Ruộng bậc thang miền núi phía Bắc",
    titleEn: "Sa Pa Guide: Best Season, Fansipan & Trekking Tips",
    titleVi: "Sa Pa: mùa nào đẹp, Fansipan & kinh nghiệm trekking",
    excerptEn:
      "Golden terraces in autumn, misty winter mornings, Fansipan by cable car and village treks — when to go and how to do Sa Pa properly.",
    excerptVi:
      "Ruộng bậc thang vàng mùa thu, sương mù buổi sáng mùa đông, Fansipan bằng cáp treo và trekking bản làng — đi lúc nào và đi thế nào cho đúng.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "When to go: the seasons of Sa Pa",
        headingVi: "Đi lúc nào: các mùa ở Sa Pa",
        paragraphsEn: [
          "Sa Pa changes completely with the seasons. September to November is the classic window: the rice terraces turn gold before harvest, the air is cool and dry, and the skies are at their clearest. March to May is the second-best time, with green terraces, wildflowers and mild weather.",
          "December to February is cold — sometimes below freezing, occasionally with snow on Fansipan — and the town sits in thick fog for days. It is atmospheric but you may see nothing of the mountains. June to August is the rainy season: the terraces are flooded and vividly green, but trails get slippery and landslides can close roads.",
        ],
        paragraphsVi: [
          "Sa Pa thay đổi hoàn toàn theo mùa. Tháng 9 đến tháng 11 là khung kinh điển: ruộng bậc thang vàng trước vụ gặt, trời mát khô, bầu trời trong nhất. Tháng 3 đến tháng 5 là thời điểm tốt thứ hai, ruộng xanh, hoa dại nở, thời tiết ôn hòa.",
          "Tháng 12 đến tháng 2 rất lạnh — đôi khi dưới 0 độ, thỉnh thoảng có tuyết trên Fansipan — và thị trấn chìm trong sương mù dày nhiều ngày. Rất có không khí nhưng bạn có thể chẳng thấy gì của núi. Tháng 6 đến tháng 8 là mùa mưa: ruộng ngập nước xanh rực, nhưng đường mòn trơn trượt và sạt lở có thể chặn đường.",
        ],
      },
      {
        headingEn: "Fansipan and the village treks",
        headingVi: "Fansipan và trekking bản làng",
        paragraphsEn: [
          "Fansipan, the highest peak in Indochina, is reached by cable car from the town — a ride of about fifteen minutes to near the summit, then a climb of several hundred steps to the top. Check the cable car price and the weather before you go: on foggy days the summit is a white wall, and the view is the whole point. Prices change, so treat any quoted figure as a reference.",
          "The village treks are the other half of Sa Pa. The classic route runs from Cat Cat village down through the valley to Lao Chai and Ta Van, past rice terraces, bamboo forest and Hmong and Dao villages. Go with a local guide — they know the trails, the weather and the families, and the walk is far richer with their stories. A full day on the trails is enough for most people; two days lets you stay overnight in a village homestay.",
        ],
        paragraphsVi: [
          "Fansipan, đỉnh cao nhất Đông Dương, đến bằng cáp treo từ thị trấn — khoảng mười lăm phút lên gần đỉnh, rồi leo thêm vài trăm bậc thang nữa mới tới đỉnh. Kiểm tra giá cáp treo và thời tiết trước khi đi: ngày sương mù, đỉnh núi chỉ là bức tường trắng, mà ngắm cảnh mới là ý nghĩa của chuyến đi. Giá có thể thay đổi nên coi mọi con số báo giá là tham khảo.",
          "Trekking bản làng là nửa còn lại của Sa Pa. Tuyến kinh điển chạy từ bản Cát Cát xuống thung lũng qua Lao Chải và Tả Van, qua ruộng bậc thang, rừng trúc và các bản người H'Mông, người Dao. Hãy đi cùng hướng dẫn viên địa phương — họ biết đường mòn, thời tiết và các gia đình, chuyến đi giàu hơn nhiều nhờ câu chuyện của họ. Một ngày trọn trên đường mòn là đủ cho đa số; hai ngày thì ngủ lại homestay trong bản.",
        ],
      },
      {
        headingEn: "Getting there from Hanoi",
        headingVi: "Đi từ Hà Nội thế nào",
        paragraphsEn: [
          "The classic way is the overnight train from Hanoi to Lao Cai, then a one-hour drive up the mountain to Sa Pa — you sleep on the train and wake in the highlands. Limousine buses and sleeper buses are faster and cheaper, taking five to six hours door to door. Either way, book ahead in peak season: September to November sells out.",
          "TMP Travel can arrange the Hanoi–Sapa transfer as part of a private multi-day trip — message the hotline for a quote with your dates and group size. Once in Sa Pa, the town itself is walkable, but you will want a car or a guide for the valley villages.",
        ],
        paragraphsVi: [
          "Cách kinh điển là tàu đêm từ Hà Nội lên Lào Cai, rồi lái xe một giờ lên núi đến Sa Pa — bạn ngủ trên tàu và thức dậy ở vùng cao. Xe limousine và xe giường nằm nhanh và rẻ hơn, mất 5–6 giờ tận nơi. Dù chọn cách nào, hãy đặt trước vào mùa cao điểm: tháng 9 đến tháng 11 thường hết chỗ.",
          "TMP Travel có thể sắp xếp xe Hà Nội – Sa Pa trong hành trình riêng nhiều ngày — bạn nhắn hotline để báo giá kèm ngày đi và số người. Khi đã ở Sa Pa, thị trấn đi bộ được, nhưng muốn xuống các bản làng trong thung lũng thì cần xe hoặc hướng dẫn viên.",
        ],
      },
    ],
    tipsEn: [
      "September to November is the golden-terrace season — book transport and hotels early.",
      "Pack warm layers even in summer; Sa Pa nights are always cool.",
      "Wear proper hiking shoes — valley trails are steep, muddy and slippery.",
      "Check the Fansipan weather before paying for the cable car; fog hides the view.",
      "Hire a local guide for the village treks; the stories make the walk.",
    ],
    tipsVi: [
      "Tháng 9 đến tháng 11 là mùa ruộng vàng — đặt xe và khách sạn sớm.",
      "Mang áo ấm ngay cả mùa hè; đêm Sa Pa lúc nào cũng lạnh.",
      "Mang giày leo núi đàng hoàng — đường mòn thung lũng dốc, lầy và trơn.",
      "Kiểm tra thời tiết Fansipan trước khi mua vé cáp treo; sương mù che hết tầm nhìn.",
      "Thuê hướng dẫn viên địa phương cho trekking bản làng; câu chuyện làm chuyến đi hay hơn.",
    ],
    faq: [
      {
        qEn: "How do I get from Hanoi to Sa Pa?",
        qVi: "Đi từ Hà Nội đến Sa Pa bằng gì?",
        aEn: "By overnight train to Lao Cai plus a one-hour drive, or by limousine/sleeper bus in five to six hours door to door. Book ahead in peak season (September to November).",
        aVi: "Tàu đêm đến Lào Cai rồi lái xe một giờ, hoặc xe limousine/xe giường nằm 5–6 giờ tận nơi. Đặt trước vào mùa cao điểm (tháng 9 đến tháng 11).",
      },
      {
        qEn: "How many days do I need?",
        qVi: "Đi Sa Pa mấy ngày là đủ?",
        aEn: "Two days for Fansipan and one valley trek; three days if you want a village homestay night. One day is too rushed — the drive alone eats half of it.",
        aVi: "Hai ngày cho Fansipan và một tuyến trekking thung lũng; ba ngày nếu muốn ngủ lại homestay trong bản. Một ngày quá gấp — riêng đường đi đã mất nửa ngày.",
      },
      {
        qEn: "Is Sa Pa cold?",
        qVi: "Sa Pa có lạnh không?",
        aEn: "Yes, especially at night and from December to February, when it can drop below freezing. Even in summer, bring a jacket for the evenings.",
        aVi: "Có, nhất là ban đêm và từ tháng 12 đến tháng 2, khi có thể xuống dưới 0 độ. Ngay cả mùa hè, buổi tối vẫn cần áo khoác.",
      },
    ],
    relatedProductIds: [],
  },
  {
    id: "hoi-an-da-nang",
    slug: "hoi-an-da-nang",
    category: "destination",
    destinationEn: "Hoi An & Da Nang",
    destinationVi: "Hội An & Đà Nẵng",
    cover: u("photo-1559592413-7cec4d0cae2b"),
    coverAltEn: "Lanterns in Hoi An",
    coverAltVi: "Đèn lồng Hội An",
    titleEn: "Hoi An & Da Nang: Lantern Town, Beaches & Best Time to Go",
    titleVi: "Hội An – Đà Nẵng: phố đèn lồng, biển & thời điểm đẹp nhất",
    excerptEn:
      "Lantern-lit old town, My Khe beach and the road between them — how to split your days between Hoi An and Da Nang, and when the weather is kindest.",
    excerptVi:
      "Phố cổ đèn lồng, biển Mỹ Khê và con đường nối hai nơi — cách chia ngày giữa Hội An và Đà Nẵng, và thời tiết đẹp nhất lúc nào.",
    readingMinutes: 8,
    publishedAt: "2026-11-28",
    sections: [
      {
        headingEn: "Hoi An old town: lanterns and slow streets",
        headingVi: "Phố cổ Hội An: đèn lồng và phố chậm",
        paragraphsEn: [
          "Hoi An's old town is a UNESCO-listed trading port, and it is at its best after dark, when hundreds of silk lanterns light up the streets and the river fills with floating candles. Walk the old town in the morning when it is quiet, visit the Japanese Bridge and the assembly halls, then come back at dusk for the lanterns and the night market.",
          "The old town has an entrance ticket system for its heritage sites — check the current price and what it covers before you go. The town is small and flat, so a bicycle is the nicest way to explore: ride out to the rice fields and the nearby beaches in the afternoon, when the old town is at its busiest.",
        ],
        paragraphsVi: [
          "Phố cổ Hội An là thương cảng được UNESCO công nhận, đẹp nhất sau khi trời tối, khi hàng trăm đèn lồng lụa thắp sáng đường phố và sông đầy đèn hoa đăng. Đi bộ phố cổ vào buổi sáng khi yên tĩnh, thăm cầu Nhật Bản và các hội quán, rồi quay lại lúc chạng vạng để xem đèn lồng và chợ đêm.",
          "Phố cổ có vé tham quan các di tích — kiểm tra giá hiện hành và vé gồm những gì trước khi đi. Thị trấn nhỏ và bằng phẳng, xe đạp là cách khám phá dễ chịu nhất: chiều đạp ra ruộng lúa và bãi biển gần đó, lúc phố cổ đông nhất.",
        ],
      },
      {
        headingEn: "Da Nang: beaches and the city between",
        headingVi: "Đà Nẵng: biển và thành phố ở giữa",
        paragraphsEn: [
          "Da Nang sits about 30 kilometres north of Hoi An — a 45-minute drive along the coast. Its My Khe Beach is one of Vietnam's best city beaches: wide, clean and good for swimming. The city itself has the Dragon Bridge, the Marble Mountains and a lively seafood scene, and it is the practical base if you fly in: Da Nang International Airport is right in the city.",
          "Most travellers split their stay: two nights in Hoi An for the old town and lanterns, one or two nights in Da Nang for the beach and the Marble Mountains, with Ba Na Hills as a day trip if the weather is clear. Check the Ba Na Hills cable car and ticket prices before you go — they change, and the hilltop can be foggy even on a sunny day in town.",
        ],
        paragraphsVi: [
          "Đà Nẵng nằm cách Hội An khoảng 30 km về phía bắc — 45 phút lái xe dọc bờ biển. Biển Mỹ Khê là một trong những bãi biển thành phố đẹp nhất Việt Nam: rộng, sạch, tắm tốt. Thành phố có cầu Rồng, Ngũ Hành Sơn và ẩm thực hải sản sôi động, và là điểm đến thực tế nếu bạn bay đến: sân bay quốc tế Đà Nẵng nằm ngay trong thành phố.",
          "Đa số du khách chia kỳ nghỉ: hai đêm ở Hội An cho phố cổ và đèn lồng, một hai đêm ở Đà Nẵng cho biển và Ngũ Hành Sơn, Bà Nà Hills là chuyến đi trong ngày nếu trời quang. Kiểm tra giá cáp treo và vé Bà Nà trước khi đi — giá có thể thay đổi, và trên đỉnh có thể sương mù ngay cả khi trong thành phố nắng.",
        ],
      },
      {
        headingEn: "Best time to go — and the rain",
        headingVi: "Thời điểm đẹp nhất — và mùa mưa",
        paragraphsEn: [
          "February to August is the driest window, with warm days and calm seas — the best time for the beach and for walking the old town. September brings the first rains, and October to November is the wettest period, when Hoi An's old town can flood. The floods are part of the town's character and the locals take them in stride, but they are not the best time for a first visit.",
          "The lantern festival happens on the full moon each month, when the old town turns off its electric lights and runs on lanterns alone. If your dates line up with a full moon, plan to be in Hoi An that evening — it is the town at its most magical.",
        ],
        paragraphsVi: [
          "Tháng 2 đến tháng 8 là khung khô nhất, ngày ấm, biển lặng — thời điểm tốt nhất để tắm biển và dạo phố cổ. Tháng 9 bắt đầu mưa, tháng 10 đến tháng 11 mưa nhiều nhất, phố cổ Hội An có thể ngập. Ngập lụt là một phần tính cách của thị trấn và người dân quen với nó, nhưng không phải thời điểm tốt nhất cho lần đầu đến.",
          "Lễ hội đèn lồng diễn ra vào rằm hằng tháng, khi phố cổ tắt đèn điện và chỉ dùng đèn lồng. Nếu lịch của bạn trùng rằm, hãy ở Hội An tối đó — đó là lúc thị trấn huyền ảo nhất.",
        ],
      },
    ],
    tipsEn: [
      "February to August is the best window; October to November is the wet season.",
      "Stay in Hoi An on a full-moon night for the lantern festival.",
      "Rent a bicycle — the old town, rice fields and beach are all an easy ride.",
      "Check Ba Na Hills and old-town ticket prices before you go; they change.",
      "Da Nang is 45 minutes away — split your stay between the two cities.",
    ],
    tipsVi: [
      "Tháng 2 đến tháng 8 là đẹp nhất; tháng 10 đến tháng 11 là mùa mưa.",
      "Ở lại Hội An vào đêm rằm để xem lễ hội đèn lồng.",
      "Thuê xe đạp — phố cổ, ruộng lúa và bãi biển đều đạp xe dễ dàng.",
      "Kiểm tra giá vé Bà Nà và vé phố cổ trước khi đi; giá có thể thay đổi.",
      "Đà Nẵng cách 45 phút — chia kỳ nghỉ giữa hai thành phố.",
    ],
    faq: [
      {
        qEn: "How many days for Hoi An and Da Nang?",
        qVi: "Đi Hội An – Đà Nẵng mấy ngày?",
        aEn: "Three to four days: two nights in Hoi An for the old town and lanterns, one or two nights in Da Nang for the beach and Marble Mountains. Add a day for Ba Na Hills.",
        aVi: "Ba đến bốn ngày: hai đêm ở Hội An cho phố cổ và đèn lồng, một hai đêm ở Đà Nẵng cho biển và Ngũ Hành Sơn. Thêm một ngày cho Bà Nà Hills.",
      },
      {
        qEn: "When is the rainy season?",
        qVi: "Mùa mưa vào lúc nào?",
        aEn: "October to November is the wettest, and Hoi An's old town can flood. February to August is the driest and best for beaches.",
        aVi: "Tháng 10 đến tháng 11 mưa nhiều nhất, phố cổ Hội An có thể ngập. Tháng 2 đến tháng 8 khô nhất và tốt nhất để tắm biển.",
      },
      {
        qEn: "How do I get from Da Nang to Hoi An?",
        qVi: "Đi từ Đà Nẵng đến Hội An thế nào?",
        aEn: "About 30 kilometres, a 45-minute drive along the coast. A private car is the easiest option, especially with luggage — ask the hotline for a quote.",
        aVi: "Khoảng 30 km, 45 phút lái xe dọc bờ biển. Xe riêng là cách dễ nhất, nhất là khi có hành lý — bạn nhắn hotline để báo giá.",
      },
    ],
    relatedProductIds: [],
  },
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guideTitle(g: Guide, locale: "en" | "vi"): string {
  return locale === "vi" ? g.titleVi : g.titleEn;
}

export function guideUrl(g: Guide, locale: "en" | "vi"): string {
  return `/${locale}/guides/${g.slug}`;
}
