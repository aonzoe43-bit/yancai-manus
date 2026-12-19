import FilmographySection from "@/components/FilmographySection";
import SiteHeader from "@/components/SiteHeader";
import WorkDetailModal from "@/components/WorkDetailModal";
import {
  BROADCAST_PARTNERS,
  CONTACT_INFO,
  FEATURED_WORKS,
  FIELD_PHOTOS,
  SERVICES_ZH,
  type FeaturedWork,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home() {
  const [selectedWork, setSelectedWork] = useState<FeaturedWork | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      toast.success("已複製信箱：" + CONTACT_INFO.email);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F5F3EE] text-[#141413]">
      <SiteHeader mode="zh" />

      <main>
        {/* 01 / HERO — Asymmetric Editorial Spread */}
        <section className="pt-5 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="editorial-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy Column */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 order-1"
              >
                <div className="flex items-center gap-3 mb-4 sm:mb-6">
                  <span className="h-px w-8 bg-[#8C7A63]" aria-hidden="true" />
                  <span className="font-mono-meta text-[11px] tracking-[0.2em] uppercase text-[#8C7A63]">
                    PRODUCER · DIRECTOR · YANCAI CREATION
                  </span>
                </div>

                <h1 className="font-serif-editorial text-[2.35rem] sm:text-[3.4rem] lg:text-[4rem] font-semibold leading-[1.16] tracking-[0.03em] text-foreground">
                  先理解人，
                  <br />
                  再按下錄影鍵。
                </h1>

                <p className="mt-6 font-serif-editorial text-xl sm:text-2xl text-foreground/88 tracking-[0.03em] leading-relaxed">
                  二十五年，在現場替故事找到最準的位置。
                </p>

                <p className="mt-5 text-[15px] sm:text-base leading-[1.85] text-muted-foreground max-w-xl">
                  我是 <strong className="font-medium text-foreground">魏嘉伶（Zoe Wei）</strong>，影像製作人、導演，也是「晏采創作｜一人製作所」創辦人。自 1998 年踏入電視與紀實製作以來，長期深耕公共媒體系列、人物故事與跨國合製，以單一製作人領銜模式，為每一個題材組建最適合的團隊。
                </p>

                <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
                  <a
                    href="#works"
                    className="inline-flex items-center gap-2.5 bg-foreground text-background px-6 py-3.5 text-sm tracking-[0.1em] hover:bg-foreground/86 transition-colors"
                  >
                    <span>觀看精選作品</span>
                    <ArrowDownRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 border border-foreground/26 text-foreground px-6 py-3.5 text-sm tracking-[0.1em] hover:border-foreground hover:bg-foreground/4 transition-colors"
                  >
                    <span>直接與我聊聊</span>
                  </a>
                </div>

                {/* Editorial Credential Strip */}
                <div className="mt-12 pt-7 border-t border-foreground/14 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl">
                  <div>
                    <p className="font-serif-en text-2xl sm:text-3xl font-medium text-foreground leading-none">
                      25<span className="text-[#8C7A63]">+</span>
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground mt-2 tracking-[0.04em]">
                      年影像現場製作經驗
                    </p>
                  </div>
                  <div>
                    <p className="font-serif-editorial text-lg sm:text-xl font-semibold text-foreground leading-tight">
                      第 59 屆金鐘獎
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground mt-1.5 tracking-[0.04em]">
                      相關入圍作品製作團隊
                    </p>
                  </div>
                  <div>
                    <p className="font-serif-editorial text-lg sm:text-xl font-semibold text-foreground leading-tight">
                      台灣・國際
                    </p>
                    <p className="text-[11px] sm:text-xs text-muted-foreground mt-1.5 tracking-[0.04em]">
                      公共媒體與跨國在台協拍
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right Portrait Plate */}
              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 order-2"
              >
                <div className="relative max-w-[330px] sm:max-w-[360px] lg:ml-auto pb-8 pl-6 sm:pl-10">
                  {/* Warm backdrop accent block */}
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-0 -left-0 w-[78%] h-[78%] ml-auto rounded-2xl bg-[#E4DDD0]"
                  />

                  {/* Borderless warmly-toned portrait */}
                  <div className="relative ml-auto w-[215px] sm:w-[245px] lg:w-[265px] aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(20,20,19,0.12)]">
                    <img
                      src="/images/zoe-portrait.png"
                      alt="魏嘉伶 Zoe Wei — 影像製作人與導演"
                      className="w-full h-full object-cover object-top editorial-portrait-warm"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#3B2F23]/18 via-transparent to-transparent pointer-events-none"
                    />
                  </div>

                  {/* Overlapping vivid color field-work still */}
                  <div className="absolute left-0 bottom-0 w-[148px] sm:w-[168px] rounded-xl overflow-hidden shadow-[0_16px_36px_rgba(20,20,19,0.18)] ring-4 ring-[#F5F3EE]">
                    <img
                      src="/images/zoe-field.png"
                      alt="魏嘉伶在海邊外景現場持相機拍攝"
                      className="w-full aspect-[4/3] object-cover object-center"
                    />
                    <div className="bg-[#141413]/85 text-[#F5F3EE] px-2.5 py-1.5 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D99B52] shrink-0" />
                      <span className="font-mono-meta text-[9px] tracking-[0.14em] uppercase truncate">
                        ON SET · TAIWAN
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 02 / BROADCAST & CO-PRODUCTION TRUST STRIP */}
        <section
          aria-label="合作與播出單位"
          className="border-y border-foreground/14 bg-[#EFECE5]/65 py-8 sm:py-10"
        >
          <div className="editorial-container">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="shrink-0">
                <p className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#8C7A63]">
                  BROADCAST &amp; CO-PRODUCTIONS
                </p>
                <p className="text-xs text-muted-foreground mt-1 tracking-[0.04em]">
                  長期合作公共媒體與國際播出單位
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 lg:justify-end">
                {BROADCAST_PARTNERS.map((partner) => (
                  <span
                    key={partner.name}
                    className="font-serif-editorial text-base sm:text-[1.08rem] font-medium tracking-[0.05em] text-foreground/78"
                  >
                    {partner.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03 / SELECTED WORKS + FILMOGRAPHY */}
        <section id="works" className="py-20 sm:py-28">
          <div className="editorial-container">
            <motion.div
              {...fadeUp}
              className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
            >
              <div>
                <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                  01 / SELECTED WORKS
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[0.03em] text-foreground">
                  精選代表作
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-muted-foreground max-w-md">
                從 TaiwanPlus 國際合製、多國公共媒體科學紀實，到小公視與原民台長期系列，點選任一作品可閱讀該案的製作人視角與角色說明。
              </p>
            </motion.div>

            {/* Asymmetric Editorial Grid: Row 1 (7:5), Row 2 (5:7) */}
            <div className="space-y-12 sm:space-y-16">
              {/* Row 1 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <WorkCard
                  work={FEATURED_WORKS[0]}
                  colClass="lg:col-span-7"
                  aspectClass="aspect-[16/10]"
                  onOpen={() => setSelectedWork(FEATURED_WORKS[0])}
                />
                <WorkCard
                  work={FEATURED_WORKS[1]}
                  colClass="lg:col-span-5 lg:mt-10"
                  aspectClass="aspect-[4/3]"
                  onOpen={() => setSelectedWork(FEATURED_WORKS[1])}
                />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <WorkCard
                  work={FEATURED_WORKS[2]}
                  colClass="lg:col-span-5"
                  aspectClass="aspect-[4/3]"
                  onOpen={() => setSelectedWork(FEATURED_WORKS[2])}
                />
                <WorkCard
                  work={FEATURED_WORKS[3]}
                  colClass="lg:col-span-7 lg:mt-8"
                  aspectClass="aspect-[16/10]"
                  onOpen={() => setSelectedWork(FEATURED_WORKS[3])}
                />
              </div>
            </div>

            <div className="mt-12 flex justify-end">
              <a
                href={CONTACT_INFO.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm tracking-[0.08em] text-foreground border-b border-foreground/35 pb-1 hover:border-foreground hover:text-[#8C7A63] transition-colors"
              >
                <span>前往晏采 YouTube 頻道觀看更多影像</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Filterable Complete Filmography */}
            <FilmographySection />
          </div>
        </section>

        {/* 04 / SIGNATURE CINEMA QUOTE INTERLUDE */}
        <section className="bg-[#121211] text-[#F2EFE9] py-20 sm:py-28">
          <div className="editorial-container">
            <motion.div {...fadeUp} className="max-w-4xl">
              <p className="font-mono-meta text-[11px] tracking-[0.24em] uppercase text-[#B5A187] mb-7">
                PRODUCER-LED PHILOSOPHY
              </p>
              <blockquote className="font-serif-editorial text-2xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.35] tracking-[0.03em] text-[#F5F3EE]">
                「你委託的不是一間製作公司，
                <br className="hidden sm:inline" />
                而是二十五年的現場判斷。」
              </blockquote>
              <p className="mt-6 font-serif-en italic text-xl sm:text-2xl text-[#B5A187]/90 tracking-[0.01em]">
                You are not hiring a company. You are hiring my judgment.
              </p>
              <p className="mt-8 text-sm sm:text-[15px] leading-[1.9] text-[#F2EFE9]/72 max-w-2xl">
                真正動人的影像，不急著替觀眾下結論，而是讓人願意多停留一會兒。每一個專案都由我本人直接對口、從理解題材開始，依作品需求組建合作多年的專業導演、攝影、收音與剪輯夥伴——不層層轉包，讓創意、預算與現場執行始終維持在同一條線上。
              </p>
            </motion.div>
          </div>
        </section>

        {/* 05 / HOW WE CAN WORK TOGETHER (3 Core + 1 International Fixer) */}
        <section id="services" className="py-20 sm:py-28">
          <div className="editorial-container">
            <motion.div
              {...fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14"
            >
              <div className="lg:col-span-5">
                <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                  02 / HOW WE WORK TOGETHER
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-[0.03em] text-foreground">
                  與我合作的四種方式
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-6">
                <p className="text-[15px] sm:text-base leading-[1.85] text-muted-foreground max-w-2xl">
                  無論是台灣公共媒體的長期系列節目、需要沉澱故事的品牌人物紀實，或是海外劇組來台尋找可靠的在地製片窗口，我都能依專案階段切入，陪一個構想扎實走到觀眾面前。
                </p>
              </div>
            </motion.div>

            <div className="border-t border-foreground/15 divide-y divide-foreground/15">
              {SERVICES_ZH.map((service) => (
                <motion.div
                  key={service.index}
                  {...fadeUp}
                  className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                >
                  <div className="lg:col-span-2 flex items-baseline gap-3">
                    <span className="font-serif-en text-2xl sm:text-3xl text-[#8C7A63]">
                      {service.index}
                    </span>
                    <span className="font-mono-meta text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                      {service.tag}
                    </span>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-semibold tracking-[0.02em] text-foreground">
                      {service.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <p className="text-sm sm:text-[15px] leading-[1.85] text-foreground/82">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.details.map((detail) => (
                        <span
                          key={detail}
                          className="text-xs px-3 py-1 bg-[#ECE8DF] text-foreground/80 tracking-[0.03em]"
                        >
                          {detail}
                        </span>
                      ))}
                    </div>
                    {service.linkToEn && (
                      <div className="pt-2">
                        <Link
                          href="/en"
                          className="inline-flex items-center gap-2 font-mono-meta text-xs tracking-[0.14em] uppercase text-foreground border-b border-foreground/40 pb-1 hover:text-[#8C7A63] hover:border-[#8C7A63] transition-colors"
                        >
                          <span>View English Production Services in Taiwan</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 / ABOUT ZOE WEI & SOLO PRODUCTION STUDIO + FIELD STILLS + SOLO TAIWAN */}
        <section
          id="about"
          className="py-20 sm:py-28 border-t border-foreground/14 bg-[#EFECE5]/55"
        >
          <div className="editorial-container">
            <motion.div
              {...fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                    03 / THE PRODUCER
                  </p>
                  <h2 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-[0.03em] text-foreground leading-snug">
                    關於魏嘉伶與
                    <br />
                    一人製作所
                  </h2>
                </div>

                <div className="max-w-[340px] rounded-2xl overflow-hidden shadow-[0_16px_38px_rgba(20,20,19,0.08)]">
                  <img
                    src="/images/zoe-field.png"
                    alt="魏嘉伶在海邊外景拍攝現場"
                    className="w-full aspect-[4/3] object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 lg:pt-10">
                <p className="font-serif-editorial text-xl sm:text-2xl leading-[1.6] text-foreground">
                  我習慣先理解一個故事「為什麼值得被說」，再決定它適合用什麼影像形式抵達觀眾。
                </p>

                <div className="space-y-4 text-[15px] leading-[1.9] text-foreground/82">
                  <p>
                    1998 年踏入電視節目製作，25 年來我走過台灣各地的山海、社區與產業現場，累積了電視系列、紀錄片、兒少節目與國際公共媒體合製的實戰歷練。2021 年我正式成立「<strong>晏采創作有限公司</strong>」，以更精準彈性的「<strong>一人製作所</strong>」模式運作。
                  </p>
                  <p>
                    為什麼選擇以個人主導、而非維持龐大的制式公司編制？因為每個故事都有自己獨特的體質。由我親自做前期田調與企劃對焦，再依題目特性調度合作多年的導演、攝影師、收音、剪輯與研究顧問，能把每一分預算都花在作品與現場上，也讓客戶從頭到尾只對接一位真正懂內容、負全責的製作人。
                  </p>
                </div>

                {/* Compact Process Summary */}
                <div className="pt-6 border-t border-foreground/14 grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {[
                    { n: "01", t: "需求對焦", d: "釐清目標、受眾與預算節奏" },
                    { n: "02", t: "田調企劃", d: "研究脈絡、訪談與場勘規劃" },
                    { n: "03", t: "現場拍攝", d: "精準調度並保留真實瞬間" },
                    { n: "04", t: "後期交付", d: "剪輯定調與跨平台版本延伸" },
                  ].map((step) => (
                    <div key={step.n}>
                      <span className="font-mono-meta text-[11px] text-[#8C7A63]">
                        {step.n}
                      </span>
                      <p className="font-serif-editorial text-base font-semibold text-foreground mt-1">
                        {step.t}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {step.d}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Curated 6 Field Stills (Monochrome -> Color on Hover) */}
            <div className="mt-20 pt-14 border-t border-foreground/14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                <div>
                  <p className="font-mono-meta text-[10px] tracking-[0.22em] uppercase text-[#8C7A63] mb-2">
                    FIELD NOTES · SELECTED STILLS
                  </p>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.03em]">
                    故事發生的地方，就是我工作的地方
                  </h3>
                </div>
                <p className="font-mono-meta text-[11px] tracking-[0.12em] text-muted-foreground">
                  SELECTED FIELD STILLS · 精選 06 張現場紀錄
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {FIELD_PHOTOS.map((photo) => (
                  <figure key={photo.id} className="group">
                    <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#1A1A18]">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover field-still"
                      />
                    </div>
                    <figcaption className="mt-2.5 flex flex-col gap-0.5">
                      <span className="font-mono-meta text-[10px] tracking-[0.16em] uppercase text-[#8C7A63]">
                        {photo.locationTag}
                      </span>
                      <span className="text-xs sm:text-[13px] text-foreground/78 leading-relaxed">
                        {photo.caption}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            {/* Ongoing Original Project: Solo Taiwan 《100小店》 */}
            <motion.div
              {...fadeUp}
              className="mt-20 bg-[#141413] text-[#F5F3EE] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden">
                <img
                  src="/images/solo-taiwan.webp"
                  alt="Solo Taiwan《100小店》原創紀實計畫"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-8 sm:p-11 lg:p-12 flex flex-col justify-center">
                <p className="font-mono-meta text-[10px] tracking-[0.22em] uppercase text-[#B5A187] mb-3">
                  ONGOING ORIGINAL PROJECT · 原創紀實進行中
                </p>
                <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.04em]">
                  Solo Taiwan《100小店》
                </h3>
                <p className="mt-4 text-sm sm:text-[15px] leading-[1.85] text-[#F5F3EE]/78 max-w-xl">
                  從台中出發，親自走訪台灣各地的小店、職人、老車與一人創業的故事。每一篇都是實地採訪與田野紀錄，記錄一個人如何用雙手把日子過成自己的事業。
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a
                    href={CONTACT_INFO.soloTaiwanUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-[#F5F3EE] text-[#141413] px-5 py-2.5 text-xs sm:text-sm tracking-[0.08em] hover:bg-[#E5E0D5] transition-colors"
                  >
                    <span>造訪 Solo Taiwan</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href={CONTACT_INFO.soloTaiwanYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm tracking-[0.08em] text-[#F5F3EE]/80 hover:text-[#B5A187] transition-colors border-b border-[#F5F3EE]/30 pb-0.5"
                  >
                    <span>觀看 YouTube 頻道</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 07 / DIRECT PERSONAL CONTACT */}
        <section id="contact" className="py-20 sm:py-28">
          <div className="editorial-container">
            <motion.div
              {...fadeUp}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              <div className="lg:col-span-7">
                <p className="font-mono-meta text-[11px] tracking-[0.22em] uppercase text-[#8C7A63] mb-3">
                  04 / DIRECT INQUIRY
                </p>
                <h2 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[2.7rem] font-semibold tracking-[0.03em] leading-tight text-foreground">
                  有一個故事，
                  <br />
                  想先和我聊聊嗎？
                </h2>
                <p className="mt-5 text-[15px] sm:text-base leading-[1.85] text-muted-foreground max-w-xl">
                  無論您手邊已經有完整的企劃書，或只有一個剛萌芽的想法，都歡迎直接寫信給我。
                  <strong className="text-foreground font-medium">
                    每一封來信都由我本人親自閱讀與回覆。
                  </strong>
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2.5 bg-foreground text-background px-6 py-3.5 text-sm tracking-[0.06em] hover:bg-foreground/86 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{CONTACT_INFO.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 border border-foreground/24 px-4 py-3.5 text-xs font-mono-meta tracking-[0.12em] uppercase text-foreground hover:border-foreground transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#8C7A63]" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY EMAIL</span>
                      </>
                    )}
                  </button>

                  <a
                    href={CONTACT_INFO.lineUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-foreground/24 px-5 py-3.5 text-sm tracking-[0.06em] text-foreground hover:border-foreground transition-colors"
                  >
                    <span>LINE {CONTACT_INFO.lineHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FAF8F4] border border-foreground/12 p-7 sm:p-9">
                <p className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#8C7A63] mb-4">
                  BEFORE YOU WRITE · 初次來信可以簡單告訴我
                </p>
                <ol className="space-y-4 text-sm text-foreground/85">
                  <li className="flex gap-3.5">
                    <span className="font-mono-meta text-xs text-[#8C7A63] pt-0.5">
                      01
                    </span>
                    <span>想說的故事題材、溝通對象或專案目標</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-mono-meta text-xs text-[#8C7A63] pt-0.5">
                      02
                    </span>
                    <span>預計發布的平台、片長形式與期望時程</span>
                  </li>
                  <li className="flex gap-3.5">
                    <span className="font-mono-meta text-xs text-[#8C7A63] pt-0.5">
                      03
                    </span>
                    <span>目前所處階段（構想中／已有腳本／尋找協拍）與大概預算範圍</span>
                  </li>
                </ol>
                <div className="mt-7 pt-5 border-t border-foreground/12 flex items-center justify-between text-xs text-muted-foreground">
                  <span>海外劇組在台協拍？</span>
                  <Link
                    href="/en"
                    className="font-mono-meta uppercase tracking-[0.12em] text-foreground hover:text-[#8C7A63] transition-colors inline-flex items-center gap-1"
                  >
                    <span>EN Fixer Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-foreground/14 bg-[#EFECE5]/70 py-12">
        <div className="editorial-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <p className="font-serif-editorial text-xl font-semibold tracking-[0.06em] text-foreground">
                魏嘉伶 Zoe Wei
              </p>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                影像製作人・導演｜晏采創作有限公司（Yan Cai Creation Co., Ltd.）創辦人
                <br />
                台中・台北｜台灣製作與國際在台協拍
              </p>
            </div>

            <div className="md:col-span-4 space-y-2">
              <p className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#8C7A63]">
                CHANNELS
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-foreground/80">
                <a
                  href={CONTACT_INFO.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#8C7A63] transition-colors"
                >
                  YouTube
                </a>
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#8C7A63] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CONTACT_INFO.lineUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#8C7A63] transition-colors"
                >
                  LINE
                </a>
                <Link
                  href="/en"
                  className="hover:text-[#8C7A63] transition-colors"
                >
                  EN · Taiwan Fixer
                </Link>
              </div>
            </div>

            {/* Understated Personal Space Link */}
            <div className="md:col-span-3 space-y-2">
              <p className="font-mono-meta text-[10px] tracking-[0.2em] uppercase text-[#8C7A63]">
                PERSONAL NOTES
              </p>
              <a
                href={CONTACT_INFO.zoePersonalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-foreground/78 hover:text-foreground transition-colors"
              >
                <span>Zoe 好好過｜AI 實戰 × 生活提案</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-foreground/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-meta text-[10px] tracking-[0.14em] uppercase text-muted-foreground">
            <span>© {new Date().getFullYear()} YAN CAI CREATION CO., LTD. · WEI CHIA-LING</span>
            <a href="#top" className="hover:text-foreground transition-colors">
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

      <WorkDetailModal
        work={selectedWork}
        onClose={() => setSelectedWork(null)}
      />
    </div>
  );
}

interface WorkCardProps {
  work: FeaturedWork;
  colClass: string;
  aspectClass: string;
  onOpen: () => void;
}

function WorkCard({ work, colClass, aspectClass, onOpen }: WorkCardProps) {
  return (
    <motion.article {...fadeUp} className={`${colClass} group`}>
      <button
        type="button"
        onClick={onOpen}
        className="w-full text-left focus:outline-none"
      >
        <div
          className={`${aspectClass} w-full overflow-hidden bg-[#161614] border border-foreground/10 relative`}
        >
          <img
            src={work.image}
            alt={work.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute top-3.5 left-3.5 bg-[#121211]/82 backdrop-blur-xs text-[#F5F3EE] px-2.5 py-1 font-mono-meta text-[10px] tracking-[0.14em] uppercase">
            {work.year} · {work.categoryLabel}
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-meta text-[11px] tracking-[0.12em] uppercase text-[#8C7A63]">
              {work.client} · {work.role}
            </p>
            <h3 className="mt-1 font-serif-editorial text-xl sm:text-2xl font-semibold tracking-[0.02em] text-foreground group-hover:text-[#8C7A63] transition-colors">
              {work.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {work.summary}
            </p>
          </div>
          <span className="shrink-0 mt-1 w-9 h-9 rounded-full border border-foreground/22 flex items-center justify-center text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
