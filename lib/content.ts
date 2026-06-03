// ============================================================
//  stillwalking — content layer
//  所有文案集中在這裡，要改字只改這個檔案即可。
// ============================================================

export const site = {
  name: "stillwalking",
  tagline: "用 AI 建立一種「真假無法完全分辨」的視覺存在感",
  subline:
    "不是純藝術，也不是純商業。是品牌、敘事、真實世界痕跡、AI 生成與社群文化混合後的新型態影像語言。",
  type: "AI SYNTHETIC REALISM",
  year: "EST. 2026 · TAIPEI",
};

export const nav = [
  { id: "concept", label: "核心" },
  { id: "features", label: "系統" },
  { id: "workflow", label: "工作流" },
  { id: "roadmap", label: "路線圖" },
  { id: "stack", label: "技術棧" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "聯絡" },
];

// ---------- 核心價值 / Concept ----------
export const concept = {
  kicker: "00 — 這是什麼",
  title: "賣的不是內容，是一個彷彿真的存在過的對象",
  body: [
    "stillwalking 不是「做 AI 鞋影片」。它是在建立一個真假無法完全分辨、可持續更新的虛構存在。",
    "多數人不在乎真假。只要情緒被滿足、美感成立、更新穩定、人設可信，就會產生連結——這正是 stillwalking 的賭注。",
    "觀眾不需要知道那個人是不是真的，只需要某天凌晨滑到時，感覺「好像有某個人一直還在走著」。",
  ],
  pillars: [
    {
      n: "01",
      title: "可信的虛構存在",
      desc: "核心能力不是單張圖，而是世界觀、美學人格、情緒投射感與可持續更新——這五個加起來才是 AI 時代的新 IP。",
    },
    {
      n: "02",
      title: "模糊人格，而非鎖死人格",
      desc: "不露臉、不固定人物。別人靠鎖死一致性製造「我認識她」，stillwalking 靠模糊製造「我把自己投射進去」。",
    },
    {
      n: "03",
      title: "最低成本 × 最大投射",
      desc: "只鎖鞋款外型（低成本項），人物刻意放掉。不只是藝術選擇，在成本結構上也天然更便宜。",
    },
    {
      n: "04",
      title: "反電影感 · 台北濕度寫實",
      desc: "拒絕 cinematic、拒絕商業修圖。要的是「某個人真的活過、並且隨手拍下來」的痕跡。",
    },
  ],
};

// ---------- 功能展示 / Features（Pipeline 模組）----------
export const features = {
  kicker: "01 — 系統模組",
  title: "AI Creative Realism Pipeline",
  intro:
    "整套系統不是 prompt 技巧，而是一個把「人類感受」翻譯成「模型可讀視覺」的工程。四個模組各司其職。",
  items: [
    {
      tag: "TRANSLATION LAYER",
      title: "感受 → 視覺機制 翻譯層",
      desc: "同一個世界觀，翻譯成不同 AI 能理解的語言。模型看到「tired urban warmth」不會變累，它會困惑——所以要翻成「warm sodium light, slight underexposure」。",
      meta: "Context Engineering · Prompt Orchestration",
    },
    {
      tag: "REALISM VOCABULARY",
      title: "可信真實感詞庫",
      desc: "把只能感覺的東西，變成 AI 可理解的語言。目前 17+ 筆並持續擴充，重點蒐集台北在地視覺證據。",
      meta: "17+ entries · 持續擴充中",
    },
    {
      tag: "IRON RULES",
      title: "鐵則引擎",
      desc: "所有 AI 都會犯的錯。成本不是 token，是模型要模擬多少世界；命名陷阱會讓模型亂腦補；後製詞不該寫進前製。",
      meta: "5 條鐵則 + 命名陷阱",
    },
    {
      tag: "VOCABULARY BUDGET",
      title: "推理成本分級",
      desc: "atmosphere / mood / camera 是超低成本、latent 巨大 → 主力。physics / consistency lock / 長 motion 是超高成本 → 盡量避免。",
      meta: "7 類成本分級",
    },
  ],
};

// ---------- Realism Vocabulary 展示 ----------
export const vocabulary = {
  kicker: "01.5 — 詞庫切片",
  title: "感受詞 → 視覺機制",
  note: "左邊是給人看的（世界觀、跟自己對齊），右邊才是給模型吃的（實際 prompt）。Translation Layer 翻的不是語言，是感官。",
  pairs: [
    { feel: "tired urban warmth", visual: "warm sodium light, slight underexposure", cat: "光線" },
    { feel: "hesitant framing", visual: "slightly off-center subject, late reframe", cat: "構圖" },
    { feel: "fluorescent humidity", visual: "cool flicker light, faint lens haze", cat: "空氣" },
    { feel: "polluted blacks", visual: "lifted shadows, low contrast blacks", cat: "光線" },
    { feel: "台北在地", visual: "messy overhead utility wires", cat: "質感" },
    { feel: "台北在地", visual: "faint scooter exhaust haze", cat: "空氣" },
    { feel: "使用痕跡", visual: "sun-faded plastic surfaces", cat: "質感" },
    { feel: "果凍效應", visual: "subtle rolling shutter artifacts", cat: "動態" },
    { feel: "王牌詞", visual: "friend filming casually", cat: "構圖" },
  ],
};

