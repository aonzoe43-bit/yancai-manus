export type WorkCategory = "international" | "public" | "series";

export interface FeaturedWork {
  id: string;
  title: string;
  titleEn: string;
  year: string;
  client: string;
  clientEn: string;
  role: string;
  roleEn: string;
  category: WorkCategory;
  categoryLabel: string;
  image: string;
  summary: string;
  producerNote: string;
  watchUrl?: string;
  watchLabel?: string;
  aspectClass?: string;
}

export interface FilmographyItem {
  id: string;
  year: string;
  title: string;
  titleEn: string;
  broadcaster: string;
  broadcasterEn: string;
  role: string;
  roleEn: string;
  category: WorkCategory;
  categoryLabel: string;
  image?: string;
  watchUrl?: string;
  note?: string;
}

export interface ServicePillar {
  index: string;
  tag: string;
  title: string;
  description: string;
  details: string[];
  linkToEn?: boolean;
}

export interface FieldPhoto {
  id: string;
  src: string;
  caption: string;
  locationTag: string;
  span?: "wide" | "tall" | "standard";
}

export const CONTACT_INFO = {
  email: "yancaistudio@gmail.com",
  lineUrl: "https://line.me/R/ti/p/@934cqugo",
  lineHandle: "@934cqugo",
  youtubeUrl: "https://www.youtube.com/@yancai315",
  facebookUrl: "https://www.facebook.com/angi.yancai",
  soloTaiwanUrl: "https://solotaiwan.tw",
  soloTaiwanYoutube: "https://www.youtube.com/@solotaiwan-tw",
  zoePersonalUrl: "https://zoewei.me/",
};

export const BROADCAST_PARTNERS = [
  { name: "公視 PTS", en: "PTS Taiwan" },
  { name: "TaiwanPlus", en: "TaiwanPlus" },
  { name: "小公視", en: "PTS Kids" },
  { name: "原住民族電視台", en: "TITV" },
  { name: "France TV", en: "France TV" },
  { name: "ARTE", en: "ARTE France" },
  { name: "NHK", en: "NHK" },
  { name: "ZDF", en: "ZDF" },
];

