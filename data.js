/* ==========================================================================
   ALSHAL (الشال) - Product Catalog & Dataset Store
   Footwear: كوتشي, أحذية, شباشب, صنادل
   Bags: شنط خروج حريمي, شنط يد, شنط كتف, شنط مدارس, شنط ظهر, شنط سفر
   ========================================================================== */

export const BRAND_INFO = {
  nameAr: "الشال",
  nameEn: "ALSHAL",
  tagline: "خطوتك.. ستايلك.",
  description: "في الشال، بنهتم إن كل قطعة تجمع بين الراحة، الجودة والستايل عشان تكون مناسبة ليومك وكل مشاويرك.",
  contact: {
    phone: "+20 100 123 4567",
    whatsapp: "+20 100 123 4567",
    email: "support@alshalbrand.com",
    address: "القاهرة، مصر"
  }
};

export const CATEGORIES_LIST = [
  { id: "all", name: "كل المنتجات" },
  { id: "footwear", name: "الأحذية والكوتشي", type: "footwear" },
  { id: "sneakers", name: "كوتشي", type: "footwear" },
  { id: "shoes", name: "أحذية", type: "footwear" },
  { id: "slippers", name: "شباشب", type: "footwear" },
  { id: "sandals", name: "صنادل", type: "footwear" },
  { id: "women-bags", name: "شنط حريمي", type: "bags" },
  { id: "school-bags", name: "شنط مدارس", type: "bags" },
  { id: "backpacks", name: "شنط ظهر", type: "bags" },
  { id: "travel-bags", name: "شنط سفر", type: "bags" }
];

export const CATEGORIES_DATA = [
  {
    id: "footwear",
    title: "أحذية وكوتشي",
    subtitle: "ستايل يومي.. بخطوة مختلفة.",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
    badge: "الأكثر طلباً"
  },
  {
    id: "slippers",
    title: "شباشب وصنادل",
    subtitle: "راحة وأناقة في كل خطوة.",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
    badge: "راحة فائقة"
  },
  {
    id: "women-bags",
    title: "شنط حريمي",
    subtitle: "تفاصيل تكمل إطلالتك.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800",
    badge: "تشكيلة جديدة"
  },
  {
    id: "school-bags",
    title: "شنط مدارس",
    subtitle: "عملية.. قوية.. مناسبة لكل يوم.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800",
    badge: "عالية التحمل"
  },
  {
    id: "travel-bags",
    title: "شنط سفر",
    subtitle: "جاهز لكل مشوار.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
    badge: "مساحة واسعة"
  },
  {
    id: "backpacks",
    title: "شنط ظهر",
    subtitle: "ستايل عملي لكل يوم.",
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=800",
    badge: "تصميم عصري"
  }
];

