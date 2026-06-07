export const products = [
  // ==========================================
  // کنسول های بازی
  // ==========================================
  {
    id: "p_2001",
    slug: "sony-playstation-5-slim-console",
    titleFa: "کنسول بازی سونی PlayStation 5 Slim",
    titleEn: "Sony PlayStation 5 Slim Console",
    categorySlug: "playstation-5-console",
    brand: "Sony",
    model: "PS5 Slim",
    badges: ["region_eu", "no_game"],
    createdAt: "2026-02-10T10:00:00Z",
    stats: { views: 15420, salesCount: 540 },
    stock: 11,
    stopped: false,
    price: 29500000,
    discount: 20,
    discountUntil: "2026-05-15T23:59:59",
    images: [
      "/assets/images/products/ps5-1.jpg",
      "/assets/images/products/ps5-2.jpg",
    ],
    sellers: [
      { sellerId: "s_01", sellerName: "گیم سنتر", warranty: "گارانتی ۱۸ ماهه" },
    ],
    rating: { score: 4.8, count: 312 },
    highlights: [
      "طراحی ۳۰ درصد کوچک‌تر نسبت به نسخه استاندارد",
      "حافظه داخلی ۱ ترابایت SSD",
      "پشتیبانی از رزولوشن 4K و نرخ ۱۲۰ فریم",
      "تکنولوژی Ray Tracing",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۰ روز مهلت تست و اصالت کالا", priceDelta: 0 },
      { id: "w2", label: "۱۲ ماه گارانتی تعویض و خدمات", priceDelta: 1200000 },
    ],
    descriptionHtml:
      "<p>کنسول پلی استیشن ۵ اسلیم جدیدترین بازطراحی سونی است که با ابعادی کوچک‌تر و وزن کمتر، همان قدرت پردازشی فوق‌العاده نسخه اصلی را ارائه می‌دهد. این کنسول به یک درایو نوری جداشونده مجهز شده و فضای ذخیره‌سازی آن به ۱ ترابایت ارتقا یافته است.</p><p>تجربه بازی‌های نسل نهمی با سرعت لود خیره‌کننده و کنترلر دوال‌سنس، لذتی دوچندان را برای گیمرها به ارمغان می‌آورد.</p>",
    specs: [
      { key: "پردازنده", value: "AMD Ryzen Zen 2" },
      { key: "پردازنده گرافیکی", value: "Ray Tracing Acceleration" },
      { key: "ظرفیت حافظه", value: "1TB SSD Custom" },
      { key: "خروجی تصویر", value: "4K 120Hz / 8K Support" },
    ],
    relatedProducts: ["p_3001", "p_4001", "p_2002"],
  },

  {
    id: "p_2002",
    slug: "microsoft-xbox-series-x-console",
    titleFa: "کنسول بازی Xbox Series X",
    titleEn: "Microsoft Xbox Series X",
    categorySlug: "xbox-console",
    brand: "Microsoft",
    model: "Series X",
    badges: ["region_us"],
    createdAt: "2026-01-18T10:00:00Z",
    stats: { views: 10200, salesCount: 420 },
    stock: 6,
    stopped: false,
    price: 27500000,
    images: ["/assets/images/products/xbox-series-x.jpg"],
    sellers: [
      {
        sellerId: "s_02",
        sellerName: "ایکس باکس استور",
        warranty: "تضمین اصالت",
      },
    ],
    highlights: [
      "قدرتمندترین کنسول جهان با ۱۲ ترافلاپس قدرت",
      "قابلیت Quick Resume برای جابه‌جایی سریع بین بازی‌ها",
      "پشتیبانی کامل از Xbox Game Pass",
      "درایو نوری 4K UHD Blu-ray",
    ],
    warrantyOptions: [
      { id: "w1", label: "اصالت کالا و ۷ روز مهلت تست", priceDelta: 0 },
      { id: "w2", label: "۱۸ ماه گارانتی جامع آروند", priceDelta: 1500000 },
    ],
    descriptionHtml:
      "<p>ایکس باکس سری ایکس پرچمدار مایکروسافت در نسل نهم است. این کنسول با تکیه بر معماری Velocity و پردازنده گرافیکی فوق‌العاده خود، بازی‌ها را در رزولوشن واقعی 4K و با جزئیات خیره‌کننده اجرا می‌کند.</p>",
    specs: [
      { key: "توان پردازشی", value: "12 TFLOPS" },
      { key: "حافظه رم", value: "16GB GDDR6" },
      { key: "تکنولوژی صدا", value: "Dolby Atmos / DTS:X" },
    ],
    relatedProducts: ["p_3003", "p_4002"],
  },

  {
    id: "p_2003",
    slug: "nintendo-switch-oled-console",
    titleFa: "کنسول Nintendo Switch OLED",
    titleEn: "Nintendo Switch OLED",
    categorySlug: "nintendo-switch-console",
    brand: "Nintendo",
    model: "Switch OLED",
    badges: ["asia_order"],
    createdAt: "2026-03-01T10:00:00Z",
    stats: { views: 8900, salesCount: 210 },
    stock: 0,
    stopped: false,
    price: 19900000,
    images: ["/assets/images/products/switch-oled.jpg"],
    sellers: [
      {
        sellerId: "s_03",
        sellerName: "فروشگاه مرکزی",
        warranty: "۷ روز ضمانت تست",
      },
    ],
    highlights: [
      "صفحه نمایش ۷ اینچی OLED با رنگ‌های زنده",
      "پایه نگهدارنده عریض و قابل تنظیم",
      "درگاه LAN داخلی در داک دستگاه",
      "۶۴ گیگابایت حافظه داخلی",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۰ روز ضمانت سلامت فیزیکی", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>نینتندو سوییچ OLED بهترین تجربه بازی دستی را ارائه می‌دهد. کنتراست بی‌نهایت صفحه نمایش OLED باعث می‌شود بازی‌های معروفی مثل زلدا و ماریو زیباتر از همیشه به نظر برسند.</p>",
    specs: [
      { key: "نوع صفحه نمایش", value: "7-inch OLED" },
      { key: "عمر باتری", value: "4.5 تا 9 ساعت" },
      { key: "رزولوشن دستی", value: "720p" },
    ],
    relatedProducts: ["p_4003"],
  },

  // ==========================================
  // لوازم جانبی
  // ==========================================
  {
    id: "p_3001",
    slug: "sony-dualsense-wireless-controller",
    titleFa: "دسته بازی Sony DualSense PS5",
    titleEn: "Sony DualSense Wireless Controller",
    categorySlug: "dualsense-controller",
    brand: "Sony",
    model: "DualSense",
    badges: ["made_in_japan"],
    createdAt: "2026-02-22T10:00:00Z",
    stats: { views: 7200, salesCount: 330 },
    stock: 2,
    stopped: false,
    price: 4500000,
    discount: 11,
    discountUntil: "2026-06-02T23:59:59",
    images: [
      "/assets/images/products/dualsense-1.jpg",
      "/assets/images/products/dualsense-2.jpg",
    ],
    sellers: [
      {
        sellerId: "s_04",
        sellerName: "پلی استیشن استور",
        warranty: "گارانتی ۶ ماهه",
      },
    ],
    rating: { score: 4.7, count: 140 },
    highlights: [
      "بازخورد لمسی (Haptic Feedback)",
      "تریگرهای تطبیق‌پذیر (Adaptive Triggers)",
      "میکروفون داخلی و جک ۳.۵ میلی‌متری",
      "سنسور حرکتی ۶ محوره",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۰ روز مهلت تست سلامت آنالوگ", priceDelta: 0 },
      { id: "w2", label: "۶ ماه ضمانت تعمیرات اختصاصی", priceDelta: 400000 },
    ],
    descriptionHtml:
      "<p>کنترلر دوال‌سنس فراتر از یک دسته معمولی است. با استفاده از سیستم هپتیک، شما لرزش‌های دقیق و متفاوتی را متناسب با اتفاقات درون بازی حس خواهید کرد.</p>",
    specs: [
      { key: "نوع اتصال", value: "Bluetooth / USB-C" },
      { key: "باتری", value: "1500 mAh" },
      { key: "وزن", value: "280 گرم" },
    ],
    relatedProducts: ["p_2001"],
  },

  {
    id: "p_3002",
    slug: "steelseries-arctis-7p-gaming-headset",
    titleFa: "هدست گیمینگ SteelSeries Arctis 7P",
    titleEn: "SteelSeries Arctis 7P Gaming Headset",
    categorySlug: "ps5-gaming-headsets",
    brand: "SteelSeries",
    model: "Arctis 7P+",
    badges: [],
    createdAt: "2026-01-05T10:00:00Z",
    stats: { views: 4100, salesCount: 120 },
    stock: 6,
    stopped: false,
    price: 7800000,
    images: ["/assets/images/products/arctis7p.jpg"],
    sellers: [
      { sellerId: "s_05", sellerName: "هدست شاپ", warranty: "گارانتی یک ساله" },
    ],
    highlights: [
      "طراحی اختصاصی برای صدای ۳ بعدی PS5",
      "اتصال بیسیم بدون تاخیر 2.4GHz",
      "باتری با شارژدهی ۳۰ ساعت",
      "میکروفون ClearCast با حذف نویز",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۸ ماه گارانتی تعویض شرکتی", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>استیل سریز Arctis 7P+ یکی از بهترین گزینه‌ها برای گیمرهای پلی استیشن است. این هدست با راحتی فوق‌العاده برای جلسات طولانی بازی طراحی شده است.</p>",
    specs: [
      { key: "نوع اتصال", value: "Wireless Dongle / Jack 3.5" },
      { key: "درایور", value: "40mm Neodymium" },
      { key: "پاسخ فرکانسی", value: "20–20000 Hz" },
    ],
    relatedProducts: ["p_2001", "p_3001"],
  },

  {
    id: "p_3003",
    slug: "seagate-2tb-xbox-expansion-card",
    titleFa: "کارت حافظه Seagate 1TB برای Xbox",
    titleEn: "Seagate 1TB Storage Expansion Card for Xbox",
    categorySlug: "xbox-storage-expansion",
    brand: "Seagate",
    model: "1TB Expansion",
    badges: [],
    createdAt: "2026-02-15T10:00:00Z",
    stats: { views: 2800, salesCount: 70 },
    stock: 15,
    stopped: false,
    price: 9900000,
    images: ["/assets/images/products/xbox-storage.jpg"],
    sellers: [
      {
        sellerId: "s_06",
        sellerName: "استوریج شاپ",
        warranty: "گارانتی ۱۲ ماهه",
      },
    ],
    highlights: [
      "تنها راه اجرای بازی‌های نسل نهم از حافظه خارجی",
      "عملکرد مشابه حافظه داخلی کنسول",
      "اتصال راحت Plug & Play",
      "طراحی کوچک و قابل حمل",
    ],
    warrantyOptions: [
      { id: "w1", label: "گارانتی ۲۴ ماهه معتبر", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>کارت حافظه سیگیت برای ایکس باکس سریز، ظرفیت کنسول شما را بدون افت سرعت افزایش می‌دهد. این تنها کارتی است که از معماری Velocity ایکس باکس پشتیبانی می‌کند.</p>",
    specs: [
      { key: "ظرفیت", value: "1TB" },
      { key: "رابط کنترلی", value: "PCIe Gen4 x2 NVMe" },
    ],
    relatedProducts: ["p_2002"],
  },

  // ==========================================
  // عناوین بازی
  // ==========================================
  {
    id: "p_4001",
    slug: "Resident-Evil-Requiem-ps5",
    titleFa: "Resident Evil Requiem برای PS5",
    titleEn: "Resident Evil Requiem PS5",
    categorySlug: "ps5-games",
    brand: "CAPCOM",
    model: "PS5 Physical Disc",
    badges: ["region_eu", "used"],
    createdAt: "2026-03-10T10:00:00Z",
    stats: { views: 6200, salesCount: 410 },
    stock: 5,
    stopped: false,
    price: 3200000,
    images: ["/assets/images/products/resident-evil-1.jpg"],
    sellers: [{ sellerId: "s_03", sellerName: "فروشگاه مرکزی" }],
    highlights: [
      "جدیدترین نسخه فرنچایز رزیدنت اویل",
      "بهبودهای گرافیکی مخصوص نسل نهم",
      "داستان ترسناک و درگیرکننده",
      "پشتیبانی از صدای ۳ بعدی",
    ],
    warrantyOptions: [
      { id: "w1", label: "ضمانت سلامت دیسک و کاور", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>رزیدنت اویل ریکوئیم تجربه‌ای جدید در ژانر وحشت و بقا است. نسخه فیزیکی ریجن ۲ اروپا با بهترین کیفیت چاپ کاور.</p>",
    specs: [
      { key: "ژانر", value: "Survival Horror" },
      { key: "رده سنی", value: "+18" },
      { key: "تعداد بازیکن", value: "1 نفر" },
    ],
    relatedProducts: ["p_2001", "p_4002"],
  },

  {
    id: "p_4002",
    slug: "halo-infinite-xbox-game",
    titleFa: "بازی Halo Infinite برای Xbox",
    titleEn: "Halo Infinite Xbox",
    categorySlug: "xbox-games",
    brand: "Microsoft",
    model: "Physical Disc",
    badges: ["region_us"],
    createdAt: "2026-02-01T10:00:00Z",
    stats: { views: 3100, salesCount: 150 },
    stock: 0,
    stopped: true,
    price: 2700000,
    images: ["/assets/images/products/halo-infinite.jpg"],
    sellers: [{ sellerId: "s_03", sellerName: "فروشگاه مرکزی" }],
    highlights: [
      "بزرگترین کمپین تاریخ Halo",
      "مولتی پلیر رایگان و هیجان انگیز",
      "بهینه شده برای Xbox Series X",
      "داستان حماسی مستر چیف",
    ],
    warrantyOptions: [],
    descriptionHtml:
      "<p>هیلو اینفینیت بازگشت پرقدرت مستر چیف است. دنیای باز این بازی آزادی عمل بی‌نظیری به گیمر می‌دهد.</p>",
    specs: [
      { key: "ژانر", value: "First Person Shooter" },
      { key: "سازنده", value: "343 Industries" },
    ],
    relatedProducts: ["p_2002"],
  },

  {
    id: "p_4003",
    slug: "zelda-tears-of-the-kingdom-switch",
    titleFa: "بازی Zelda Tears of the Kingdom",
    titleEn: "Zelda Tears of the Kingdom",
    categorySlug: "nintendo-switch-games",
    brand: "Nintendo",
    model: "Switch Disc",
    badges: ["region_eu"],
    createdAt: "2026-02-25T10:00:00Z",
    stats: { views: 5100, salesCount: 280 },
    stock: 4,
    stopped: false,
    price: 3400000,
    images: ["/assets/images/products/zelda-1.jpg"],
    sellers: [{ sellerId: "s_03", sellerName: "فروشگاه مرکزی" }],
    highlights: [
      "برنده جایزه بهترین بازی سال",
      "دنیای بی انتها روی زمین و آسمان",
      "سیستم ساخت و ساز خلاقانه",
      "بیش از ۱۰۰ ساعت محتوا",
    ],
    warrantyOptions: [],
    descriptionHtml:
      "<p>افسانه زلدا: اشک پادشاهی، شاهکاری است که مرزهای خلاقیت در بازی‌های ویدیویی را جابه‌جا کرده است.</p>",
    specs: [
      { key: "پلتفرم", value: "Nintendo Switch" },
      { key: "ژانر", value: "Action-Adventure" },
    ],
    relatedProducts: ["p_2003"],
  },

  // ==========================================
  // تجهیزات گیمینگ
  // ==========================================
  {
    id: "p_5001",
    slug: "asus-rog-strix-27-gaming-monitor",
    titleFa: "مانیتور گیمینگ ASUS ROG Strix 27 اینچ",
    titleEn: "ASUS ROG Strix 27 Gaming Monitor",
    categorySlug: "pc-gaming-monitors",
    brand: "Asus",
    model: "XG27AQ",
    badges: [],
    createdAt: "2026-01-10T10:00:00Z",
    stats: { views: 2200, salesCount: 60 },
    stock: 2,
    stopped: false,
    price: 26000000,
    images: ["/assets/images/products/rog-monitor.jpg"],
    sellers: [{ sellerId: "s_03", sellerName: "فروشگاه مرکزی" }],
    highlights: [
      "پنل Fast IPS با رزولوشن 2K",
      "نرخ بروزرسانی ۱۷۰ هرتز",
      "تکنولوژی G-Sync Compatible",
      "نورپردازی ASUS Aura Sync",
    ],
    warrantyOptions: [
      { id: "w1", label: "۳۶ ماه گارانتی الماس", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>مانیتور ROG Strix XG27AQ ترکیبی از سرعت و کیفیت تصویر است. این مانیتور با دقت رنگ بالا برای کارهای گرافیکی و گیمینگ حرفه‌ای ایده‌آل است.</p>",
    specs: [
      { key: "زمان پاسخگویی", value: "1ms (GTG)" },
      { key: "روشنایی", value: "400 cd/㎡" },
      { key: "درگاه ها", value: "HDMI, DisplayPort, USB" },
    ],
    relatedProducts: ["p_6001", "p_5002"],
  },

  {
    id: "p_5002",
    slug: "razer-deathadder-v3-gaming-mouse",
    titleFa: "ماوس گیمینگ Razer DeathAdder V3",
    titleEn: "Razer DeathAdder V3 Gaming Mouse",
    categorySlug: "gaming-mice",
    brand: "Razer",
    model: "DeathAdder V3",
    badges: ["made_in_japan"],
    createdAt: "2026-03-02T10:00:00Z",
    stats: { views: 3900, salesCount: 200 },
    stock: 14,
    stopped: false,
    price: 4200000,
    images: ["/assets/images/products/razer-mouse.jpg"],
    rating: { score: 3.6, count: 80 },
    highlights: [
      "وزن فوق‌سبک ۵۹ گرم",
      "سنسور نوری Focus Pro 30K",
      "سوییچ‌های نوری نسل سوم ریزر",
      "طراحی ارگونومیک حرفه‌ای",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۲ ماه گارانتی پانا", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>ماوس دث‌ادر وی ۳ انتخاب اول گیمرهای ورزش‌های الکترونیک (E-Sports) است. سرعت و دقت این ماوس در بازی‌های شوتر بی‌رقیب است.</p>",
    specs: [
      { key: "دقت (DPI)", value: "30000" },
      { key: "تعداد دکمه", value: "6" },
      { key: "نوع اتصال", value: "Wired - Speedflex Cable" },
    ],
    relatedProducts: ["p_5003", "p_5001"],
  },

  {
    id: "p_5003",
    slug: "logitech-g-pro-x-gaming-keyboard",
    titleFa: "کیبورد گیمینگ Logitech G Pro X",
    titleEn: "Logitech G Pro X Gaming Keyboard",
    categorySlug: "gaming-keyboards",
    brand: "Logitech",
    model: "G Pro X",
    badges: [],
    createdAt: "2026-02-05T10:00:00Z",
    stats: { views: 2100, salesCount: 75 },
    stock: 0,
    stopped: false,
    price: 7850000,
    images: ["/assets/images/products/logitech-keyboard.jpg"],
    highlights: [
      "سوییچ‌های مکانیکی قابل تعویض",
      "طراحی بدون بخش اعداد (TKL)",
      "نورپردازی Lightsync RGB",
      "کابل جداشونده micro-USB",
    ],
    warrantyOptions: [
      { id: "w1", label: "۱۸ ماه گارانتی مروارید", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>کیبورد لاجیتک جی پرو ایکس با قابلیت شخصی‌سازی سوییچ‌ها، به شما اجازه می‌دهد حس تایپ و بازی را طبق سلیقه خود تغییر دهید.</p>",
    specs: [
      { key: "نوع سوییچ", value: "GX Blue Clicky" },
      { key: "نرخ گزارش", value: "1ms" },
      { key: "جنس بدنه", value: "آلومینیوم و پلاستیک فشرده" },
    ],
    relatedProducts: ["p_5002"],
  },

  // ==========================================
  // کامپیوتر و قطعات
  // ==========================================
  {
    id: "p_6001",
    slug: "nvidia-rtx-5070-ti-gpu",
    titleFa: "کارت گرافیک NVIDIA RTX 5070 Ti",
    titleEn: "NVIDIA RTX 5070 Ti GPU",
    categorySlug: "graphic-cards-gpu",
    brand: "Nvidia",
    model: "Founders Edition",
    badges: [],
    createdAt: "2026-01-20T10:00:00Z",
    stats: { views: 4800, salesCount: 130 },
    stock: 9,
    stopped: false,
    price: 52000000,
    images: ["/assets/images/products/rtx5070ti.jpg"],
    highlights: [
      "معماری نسل جدید Blackwell",
      "۱۶ گیگابایت حافظه GDDR7",
      "پشتیبانی از DLSS 4.0",
      "بهترین عملکرد در رندرینگ 4K",
    ],
    warrantyOptions: [
      { id: "w1", label: "۳ سال گارانتی بین‌المللی", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>کارت گرافیک RTX 5070 Ti با معماری جدید بلک‌ول، جهشی بزرگ در توان پردازشی ایجاد کرده است. انتخابی عالی برای مانیتورهای High Refresh Rate.</p>",
    specs: [
      { key: "حافظه ویدیویی", value: "16GB GDDR7" },
      { key: "رابط حافظه", value: "256-bit" },
      { key: "توان پیشنهادی پاور", value: "750W" },
    ],
    relatedProducts: ["p_6002", "p_5001"],
  },

  {
    id: "p_6002",
    slug: "intel-core-i7-14700k-cpu",
    titleFa: "پردازنده Intel Core i7 14700K",
    titleEn: "Intel Core i7 14700K",
    categorySlug: "cpu-processors",
    brand: "Intel",
    model: "i7-14700K",
    badges: ["made_in_japan"],
    createdAt: "2026-03-05T10:00:00Z",
    stats: { views: 3300, salesCount: 95 },
    stock: 0,
    stopped: true,
    price: 28000000,
    images: ["/assets/images/products/i7cpu.jpg"],
    highlights: [
      "۲۰ هسته و ۲۸ رشته پردازشی",
      "فرکانس بوست تا ۵.۶ گیگاهرتز",
      "سازگار با سوکت LGA1700",
      "پشتیبانی از DDR5 و DDR4",
    ],
    warrantyOptions: [],
    descriptionHtml:
      "<p>پردازنده نسل ۱۴ اینتل مدل 14700K با افزایش تعداد هسته‌های کم‌مصرف، عملکردی خیره‌کننده در مالتی‌تسکینگ و گیمینگ دارد.</p>",
    specs: [
      { key: "تعداد هسته", value: "20 (8P + 12E)" },
      { key: "حافظه کش", value: "33MB Smart Cache" },
    ],
    relatedProducts: ["p_6001", "p_6003"],
  },

  {
    id: "p_6003",
    slug: "samsung-990-pro-1tb-ssd",
    titleFa: "SSD سامسونگ 990 Pro ظرفیت 1TB",
    titleEn: "Samsung 990 Pro 1TB SSD",
    categorySlug: "ssd-storage",
    brand: "Samsung",
    model: "990 Pro",
    badges: [],
    createdAt: "2026-02-12T10:00:00Z",
    stats: { views: 2600, salesCount: 110 },
    stock: 12,
    stopped: false,
    price: 8900000,
    images: ["/assets/images/products/ssd990.jpg"],
    highlights: [
      "سرعت خواندن تا ۷۴۵۰ مگابایت بر ثانیه",
      "رابط PCIe Gen 4.0 x4",
      "بهینه شده برای DirectStorage",
      "طول عمر ۱۲۰۰ ترابایت رایت (TBW)",
    ],
    warrantyOptions: [
      { id: "w1", label: "۵ سال گارانتی تعویض سام‌سرویس", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>سریع‌ترین حافظه SSD دنیا در کلاس PCIe 4.0. ایده آل برای کاهش زمان لودینگ بازی‌ها و تدوین ویدیوهای 8K.</p>",
    specs: [
      { key: "فرم فاکتور", value: "M.2 (2280)" },
      { key: "نوع فلش", value: "Samsung V-NAND 3-bit MLC" },
    ],
    relatedProducts: ["p_6002", "p_2001"],
  },

  // ==========================================
  // دیگر کالاها
  // ==========================================
  {
    id: "p_7001",
    slug: "funko-pop-iron-man-figure",
    titleFa: "فیگور Funko Pop مرد آهنی",
    titleEn: "Funko Pop Iron Man Figure",
    categorySlug: "funko-pop-figures",
    brand: "Funko",
    model: "Avengers Edition",
    badges: [],
    createdAt: "2026-02-18T10:00:00Z",
    stats: { views: 1400, salesCount: 60 },
    rating: { score: 4.8, count: 60 },
    stock: 2,
    stopped: false,
    price: 1200000,
    images: ["/assets/images/products/iron-man-funko.jpg"],
    highlights: [
      "فیگور کلکسیونی اصل فانکو پاپ",
      "ساخته شده از وینیل باکیفیت",
      "طراحی جذاب Bobble-Head",
      "ارتفاع حدود ۹ سانتی‌متر",
    ],
    warrantyOptions: [],
    descriptionHtml:
      "<p>فیگور اورجینال فانکو پاپ شخصیت آیرون‌من؛ گزینه‌ای عالی برای دکور میز گیمینگ و کلکسیونرهای مارول.</p>",
    specs: [
      { key: "جنس", value: "Vinyl" },
      { key: "سری", value: "Marvel Avengers" },
    ],
    relatedProducts: ["p_7002"],
  },

  {
    id: "p_7002",
    slug: "gaming-tshirt-playstation",
    titleFa: "تیشرت گیمینگ PlayStation",
    titleEn: "PlayStation Gaming T-shirt",
    categorySlug: "gaming-tshirts",
    brand: "Sony",
    model: "Classic Logo",
    badges: [],
    createdAt: "2026-03-08T10:00:00Z",
    stats: { views: 900, salesCount: 40 },
    stock: 5,
    stopped: false,
    price: 750000,
    images: ["/assets/images/products/ps-shirt.jpg"],
    highlights: [
      "پنبه ۱۰۰ درصد طبیعی",
      "چاپ سیلک با ماندگاری بالا",
      "ضد حساسیت و خنک",
      "طراحی رسمی پلی استیشن",
    ],
    warrantyOptions: [],
    descriptionHtml:
      "<p>تیشرت با طرح کلاسیک پلی استیشن، مناسب برای استفاده روزمره گیمرهای وفادار به برند سونی.</p>",
    specs: [
      { key: "سایز", value: "M, L, XL, XXL" },
      { key: "رنگ", value: "مشکی، طوسی" },
    ],
    relatedProducts: ["p_2001", "p_7003"],
  },

  {
    id: "p_7003",
    slug: "gaming-backpack-razer",
    titleFa: "کوله پشتی گیمینگ Razer",
    titleEn: "Razer Gaming Backpack",
    categorySlug: "bags-and-backpacks",
    brand: "Razer",
    model: "Rogue V3",
    badges: [],
    createdAt: "2026-01-30T10:00:00Z",
    stats: { views: 1200, salesCount: 55 },
    stock: 3,
    stopped: false,
    price: 3200000,
    images: ["/assets/images/products/razer-backpack.jpg"],
    highlights: [
      "پارچه ضد آب و ضد خش",
      "فضای اختصاصی برای لپ‌تاپ ۱۷ اینچی",
      "لایه داخلی ضد ضربه",
      "طراحی ارگونومیک بندها",
    ],
    warrantyOptions: [
      { id: "w1", label: "۶ ماه ضمانت دوخت و زیپ", priceDelta: 0 },
    ],
    descriptionHtml:
      "<p>کوله پشتی ریزر مدل روگ وی ۳، تمام تجهیزات گیمینگ شما را در برابر باران و ضربه محافظت می‌کند.</p>",
    specs: [
      { key: "حجم", value: "28 لیتر" },
      { key: "جنس", value: "Ballistic Nylon" },
    ],
    relatedProducts: ["p_5002", "p_3002"],
  },
];

// ==========================================
// نظرات محصولات (Reviews)
// ==========================================
export const productsReviews = [
  // نظرات PS5 Slim
  {
    id: "r_001",
    productId: "p_2001",
    author: "مهدی شرفپور",
    date: "1404/06/21",
    rating: 5,
    comment: "خیلی عالیه زمانی که من گرفتم قیمتش 1200 بود",
    helpful: 12,
  },
  {
    id: "r_002",
    productId: "p_2001",
    author: "سارا احمدی",
    date: "1404/08/15",
    rating: 4,
    comment:
      "کنسول فوق‌العاده‌ای هست ولی کمی گرون. گرافیک بازی‌ها واقعا چشم‌نوازه",
    helpful: 8,
  },
  {
    id: "r_003",
    productId: "p_2001",
    author: "امیرحسین کریمی",
    date: "1404/10/02",
    rating: 5,
    comment:
      "بهترین خرید سال. سرعت لود بازی‌ها باورنکردنیه و دسته دوال‌سنس یه تجربه جدیده",
    helpful: 15,
  },

  // نظرات Xbox Series X
  {
    id: "r_004",
    productId: "p_2002",
    author: "رضا محمدی",
    date: "1404/07/10",
    rating: 5,
    comment:
      "گیم پس ارزششو داره. کتابخونه بازی بی‌نهایت دارید با یه اشتراک ماهیانه",
    helpful: 20,
  },
  {
    id: "r_005",
    productId: "p_2002",
    author: "فاطمه نوری",
    date: "1404/09/28",
    rating: 4,
    comment: "کنسول قدرتمندیه ولی بازی‌های انحصاری کمتری نسبت به PS5 داره",
    helpful: 6,
  },

  // نظرات Nintendo Switch OLED
  {
    id: "r_006",
    productId: "p_2003",
    author: "علی رضایی",
    date: "1404/11/05",
    rating: 5,
    comment: "صفحه OLED فوق‌العاده زیباست. زلدا روی این صفحه یه چیز دیگه‌ست",
    helpful: 18,
  },

  // نظرات DualSense Controller
  {
    id: "r_007",
    productId: "p_3001",
    author: "پوریا امینی",
    date: "1404/08/20",
    rating: 5,
    comment:
      "بهترین دسته‌ای که تا حالا استفاده کردم. هپتیک فیدبک واقعا حس جدیدی میده",
    helpful: 25,
  },
  {
    id: "r_008",
    productId: "p_3001",
    author: "نگار حسینی",
    date: "1404/10/12",
    rating: 4,
    comment: "دسته عالیه ولی باتریش کمی ضعیفه. حدود 6-7 ساعت بیشتر دووم نمیاره",
    helpful: 10,
  },

  // نظرات SteelSeries Arctis 7P
  {
    id: "r_009",
    productId: "p_3002",
    author: "محمد جعفری",
    date: "1404/09/05",
    rating: 5,
    comment: "صدای ۳ بعدی PS5 با این هدست عالیه. میکروفونش هم کیفیت خوبی داره",
    helpful: 14,
  },

  // نظرات Resident Evil Requiem
  {
    id: "r_010",
    productId: "p_4001",
    author: "سینا مرادی",
    date: "1404/11/18",
    rating: 5,
    comment: "بهترین بازی ترسناک سال. داستانش فوق‌العاده و گرافیکش خیره‌کننده",
    helpful: 30,
  },
  {
    id: "r_011",
    productId: "p_4001",
    author: "مریم صادقی",
    date: "1404/12/01",
    rating: 4,
    comment:
      "بازی خوبیه ولی خیلی ترسناکه. برای کسایی که دل قوی ندارن توصیه نمی‌کنم",
    helpful: 8,
  },

  // نظرات Zelda Tears of the Kingdom
  {
    id: "r_012",
    productId: "p_4003",
    author: "حسین باقری",
    date: "1404/10/25",
    rating: 5,
    comment:
      "شاهکار مطلق. بیش از ۱۵۰ ساعت بازی کردم و هنوز کارای جدید پیدا می‌کنم",
    helpful: 42,
  },

  // نظرات ASUS ROG Monitor
  {
    id: "r_013",
    productId: "p_5001",
    author: "آرمین کاظمی",
    date: "1404/08/30",
    rating: 5,
    comment:
      "مانیتور بی‌نقص. رنگ‌ها واقعی و ۱۷۰ هرتزش برای بازی‌های رقابتی عالیه",
    helpful: 16,
  },

  // نظرات Razer DeathAdder V3
  {
    id: "r_014",
    productId: "p_5002",
    author: "سپهر رحیمی",
    date: "1404/11/10",
    rating: 5,
    comment: "سبک‌ترین ماوسی که استفاده کردم. برای CS و Valorant عالیه",
    helpful: 22,
  },
  {
    id: "r_015",
    productId: "p_5002",
    author: "نیلوفر احمدی",
    date: "1404/12/15",
    rating: 4,
    comment: "ماوس خوبیه ولی برای دست‌های کوچیک کمی بزرگه",
    helpful: 5,
  },

  // نظرات NVIDIA RTX 5070 Ti
  {
    id: "r_016",
    productId: "p_6001",
    author: "بهزاد موسوی",
    date: "1404/09/18",
    rating: 5,
    comment: "هیولای واقعی. همه بازی‌ها رو با ۴K و بیش از ۱۰۰ فریم اجرا می‌کنه",
    helpful: 35,
  },

  // نظرات Samsung 990 Pro SSD
  {
    id: "r_017",
    productId: "p_6003",
    author: "مهران صفری",
    date: "1404/10/20",
    rating: 5,
    comment: "سرعتش باورنکردنیه. ویندوز تو ۵ ثانیه بوت میشه",
    helpful: 28,
  },

  // نظرات Razer Gaming Backpack
  {
    id: "r_018",
    productId: "p_7003",
    author: "شایان نظری",
    date: "1404/11/28",
    rating: 4,
    comment: "کیفیت ساخت عالیه و جا برای همه چیز داره. فقط کمی سنگینه",
    helpful: 7,
  },
];

// ==========================================
// پرسش و پاسخ محصولات (Q&A)
// ==========================================
export const productsQA = [
  // پرسش و پاسخ PS5 Slim
  {
    id: "qa_001",
    productId: "p_2001",
    question: {
      author: "احمد رضایی",
      date: "1404/12/05",
      text: "آیا این کنسول با بازی‌های PS4 سازگاره؟",
    },
    answer: {
      author: "گیم سنتر (فروشنده)",
      date: "1404/12/05",
      text: "بله، PS5 Slim با اکثر بازی‌های PS4 سازگاری کامل داره و حتی عملکرد بهتری نسبت به PS4 ارائه می‌ده",
    },
    helpful: 45,
  },
  {
    id: "qa_002",
    productId: "p_2001",
    question: {
      author: "زهرا محمدی",
      date: "1404/12/10",
      text: "درایو نوری داره یا باید جداگانه بخرم؟",
    },
    answer: {
      author: "مهدی کاربر",
      date: "1404/12/10",
      text: "این مدل Slim با درایو نوری ارائه میشه. نسخه دیجیتال جداست",
    },
    helpful: 32,
  },

  // پرسش و پاسخ Xbox Series X
  {
    id: "qa_003",
    productId: "p_2002",
    question: {
      author: "کامران صادقی",
      date: "1404/11/20",
      text: "گیم پس چقدر هزینه داره و چطوری فعالش کنم؟",
    },
    answer: {
      author: "ایکس باکس استور (فروشنده)",
      date: "1404/11/20",
      text: "گیم پس Ultimate حدود ۱۵ دلار در ماهه. می‌تونید از طریق فروشگاه ایکس باکس یا سایت مایکروسافت خریداری کنید",
    },
    helpful: 28,
  },

  // پرسش و پاسخ Nintendo Switch OLED
  {
    id: "qa_004",
    productId: "p_2003",
    question: {
      author: "سحر امینی",
      date: "1404/12/18",
      text: "تفاوت این مدل با Switch معمولی چیه؟",
    },
    answer: {
      author: "فروشگاه مرکزی (فروشنده)",
      date: "1404/12/18",
      text: "صفحه نمایش بزرگتر و OLED، حافظه ۶۴ گیگ (دو برابر)، پایه بهتر و اسپیکرهای قوی‌تر. سخت‌افزار داخلی یکسانه",
    },
    helpful: 38,
  },

  // پرسش و پاسخ DualSense Controller
  {
    id: "qa_005",
    productId: "p_3001",
    question: {
      author: "رامین حسینی",
      date: "1404/11/15",
      text: "آیا با PC هم کار می‌کنه؟",
    },
    answer: {
      author: "علی کاربر",
      date: "1404/11/15",
      text: "بله، از طریق بلوتوث یا کابل USB-C به PC وصل میشه. Steam هم پشتیبانی کاملی داره",
    },
    helpful: 52,
  },
  {
    id: "qa_006",
    productId: "p_3001",
    question: {
      author: "نازنین مرادی",
      date: "1404/12/20",
      text: "باتریش چقدر دووم میاره؟",
    },
    answer: {
      author: "پلی استیشن استور (فروشنده)",
      date: "1404/12/20",
      text: "بسته به استفاده از ویژگی‌های هپتیک، بین ۵ تا ۸ ساعت. با خاموش کردن هپتیک می‌تونید تا ۱۰ ساعت هم برسونید",
    },
    helpful: 24,
  },

  // پرسش و پاسخ SteelSeries Arctis 7P
  {
    id: "qa_007",
    productId: "p_3002",
    question: {
      author: "پویا جعفری",
      date: "1404/10/30",
      text: "با Xbox هم کار می‌کنه یا فقط PS5؟",
    },
    answer: {
      author: "هدست شاپ (فروشنده)",
      date: "1404/10/30",
      text: "بله، با Xbox، PC، Nintendo Switch و حتی موبایل هم سازگاره. فقط دانگل USB رو وصل کنید",
    },
    helpful: 19,
  },

  // پرسش و پاسخ Seagate Xbox Expansion
  {
    id: "qa_008",
    productId: "p_3003",
    question: {
      author: "سامان باقری",
      date: "1404/12/01",
      text: "چرا قیمتش از SSD های معمولی بیشتره؟",
    },
    answer: {
      author: "استوریج شاپ (فروشنده)",
      date: "1404/12/01",
      text: "چون این کارت از معماری اختصاصی Velocity ایکس باکس استفاده می‌کنه و تنها راه اجرای بازی‌های نسل نهم از حافظه خارجیه",
    },
    helpful: 15,
  },

  // پرسش و پاسخ Resident Evil Requiem
  {
    id: "qa_009",
    productId: "p_4001",
    question: {
      author: "مهسا کریمی",
      date: "1404/12/22",
      text: "برای کسی که رزیدنت اویل قبلی رو بازی نکرده مناسبه؟",
    },
    answer: {
      author: "سینا کاربر",
      date: "1404/12/22",
      text: "بله، داستانش مستقله. البته اگر قسمت‌های قبلی رو بازی کرده باشید لذت بیشتری می‌برید",
    },
    helpful: 21,
  },

  // پرسش و پاسخ Zelda Tears of the Kingdom
  {
    id: "qa_010",
    productId: "p_4003",
    question: {
      author: "امیر نوری",
      date: "1404/11/08",
      text: "باید Breath of the Wild رو بازی کرده باشم؟",
    },
    answer: {
      author: "فروشگاه مرکزی (فروشنده)",
      date: "1404/11/08",
      text: "توصیه می‌کنم اول BotW رو بازی کنید چون داستان ادامه داره، ولی الزامی نیست",
    },
    helpful: 34,
  },

  // پرسش و پاسخ ASUS ROG Monitor
  {
    id: "qa_011",
    productId: "p_5001",
    question: {
      author: "بهنام رحیمی",
      date: "1404/09/12",
      text: "با کارت گرافیک AMD هم G-Sync کار می‌کنه؟",
    },
    answer: {
      author: "فروشگاه مرکزی (فروشنده)",
      date: "1404/09/12",
      text: "بله، این مانیتور G-Sync Compatible هست که با FreeSync AMD هم سازگاره",
    },
    helpful: 27,
  },

  // پرسش و پاسخ Razer DeathAdder V3
  {
    id: "qa_012",
    productId: "p_5002",
    question: {
      author: "محمدرضا صفری",
      date: "1404/12/25",
      text: "برای دست چپ‌ها مناسبه؟",
    },
    answer: {
      author: "رضا کاربر",
      date: "1404/12/25",
      text: "متاسفانه نه، این ماوس طراحی ارگونومیک برای دست راست داره",
    },
    helpful: 11,
  },

  // پرسش و پاسخ Logitech G Pro X Keyboard
  {
    id: "qa_013",
    productId: "p_5003",
    question: {
      author: "سارا احمدی",
      date: "1404/10/15",
      text: "سوییچ‌ها چقدر راحت عوض میشن؟",
    },
    answer: {
      author: "مهران کاربر",
      date: "1404/10/15",
      text: "خیلی راحت. با ابزاری که توی جعبه هست می‌تونید بدون هیچ مهارت فنی سوییچ‌ها رو عوض کنید",
    },
    helpful: 18,
  },

  // پرسش و پاسخ NVIDIA RTX 5070 Ti
  {
    id: "qa_014",
    productId: "p_6001",
    question: {
      author: "کیوان موسوی",
      date: "1404/10/05",
      text: "برای رندرینگ و کارهای ۳D مناسبه؟",
    },
    answer: {
      author: "فروشگاه مرکزی (فروشنده)",
      date: "1404/10/05",
      text: "بله، با ۱۶ گیگ VRAM و هسته‌های RT و Tensor قدرتمند، برای Blender و Maya عالیه",
    },
    helpful: 31,
  },

  // پرسش و پاسخ Samsung 990 Pro SSD
  {
    id: "qa_015",
    productId: "p_6003",
    question: {
      author: "فرهاد کاظمی",
      date: "1404/11/22",
      text: "برای PS5 مناسبه؟",
    },
    answer: {
      author: "علی کاربر",
      date: "1404/11/22",
      text: "بله، سرعتش بالاتر از حداقل مورد نیاز PS5 هست. فقط یه هیت‌سینک بهش اضافه کنید",
    },
    helpful: 40,
  },

  // پرسش و پاسخ Funko Pop Iron Man
  {
    id: "qa_016",
    productId: "p_7001",
    question: {
      author: "نیما حسینی",
      date: "1404/12/12",
      text: "اصل فانکو هست یا کپی؟",
    },
    answer: {
      author: "فروشگاه مرکزی (فروشنده)",
      date: "1404/12/12",
      text: "کاملا اورجینال و با هولوگرام اصالت فانکو",
    },
    helpful: 9,
  },

  // پرسش و پاسخ Razer Gaming Backpack
  {
    id: "qa_017",
    productId: "p_7003",
    question: {
      author: "پارسا رضایی",
      date: "1404/12/28",
      text: "لپ‌تاپ ۱۷ اینچی MSI توش جا میشه؟",
    },
    answer: {
      author: "شایان کاربر",
      date: "1404/12/28",
      text: "بله، من خودم MSI GE76 دارم و راحت جا میشه. فضای اضافی هم برای ماوس و شارژر داره",
    },
    helpful: 13,
  },
];