export const FEATURED_WORKS: FeaturedWork[] = [
  {
    id: "whirlwind-trip",
    title: "Whirlwind Trip｜第一、二季",
    titleEn: "Whirlwind Trip, Seasons 1–2",
    year: "2024–2025",
    client: "TaiwanPlus",
    clientEn: "TaiwanPlus",
    role: "製作人",
    roleEn: "Producer",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-whirlwind-trip.jpg",
    summary:
      "面向國際觀眾的 TaiwanPlus 跨文化行腳紀實節目，由我擔任第一、二季製作人，統籌跨國溝通、題材調度與現場敘事節奏。",
    producerNote:
      "面向海外觀眾說台灣的故事，最關鍵的不是把景點排滿，而是找出能跨越文化隔閡的人與情感脈絡。我從前期企劃對焦、人物選角到現場執行一路把關，讓兩季節目都保有真實流動的生命力。",
    watchUrl: "https://www.youtube.com/watch?v=Qn1hXw_ofns",
    watchLabel: "前往 YouTube 觀看節目",
  },
  {
    id: "return-to-moon",
    title: "重返月球：太空新世紀",
    titleEn: "Return to the Moon",
    year: "2026",
    client: "公視 × France TV × ZED／NHK／ZDF",
    clientEn: "PTS × France TV × ZED / NHK / ZDF",
    role: "執行製作（尾聲加入）",
    roleEn: "Line / Field Execution (Final Stage)",
    category: "international",
    categoryLabel: "國際公共媒體合製",
    image: "/images/work-return-to-moon.webp",
    summary:
      "匯聚多國公共媒體的跨國科學紀實合製專案，於製作尾聲階段加入執行製作，支援台灣端溝通與交付細節。",
    producerNote:
      "跨國合製在收尾階段最考驗精準度與跨文化溝通效率。熟悉公視與歐洲公共媒體的審片語彙與製作標準，讓專案能在緊湊時程中順利銜接。",
  },
  {
    id: "wawa",
    title: "WAWA DADADA",
    titleEn: "WAWA DADADA",
    year: "2025–2026",
    client: "小公視 PTS Kids",
    clientEn: "PTS Kids",
    role: "節目製作人",
    roleEn: "Series Producer",
    category: "public",
    categoryLabel: "公共媒體・兒少內容",
    image: "/images/work-wawa.jpg",
    summary:
      "為小公視打造的幼兒戶外紀實節目，陪伴孩子走進自然與多元生活現場，以平視、尊重孩子感知的視角記錄真實成長樣貌。",
    producerNote:
      "兒少節目其實最考驗製作人的耐心與誠實。不居高臨下、不強塞標準答案，我們花大量時間在前期田調與現場陪伴，讓孩子自然說出自己的觀察。",
    watchUrl:
      "https://www.youtube.com/playlist?list=PLR9-cXLksRCuFopTNEQiBxoYP3p_JJqu-",
    watchLabel: "前往 YouTube 觀看系列",
  },
  {
    id: "classmates",
    title: "老同學，我就問!!｜第一至三季",
    titleEn: "Classmates, Let Me Ask!! Seasons 1–3",
    year: "2023–2025",
    client: "原住民族電視台 TITV",
    clientEn: "Indigenous Television (TITV)",
    role: "專案製作統籌",
    roleEn: "Project Production Coordinator",
    category: "series",
    categoryLabel: "長期系列節目",
    image: "/images/work-laotongxue.jpg",
    summary:
      "連續三季擔任原住民族電視台常態系列專案製作統籌，穩定掌握跨季製作排程、團隊協作與內容品質。",
    producerNote:
      "長期系列節目考驗的是「結構穩定」與「每一集都不失真誠」。三季下來，我負責串聯企劃、拍攝團隊與電視台端，讓高頻率的節目產出同時維持細膩的人物溫度。",
    watchUrl: "https://www.youtube.com/watch?t=1723s&v=-Li26z5pjQY",
    watchLabel: "前往 YouTube 觀看節目",
  },
];