export const PRODUCTS_DATA = [
  // ---------------- FOOTWEAR: SNEAKERS (كوتشي) ----------------
  {
    id: "alshal-motion-runner",
    name: "الشال Motion Runner",
    category: "sneakers",
    categoryAr: "كوتشي",
    type: "footwear",
    price: 2499,
    oldPrice: 2899,
    discount: 14,
    rating: 4.9,
    reviews: 42,
    stock: 15,
    featured: true,
    bestSeller: true,
    badge: "الأكثر مبيعاً",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أبيض ناصع", hex: "#FFFFFF" },
      { name: "رمادي أسفلتي", hex: "#666666" },
      { name: "أسود كلاسيك", hex: "#111111" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description: "كوتشي عصري مزود بنعل مريح لامتصاص الصدمات أثناء المشي والحركة اليومية. خامات تنفسية عالية الجودة تضمن الجفاف والراحة طوال اليوم.",
    specs: {
      material: "أقمشة تنفسية عصرية + أجزاء من السويد",
      sole: "نعل مطاطي خفيف مضاد للانزلاق",
      weight: "320 جرام",
      comfort: "تبطين فوم مزدوج لحماية كعب القدم"
    }
  },
  {
    id: "alshal-urban-street",
    name: "الشال Urban Street",
    category: "sneakers",
    categoryAr: "كوتشي",
    type: "footwear",
    price: 2199,
    oldPrice: 2499,
    discount: 12,
    rating: 4.8,
    reviews: 36,
    stock: 20,
    featured: true,
    bestSeller: false,
    badge: "جديد",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أسود / ذهبي", hex: "#1A1A1A" },
      { name: "أبيض / بيج", hex: "#E5E0D8" }
    ],
    sizes: ["41", "42", "43", "44", "45"],
    description: "تصميم ستريت وير جريء يناسب الجامعة والمشاوير اليومية. راحة متكاملة طوال اليوم ومظهر جذاب يواكب أحدث صيحات الموضة.",
    specs: {
      material: "جلد صناعي فاخر مقوى",
      sole: "نعل عالي المتانة مطاطي",
      weight: "380 جرام",
      comfort: "وسادة قدم طبية قابلة للإزالة"
    }
  },
  {
    id: "alshal-cloud-fly",
    name: "الشال Cloud Fly",
    category: "sneakers",
    categoryAr: "كوتشي",
    type: "footwear",
    price: 1899,
    oldPrice: 2199,
    discount: 13,
    rating: 4.7,
    reviews: 29,
    stock: 12,
    featured: true,
    bestSeller: false,
    badge: "خصم حصري",
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "رمادي فاتح", hex: "#CCCCCC" },
      { name: "كحلي داكن", hex: "#1B2A4A" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    description: "حذاء بخاصية الفوم المريح جداً يعطيك إحساساً بالمشي على السحاب. مثالي للمشي لمسافات طويلة والتمارين الخفيفة.",
    specs: {
      material: "نسيج شبكي فائق التهوية",
      sole: "إيفا خفيف وممتص للصدمات",
      weight: "260 جرام",
      comfort: "تقنية CloudFoam لتوزيع الوزن"
    }
  },

  // ---------------- FOOTWEAR: SHOES (أحذية) ----------------
  {
    id: "alshal-classic-derby",
    name: "الشال Classic Derby",
    category: "shoes",
    categoryAr: "أحذية",
    type: "footwear",
    price: 2799,
    oldPrice: 3200,
    discount: 12,
    rating: 4.9,
    reviews: 18,
    stock: 8,
    featured: false,
    bestSeller: true,
    badge: "جلد طبيعي 100%",
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "بني دافئ", hex: "#653818" },
      { name: "أسود كلاسيك", hex: "#111111" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    description: "حذاء كلاسيكي فاخر مصمم من أيدي أمهر الحرفيين المصريين بجلد طبيعي فاخر يمنحك الهيبة والأناقة في جميع المناسبات الرسمية والعمل.",
    specs: {
      material: "جلد طبيعي طبيعي 100%",
      sole: "نعل جلد طبيعي مقوى بمطاط",
      weight: "440 جرام",
      comfort: "بطانة داخلية طبيعية تمنع التعرق"
    }
  },
  {
    id: "alshal-casual-loafer",
    name: "الشال Casual Loafer",
    category: "shoes",
    categoryAr: "أحذية",
    type: "footwear",
    price: 2299,
    oldPrice: 2599,
    discount: 11,
    rating: 4.8,
    reviews: 24,
    stock: 14,
    featured: false,
    bestSeller: false,
    badge: "راحة يومية",
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "هافان / بيج", hex: "#A67C52" },
      { name: "زيتي داكن", hex: "#2E3B2B" }
    ],
    sizes: ["41", "42", "43", "44"],
    description: "حذاء لوفر كاجوال بدون أربطة وسهل الارتداء. يجمع بين مرونة الحذاء الرياضي وشياكة الحذاء الكلاسيكي.",
    specs: {
      material: "جلد شمواه طبيعي مريح",
      sole: "نعل مطاطي مرن ورقيق",
      weight: "310 جرام",
      comfort: "فرش طبي مريح جداً"
    }
  },

  // ---------------- FOOTWEAR: SLIPPERS (شباشب) ----------------
  {
    id: "alshal-comfort-slide",
    name: "الشال Comfort Slide",
    category: "slippers",
    categoryAr: "شباشب",
    type: "footwear",
    price: 1299,
    oldPrice: 1599,
    discount: 18,
    rating: 4.9,
    reviews: 54,
    stock: 25,
    featured: true,
    bestSeller: true,
    badge: "جلد طبيعي",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "بني جملي", hex: "#C59B27" },
      { name: "أسود ملائكي", hex: "#1C1C1C" }
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    description: "شبشب جلد طبيعي بتصميم أنيق ونعل طبي مريح جداً للاستخدام الصيفي واليومي في البيت والشارع.",
    specs: {
      material: "جلد طبيعي معالَج ضد المياه",
      sole: "نعل طبي إيفا مضاد للانزلاق",
      weight: "210 جرام",
      comfort: "توسيد طبي يقلل إجهاد القدمين"
    }
  },
  {
    id: "alshal-royal-leather-slide",
    name: "الشال Royal Slide",
    category: "slippers",
    categoryAr: "شباشب",
    type: "footwear",
    price: 1499,
    oldPrice: 1799,
    discount: 16,
    rating: 4.8,
    reviews: 32,
    stock: 18,
    featured: false,
    bestSeller: true,
    badge: "الأكثر راحة",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أسود كلاسيك", hex: "#111111" },
      { name: "هافان", hex: "#A67C52" }
    ],
    sizes: ["41", "42", "43", "44"],
    description: "شبشب جلد راقي جداً بفتحة إبهام مميزة، يوفر دعم متكامل لأسفل القدم وراحة تامة طوال اليوم.",
    specs: {
      material: "جلد طبيعي ممتاذ",
      sole: "نعل طبي سميك",
      weight: "230 جرام",
      comfort: "تبطين كامل لراحة الكعب"
    }
  },

  // ---------------- FOOTWEAR: SANDALS (صنادل) ----------------
  {
    id: "alshal-roman-sandal",
    name: "الشال Roman Sandal",
    category: "sandals",
    categoryAr: "صنادل",
    type: "footwear",
    price: 1499,
    oldPrice: 1799,
    discount: 16,
    rating: 4.7,
    reviews: 31,
    stock: 18,
    featured: false,
    bestSeller: false,
    badge: "تصميم عصري",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "بني محروق", hex: "#4A2E19" },
      { name: "زيتوني", hex: "#556B2F" }
    ],
    sizes: ["41", "42", "43", "44"],
    description: "صندل بحزام خلفي وقفل تعديل مريح جداً للصيف والمصايف ورحلات البحر والتمشية.",
    specs: {
      material: "أحزمة جلدية عريضة متينة",
      sole: "نعل مطاطي مضلع ثابث",
      weight: "280 جرام",
      comfort: "حزام خلفي مبطن لمنع الاحتكاك"
    }
  },
  {
    id: "alshal-summer-breeze-sandal",
    name: "الشال Summer Breeze",
    category: "sandals",
    categoryAr: "صنادل",
    type: "footwear",
    price: 1399,
    oldPrice: 1699,
    discount: 17,
    rating: 4.8,
    reviews: 21,
    stock: 14,
    featured: true,
    bestSeller: false,
    badge: "صيفي مريح",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "بيج عاجي", hex: "#E5E0D8" },
      { name: "أسود", hex: "#111111" }
    ],
    sizes: ["40", "41", "42", "43", "44"],
    description: "صندل صيفي خفيف الوزن بأشرطة مزدوجة ناعمة وقابلة للتعديل تناسب الحركة اليومية السريعة.",
    specs: {
      material: "جلد ناعم مرن",
      sole: "نعل خفيف مقاوم للانزلاق",
      weight: "240 جرام",
      comfort: "وسادة قدم خفيفة لامتصاص الصدمات"
    }
  },

  // ---------------- BAGS: WOMEN'S BAGS (شنط حريمي / خروج / يد / كتف) ----------------
  {
    id: "alshal-luxe-tote-bag",
    name: "الشال Luxe Tote Bag",
    category: "women-bags",
    categoryAr: "شنط حريمي",
    type: "bags",
    price: 3299,
    oldPrice: 3799,
    discount: 13,
    rating: 5.0,
    reviews: 68,
    stock: 10,
    featured: true,
    bestSeller: true,
    badge: "VIP Collection",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "بيج عاجي", hex: "#F5F0E6" },
      { name: "أسود ملكي", hex: "#111111" },
      { name: "هافان راقي", hex: "#B87333" }
    ],
    sizes: [],
    description: "حقيبة يد حريمي فاخرة مصنوعة من أفضل الخامات الجلدية المعالجة، تضمن لك مساحة واسعة لتنظيم جميع احتياجاتك اليومية بأسلوب مفعم بالأنوثة والفخامة.",
    specs: {
      material: "جلد فاخر مقاوم للخدش والماء",
      dimensions: "38 سم × 28 سم × 14 سم",
      capacity: "16 لتر",
      compartments: "2 جيب رئيسي + جيب بسوستة + جيب للموبايل"
    }
  },
  {
    id: "alshal-chic-shoulder",
    name: "الشال Chic Shoulder Bag",
    category: "women-bags",
    categoryAr: "شنط حريمي",
    type: "bags",
    price: 2599,
    oldPrice: 2999,
    discount: 13,
    rating: 4.9,
    reviews: 38,
    stock: 14,
    featured: true,
    bestSeller: false,
    badge: "الأكثر أناقة",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أوف وايت", hex: "#FAF8F5" },
      { name: "وردي ناعم", hex: "#E8C5C8" }
    ],
    sizes: [],
    description: "شنطة كتف أنيقة بسلسلة ذهبية وتصميم فريد يكمل إطلالتك في السهرات والخروجات المميزة.",
    specs: {
      material: "جلد منقوش بارز ناعم",
      dimensions: "26 سم × 18 سم × 8 سم",
      capacity: "8 لتر",
      compartments: "جيب رئيسي + قفل مغناطيسي ذهبي"
    }
  },
  {
    id: "alshal-everyday-crossbody",
    name: "الشال Everyday Crossbody",
    category: "women-bags",
    categoryAr: "شنط حريمي",
    type: "bags",
    price: 1899,
    oldPrice: 2199,
    discount: 13,
    rating: 4.8,
    reviews: 45,
    stock: 22,
    featured: false,
    bestSeller: true,
    badge: "عملية جداً",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أسود", hex: "#111111" },
      { name: "بني", hex: "#795548" },
      { name: "زيتي", hex: "#4E5D4E" }
    ],
    sizes: [],
    description: "حقيبة خروج كروس خفيفة الوزن ومريحة للحركة اليومية السريعة والجامعة والتسوق.",
    specs: {
      material: "جلد خفيف الوزن عالي التحمل",
      dimensions: "22 سم × 16 سم × 7 سم",
      capacity: "5 لتر",
      compartments: "3 جيوب تنظيمية بسوستة"
    }
  },

  // ---------------- BAGS: SCHOOL BAGS (شنط مدارس) ----------------
  {
    id: "alshal-school-pro-backpack",
    name: "الشال School Pro",
    category: "school-bags",
    categoryAr: "شنط مدارس",
    type: "bags",
    price: 1799,
    oldPrice: 2099,
    discount: 14,
    rating: 4.9,
    reviews: 52,
    stock: 30,
    featured: true,
    bestSeller: true,
    badge: "مبطنة للظهر",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "كحلي / رمادي", hex: "#1C2D42" },
      { name: "أسود ملائم", hex: "#181818" }
    ],
    sizes: [],
    description: "شنطة ظهر مدرسية مريحة جداً مبطنة بتبطين طبي لحماية ظهر الطالب من الثقل. مجهزة بجيب خاص للابتوب والكتب الدراسية.",
    specs: {
      material: "قماش أوكسفورد 600D مقاوم للماء",
      dimensions: "44 سم × 32 سم × 18 سم",
      capacity: "25 لتر",
      compartments: "4 جيوب خارجية + جيب لاب توب 15.6 بوصة + جيب للزجاجة"
    }
  },
  {
    id: "alshal-campus-lite-school",
    name: "الشال Campus Lite",
    category: "school-bags",
    categoryAr: "شنط مدارس",
    type: "bags",
    price: 1599,
    oldPrice: 1899,
    discount: 15,
    rating: 4.8,
    reviews: 28,
    stock: 20,
    featured: false,
    bestSeller: false,
    badge: "خفيفة وعملية",
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "أسود", hex: "#111111" },
      { name: "أحمر عنابي", hex: "#800020" }
    ],
    sizes: [],
    description: "شنطة مدرسية خفيفة الوزن ومضادة للمياه لتتحمل حركة اليوم الدراسي والأنشطة المختلفة.",
    specs: {
      material: "بوليستر مقوى ضد القطع والماء",
      dimensions: "40 سم × 30 سم × 16 سم",
      capacity: "20 لتر",
      compartments: "3 جيوب واسعة بجرارات قوية"
    }
  },

  // ---------------- BAGS: BACKPACKS (شنط ظهر) ----------------
  {
    id: "alshal-urban-backpack",
    name: "الشال Urban Backpack",
    category: "backpacks",
    categoryAr: "شنط ظهر",
    type: "bags",
    price: 1999,
    oldPrice: 2299,
    discount: 13,
    rating: 4.8,
    reviews: 33,
    stock: 16,
    featured: false,
    bestSeller: false,
    badge: "للعمل والجامعة",
    image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "رمادي معدني", hex: "#4F5D65" },
      { name: "أسود مينيمال", hex: "#111111" }
    ],
    sizes: [],
    description: "شنطة ظهر مودرن بتصميم عصري يناسب اللابتوب وأدوات العمل والجامعة مع منفذ شحن USB خارجي.",
    specs: {
      material: "قماش عالي الجودة مضاد للخدش",
      dimensions: "42 سم × 30 سم × 15 سم",
      capacity: "20 لتر",
      compartments: "جيب حماية لاب توب + منفذ شحن USB + جيوب سرية"
    }
  },

  // ---------------- BAGS: TRAVEL BAGS (شنط سفر) ----------------
  {
    id: "alshal-travel-max-duffle",
    name: "الشال Travel Max",
    category: "travel-bags",
    categoryAr: "شنط سفر",
    type: "bags",
    price: 3899,
    oldPrice: 4499,
    discount: 13,
    rating: 4.9,
    reviews: 41,
    stock: 9,
    featured: true,
    bestSeller: true,
    badge: "سعة ضخمة 50 لتر",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "جلد بني فاخر", hex: "#5C3A21" },
      { name: "أسود سفاري", hex: "#1A1A1A" }
    ],
    sizes: [],
    description: "شنطة سفر دافل واسعة وقوية جداً مصممة خصيصاً للسفريات السريعة، المصايف، والرحلات الخارجية مع جيب خاص منفصل للأحذية.",
    specs: {
      material: "جلد سميك مقاوم للصدمات والماء",
      dimensions: "55 سم × 32 سم × 28 سم",
      capacity: "50 لتر",
      compartments: "مساحة رئيسية ضخمة + جيب أحذية مخصص + 3 جيوب تنظيم"
    }
  },
  {
    id: "alshal-cabin-trotter",
    name: "الشال Cabin Trotter",
    category: "travel-bags",
    categoryAr: "شنط سفر",
    type: "bags",
    price: 4299,
    oldPrice: 4999,
    discount: 14,
    rating: 4.9,
    reviews: 27,
    stock: 7,
    featured: false,
    bestSeller: false,
    badge: "كابينة الطائرة",
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1000"
    ],
    colors: [
      { name: "فضي معدني", hex: "#C0C0C0" },
      { name: "أسود مات", hex: "#222222" }
    ],
    sizes: [],
    description: "حقيبة سفر كابينة بمتانة متفوقة خفيفة الوزن ومناسبة تماماً لمقاييس كابينة الطيران في جميع الخطوط الجوية.",
    specs: {
      material: "بولي كربونات مقوى صلب",
      dimensions: "50 سم × 35 سم × 22 سم",
      capacity: "38 لتر",
      compartments: "أحزمة تثبيت ملابس + قفل ترقيم TSA مدمج"
    }
  }
];

export const FEATURED_PRODUCTS_DATA = PRODUCTS_DATA.filter(p => p.featured);
export const BEST_SELLERS_DATA = PRODUCTS_DATA.filter(p => p.bestSeller);
