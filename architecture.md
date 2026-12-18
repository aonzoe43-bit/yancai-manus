# Architecture & Design — 魏嘉伶 Zoe Wei 個人影像製作人形象網站

## Technical Architecture

- **Stack**: React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + Framer Motion + Wouter (static frontend via `pnpm dev:static` / `pnpm build:static`, no backend database required).
- **Routes**:
  - `/` — 中文個人品牌主站（魏嘉伶 Zoe Wei｜影像製作人・導演｜晏采創作創辦人）
  - `/en` — 英文在台國際協拍專頁（Wei Chia-Ling · Local Producer & Fixer in Taiwan）
  - `/404` — Not Found fallback
- **Assets**: Stored locally under `client/public/images/` using the owner's supplied black-and-white editorial portrait (`zoe-portrait.png`), authentic production stills, and curated field-work photographs from `yancai.tw`.
- **Modular Structure**:
  - `client/src/data/portfolio.ts` — Single source of truth for ZH/EN works, filmography credits, broadcast partners, services, and field-note stills (unified on 25 years of experience).
  - `client/src/components/SiteHeader.tsx` — Editorial sticky header with clean 5-item navigation and ZH/EN route switching.
  - `client/src/components/FilmographySection.tsx` — Filterable documentary-festival-style credit list with expandable producer notes.
  - `client/src/components/WorkDetailModal.tsx` — Lightbox/sheet presenting each featured work's producer role, context, and direct watch link.
  - `client/src/pages/Home.tsx` — Chinese personal producer flagship page.
  - `client/src/pages/EnglishFixer.tsx` — English international co-production & Taiwan Fixer page.

## Visual Design System

- **Design Movement**: **British Editorial & Film Festival Monograph（英倫紀實編輯美學）**，靈感來自英國電影協會（BFI）、《Sight & Sound》與《Monocle》專題期刊——以克制的單色紙墨質感、精準的襯線字體比例與非對稱雜誌跨頁構圖，呈現「安靜的權威感（Quiet Authority）」。
- **Core Principles**:
  1. **人物即品牌（Portrait-First Authority）**：以魏嘉伶的黑白肖像與第一人稱敘事為核心，不再將創辦人隱藏在公司口號背後。
  2. **黑白容器，彩色作品（Monochrome Frame, Vivid Works）**：網站介面嚴格收斂於紙白、炭黑與柔灰，將唯一鮮明色彩保留給真實節目劇照與影片預覽。
  3. **影展片單秩序（Credit-List Precision）**：所有資歷、播出平台與年表採用極簡細線與等寬標記，清晰、誠實、無多餘裝飾。
  4. **留白呼吸（Generous Editorial Pace）**：大量留白與清晰字級階層，讓閱讀者在手機與桌機上都能專注於文字與影像本身。
- **Color Philosophy**:
  - 典藏紙白 `#F5F3EE`（`--background`）：溫潤微暖的美術館紙張底色，取代刺眼純白，讓黑白肖像自然融入版面。
  - 深炭墨黑 `#141413`（`--foreground`）：沉穩如底片銀鹽與鉛字油墨，營造高對比閱讀清晰度。
  - 柔霧石板灰 `#6B6A65`（`--muted-foreground`）：用於職稱、年份與場記式輔助資訊。
  - 暗青銅灰 `#8C7A63`（Signature Brand Color）：克制且專屬的微溫古銅金灰，僅點綴於極少數索引編號、細線與重點標記，傳達 25 年時間淬鍊的溫度。
  - 劇院深墨 `#121211`：用於關鍵引言與 Solo Taiwan 原創紀實區塊的暗部轉場，製造如戲院暗燈般的視覺停頓。
- **Layout Paradigm**: 非對稱編輯跨頁（Asymmetric Editorial Spreads）搭配 12 欄微網格與極細 `1px` 鉛字分隔線，刻意避免制式置中三欄卡片海；每個段落皆有明確的視覺節奏切換（左文右像、大字暗部引言、橫向片單條列、交錯現場劇照）。
- **Signature Elements**:
  1. **極細 1px 期刊分隔線與編號索引**（`01 / SERIES`、`02 / BRAND`、`03 / ADVISORY`、`04 / FIXER`）。
  2. **電影場記式等寬 Metadata**（年份・平台・職稱以大寫英數與小圓點分隔）。
  3. **黑白轉彩的懸停視覺語彙**：精選現場工作照預設呈現細緻黑白底片感，滑過時緩慢浮現溫潤原色。
- **Interaction Philosophy**: 沉穩、精準、不喧賓奪主。點擊代表作可開啟優雅的製作人筆記抽屜／檢視視窗，片單支援按類別篩選（全部／國際合製／公共媒體／系列節目），中英文透過右上角 `EN · Taiwan Fixer` 無縫切換。
- **Animation**: 採用 Framer Motion 以極慢而柔順的電影淡入（`duration: 0.7`, `ease: [0.22, 1, 0.36, 1]`）與輕微位移（`y: 18 -> 0`）進場，避免任何彈跳或花俏特效。
- **Typography System**:
  - 英文展示襯線：`Cormorant Garamond`（大標、斜體引言、年份數字）
  - 中文展示襯線：`Noto Serif TC`（主標題、章節標題、引言）
  - 正文無襯線：`Plus Jakarta Sans` + `Noto Sans TC`（內文、導覽與介面文字）
  - 場記等寬字體：`IBM Plex Mono`（索引編號、片單年份、英文職稱標籤）
- **Brand Essence**: 擁有 25 年台灣公共媒體、紀實節目與國際合製現場經驗的獨立製作人與導演——以「一人製作所」的精準判斷與單一窗口，替每個複雜題材找到最準確的影像位置。性格關鍵詞：**誠實、沉穩、精準**。
- **Brand Voice**: 第一人稱、不浮誇、重視理解人與現場事實，不說空洞行銷話術。
  - 例句 1：「先理解人，再按下錄影鍵。」
  - 例句 2：「你委託的不是一間製作公司，而是二十五年的現場判斷。」
- **Wordmark & Logo**: 以 `Noto Serif TC` 與 `Cormorant Garamond` 組合而成的精簡雙語字標 `魏嘉伶` / `ZOE WEI`，左側配一枚象徵電影 4:3 取景框的極細雙角框線標誌（Viewfinder Mark），取代傳統企業 Logo。
- **Signature Brand Color**: 淬鍊暗青銅 `#8C7A63`（Aged Bronze）。