export const FILMOGRAPHY: FilmographyItem[] = [
  {
    id: "f-moon",
    year: "2026",
    title: "重返月球：太空新世紀",
    titleEn: "Return to the Moon",
    broadcaster: "公視 × France TV × ZED／NHK／ZDF",
    broadcasterEn: "PTS × France TV × ZED / NHK / ZDF",
    role: "執行製作（尾聲加入）",
    roleEn: "Execution Producer (Final Stage)",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-return-to-moon.webp",
  },
  {
    id: "f-whirlwind",
    year: "2024–2025",
    title: "Whirlwind Trip｜第一、二季",
    titleEn: "Whirlwind Trip, Seasons 1–2",
    broadcaster: "TaiwanPlus",
    broadcasterEn: "TaiwanPlus",
    role: "製作人",
    roleEn: "Producer",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-whirlwind-trip.jpg",
    watchUrl: "https://www.youtube.com/watch?v=Qn1hXw_ofns",
  },
  {
    id: "f-wawa",
    year: "2025–2026",
    title: "WAWA DADADA",
    titleEn: "WAWA DADADA",
    broadcaster: "小公視 PTS Kids",
    broadcasterEn: "PTS Kids",
    role: "節目製作人",
    roleEn: "Series Producer",
    category: "public",
    categoryLabel: "公共媒體",
    image: "/images/work-wawa.jpg",
    watchUrl:
      "https://www.youtube.com/playlist?list=PLR9-cXLksRCuFopTNEQiBxoYP3p_JJqu-",
  },
  {
    id: "f-haojing",
    year: "2024",
    title: "台灣好勁",
    titleEn: "Taiwan Haojing",
    broadcaster: "TaiwanPlus",
    broadcasterEn: "TaiwanPlus",
    role: "國際合製製作人",
    roleEn: "International Co-production Producer",
    category: "international",
    categoryLabel: "國際合製",
  },
  {
    id: "f-laotongxue",
    year: "2023–2025",
    title: "老同學，我就問!!｜第一至三季",
    titleEn: "Classmates, Let Me Ask!! Seasons 1–3",
    broadcaster: "原住民族電視台",
    broadcasterEn: "Indigenous Television (TITV)",
    role: "專案製作統籌",
    roleEn: "Project Production Coordinator",
    category: "series",
    categoryLabel: "系列節目",
    image: "/images/work-laotongxue.jpg",
    watchUrl: "https://www.youtube.com/watch?t=1723s&v=-Li26z5pjQY",
  },
  {
    id: "f-harvest",
    year: "2023",
    title: "收成ê彼一工",
    titleEn: "Shou Cheng ê Hit Chit Kang",
    broadcaster: "公視臺語台",
    broadcasterEn: "PTS Taigi",
    role: "節目製作參與",
    roleEn: "Production",
    category: "public",
    categoryLabel: "公共媒體",
    note: "第 59 屆金鐘獎相關入圍作品製作團隊",
  },
  {
    id: "f-bus",
    year: "2022",
    title: "無事坐巴士",
    titleEn: "Wu Shi Zuo Ba Shi",
    broadcaster: "公視臺語台",
    broadcasterEn: "PTS Taigi",
    role: "企劃",
    roleEn: "Planning & Development",
    category: "public",
    categoryLabel: "公共媒體",
  },
  {
    id: "f-violins",
    year: "2015",
    title: "稻田裡的音符",
    titleEn: "Island of 1000 Violins",
    broadcaster: "ARTE France",
    broadcasterEn: "ARTE France",
    role: "專案執行",
    roleEn: "Project Execution",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-violins.jpg",
  },
  {
    id: "f-bees",
    year: "2014",
    title: "蜂狂",
    titleEn: "Toxic Bees",
    broadcaster: "公視國際合製",
    broadcasterEn: "PTS International Co-production",
    role: "專案執行",
    roleEn: "Project Execution",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-toxic-bees.jpg",
  },
  {
    id: "f-tigers",
    year: "2013–2014",
    title: "飛虎傳奇",
    titleEn: "Flying Tigers",
    broadcaster: "國際合製",
    broadcasterEn: "International Co-production",
    role: "專案執行",
    roleEn: "Project Execution",
    category: "international",
    categoryLabel: "國際合製",
    image: "/images/work-flying-tigers.jpg",
  },
];

export const SERVICES_ZH: ServicePillar[] = [
  {
    index: "01",
    tag: "SERIES & DOCUMENTARY",
    title: "紀實節目與系列製作",
    description:
      "從題材田野調查、人物訪談結構到多季現場統籌，建立既有深度、也有觀看節奏的公共媒體與紀實系列內容。",
    details: ["題材研究與田調", "人物採訪與敘事架構", "跨季排程與現場統籌"],
  },
  {
    index: "02",
    tag: "BRAND & EDITORIAL FILM",
    title: "品牌故事與人物議題影像",
    description:
      "好的品牌影像不是把口號說得更大聲，而是找到真正打動人心的現場與人物。用紀實的眼光，讓你的核心價值被理解、被記住。",
    details: ["創辦人／職人人物誌", "企業永續與社會議題紀實", "長短版跨平台延展交付"],
  },
  {
    index: "03",
    tag: "DEVELOPMENT & ADVISORY",
    title: "題材開發、內容企劃與製作顧問",
    description:
      "當你手上有一個還未成形的好題目，或卡在企劃結構與預算配置，我能陪你在開拍前就把方向、形式與可行性釐清。",
    details: ["原創 IP 與節目企劃案撰寫", "受訪者開發與前期場勘", "專案製作顧問與團隊組建"],
  },
  {
    index: "04",
    tag: "TAIWAN FIXER · INTERNATIONAL",
    title: "國際團隊在台協拍（Local Producer & Fixer）",
    description:
      "除了台灣本地製作，我也長期協助海外紀錄片、電視節目與品牌團隊在台灣落地拍攝——從雙語溝通、在地研究、場勘到可靠班底調度，單一窗口全程負責。",
    details: ["Local Producing & Fixer", "跨文化溝通與受訪者協調", "在地攝影／收音／後期班底整合"],
    linkToEn: true,
  },
];