// ---------- AI Workflow / 四階段 ----------
export const workflow = {
  kicker: "02 — 工作流",
  title: "核心不是一次神生成，而是降低失敗率",
  intro:
    "AI 影片仍然高成本，真正貴的是重跑、修一致性、修動作、修真實感。所以 stillwalking 把流程切成四段，每段只解一件事。",
  stages: [
    {
      n: "01",
      title: "概念與世界觀",
      tools: "ChatGPT · Claude",
      build: ["命名", "視覺語言", "分類系統", "Reality Layer", "鏡頭規則", "世界觀"],
      note: "先把世界觀定下來，後面所有生成都從這裡長出來。",
    },
    {
      n: "02",
      title: "靜態定錨",
      tools: "GPT Image · Midjourney · Lovart · Flux",
      build: ["主視覺", "光線", "鞋款細節", "角色一致性", "材質真實感"],
      note: "先建立「母體」——一組能定義整個宇宙長相的靜態圖。",
    },
    {
      n: "03",
      title: "短秒數影片",
      tools: "Omni · Runway · Kling",
      build: ["3 秒", "5 秒", "8 秒"],
      note: "不要直接做長片。現階段 AI 影片比較像高級試片系統。",
    },
    {
      n: "04",
      title: "剪輯偽裝",
      tools: "後製 · 社群 UI",
      build: ["黑畫面", "字卡", "freeze frame", "社群 UI", "手機錄屏感", "音效"],
      note: "壓縮感、bitrate、錄屏感不寫進 prompt——模型生不出真壓縮，這些在剪輯階段疊上去。",
    },
  ],
};

// ---------- Roadmap Timeline ----------
export const roadmap = {
  kicker: "03 — 路線圖",
  title: "從世界觀奠基，走到可持續的存在",
  items: [
    {
      phase: "PHASE 00",
      title: "世界觀奠基",
      status: "DONE",
      points: ["專案命名與底層邏輯", "研究框架建立（Notion）", "鐵則 / 詞庫 / 成本分級三大資料庫"],
    },
    {
      phase: "PHASE 01",
      title: "詞庫驗證",
      status: "IN PROGRESS",
      points: ["在真實模型上實跑 Realism Vocabulary", "回填每個詞的「效果」欄", "刪除 cinematic 等世界觀衝突詞"],
    },
    {
      phase: "PHASE 02",
      title: "靜態母體",
      status: "NEXT",
      points: ["建立主視覺與鞋款定錨", "鎖定光線與材質真實感", "確立可重複的視覺語言"],
    },
    {
      phase: "PHASE 03",
      title: "短秒影片",
      status: "PLANNED",
      points: ["3 / 5 / 8 秒測試生成", "剪輯偽裝降低 AI 感", "驗證影片中的時間感與存在感"],
    },
    {
      phase: "PHASE 04",
      title: "可持續存在",
      status: "FUTURE",
      points: ["帳號上線，像真的有人在追蹤的潮流品牌", "穩定更新節奏", "真假無法完全分辨的 AI 視覺存在感"],
    },
  ],
};

// ---------- Tech Stack ----------
export const stack = {
  kicker: "04 — 技術棧",
  title: "不同 AI 不是同一種腦",
  intro: "stillwalking 的技術棧不是單一工具，而是一條把不同模型編排成流程的 AI Pipeline。",
  ai: [
    { name: "Claude / GPT", role: "結構、世界觀、Layer、分析" },
    { name: "Krea", role: "快速測試視覺語言是否有效" },
    { name: "Lovart", role: "建立視覺系統與品牌宇宙" },
    { name: "GPT Image / Midjourney / Flux", role: "靜態定錨與材質真實感" },
    { name: "Omni / Runway / Kling", role: "驗證影片時間感與存在感" },
    { name: "Notion", role: "研究框架、詞庫與 prompt 紀錄" },
  ],
  web: ["Next.js", "TailwindCSS", "Framer Motion", "TypeScript", "Vercel"],
};

// ---------- FAQ ----------
export const faq = {
  kicker: "05 — 常見問題",
  title: "FAQ",
  items: [
    {
      q: "這些畫面是 AI 生成的嗎？",
      a: "是。但 stillwalking 的目標不是炫技，而是讓作品不像「AI 做的」，而像某個人真的活過、並隨手拍下來的。真假能不能分辨，本身就是作品的一部分。",
    },
    {
      q: "為什麼不追求電影感與高畫質？",
      a: "因為 cinematic 會破壞「真實社群裡的某個人」這個前提。stillwalking 要的是手機現場感、不完美對焦、自動曝光呼吸——專業攝影棚感是第一個崩壞信號。",
    },
    {
      q: "為什麼人物刻意模糊、不露臉？",
      a: "鎖死人格製造「我認識她」，模糊人格製造「我把自己投射進去」。後者不僅在情感上更有空間，在生成成本上也天然更便宜——只鎖鞋款，放掉人物。",
    },
    {
      q: "這是藝術還是商業？",
      a: "都是、也都不是。它站在品牌、敘事、真實世界痕跡、AI 生成、社群文化與行為藝術的交集，是一種混合後的新型態影像語言。",
    },
    {
      q: "跟一般 AI 影片帳號差在哪？",
      a: "別人追求一次神生成；stillwalking 追求降低失敗率與可持續更新。差別在於背後有一整套 Translation Layer 與詞庫工程，而不是靠運氣抽卡。",
    },
    {
      q: "可以合作或委託嗎？",
      a: "可以。這套「品牌 DNA → AI 可讀規則 → 生成系統」的方法，能套用到任何想建立可信視覺宇宙的品牌或創作者。歡迎從下方聯絡。",
    },
  ],
};

// ---------- Contact ----------
export const contact = {
  kicker: "06 — 聯絡",
  title: "如果你也在做「可信的虛構存在」",
  body: "合作、委託、或只是想聊聊 AI 合成真實——都歡迎。",
  links: [
    { label: "Email", value: "hello@stillwalking.studio", href: "mailto:hello@stillwalking.studio" },
    { label: "Instagram", value: "@stillwalking", href: "#" },
    { label: "Notion", value: "Research Framework", href: "#" },
  ],
};