export const FIELD_PHOTOS: FieldPhoto[] = [
  {
    id: "fp-1",
    src: "/images/field-1.jpg",
    caption: "在城市天際線下搶光開拍，現場永遠比劇本更誠實。",
    locationTag: "FIELD · EXTERIOR",
    span: "wide",
  },
  {
    id: "fp-2",
    src: "/images/field-2.jpg",
    caption: "雙機人物深度訪談，預留讓受訪者安心開口的安靜空間。",
    locationTag: "INTERVIEW · STUDIO",
    span: "standard",
  },
  {
    id: "fp-3",
    src: "/images/field-3.jpg",
    caption: "深入台灣鄉鎮與田野，把攝影機架在故事真實發生的地方。",
    locationTag: "LOCATION · RURAL",
    span: "standard",
  },
  {
    id: "fp-4",
    src: "/images/field-4.jpg",
    caption: "山區外景與合作多年的夥伴默契協作，依案型組建最適合的團隊。",
    locationTag: "CREW · ON LOCATION",
    span: "standard",
  },
  {
    id: "fp-5",
    src: "/images/field-5.jpg",
    caption: "走進傳統老屋與地方現場，記錄時代裡人的生活軌跡。",
    locationTag: "DOCUMENTARY · HERITAGE",
    span: "standard",
  },
  {
    id: "fp-6",
    src: "/images/field-6.jpg",
    caption: "回到剪輯室梳理時間軸，讓龐雜的素材長出清楚的呼吸與節奏。",
    locationTag: "POST · EDITING",
    span: "wide",
  },
];

export const EN_SERVICES = [
  {
    index: "01",
    tag: "PRODUCING",
    title: "Local Producing",
    description:
      "Local coordination, budgeting and production planning for international documentary, television and branded-content crews filming in Taiwan.",
  },
  {
    index: "02",
    tag: "FIXER",
    title: "Fixer Services",
    description:
      "On-the-ground logistics, permits, translation and daily coordination for crews, contributors, locations and schedules across Taiwan.",
  },
  {
    index: "03",
    tag: "RESEARCH",
    title: "Research & Development",
    description:
      "Editorial research, contributor discovery and early story development grounded in 25 years of local cultural context.",
  },
  {
    index: "04",
    tag: "LOCATIONS",
    title: "Location Scouting",
    description:
      "Finding and evaluating authentic locations across cities, mountains and coastlines that serve both the story and the shoot plan.",
  },
  {
    index: "05",
    tag: "CREW",
    title: "Crew & Vendor Coordination",
    description:
      "Assembling trusted local directors, cinematographers, sound recordists, editors and equipment houses I have worked with for years.",
  },
  {
    index: "06",
    tag: "FIELD",
    title: "Field Production",
    description:
      "Sensitive interview coordination and factual field support shaped by two and a half decades of public-media storytelling.",
  },
];

export const EN_PROCESS = [
  {
    step: "01",
    title: "Understand the brief",
    description:
      "Align on story, editorial intention, locations, timing and exactly what your team needs on the ground.",
  },
  {
    step: "02",
    title: "Research & prepare",
    description:
      "Build local context through fieldwork, contributor conversations, location scouting and realistic production planning.",
  },
  {
    step: "03",
    title: "Assemble the right crew",
    description:
      "Bring in trusted local crew and partners sized to your story—coordinated personally through one point of contact.",
  },
  {
    step: "04",
    title: "Produce in the field",
    description:
      "Keep people, logistics and details running smoothly so your director and crew stay focused on the story through wrap.",
  },
];
