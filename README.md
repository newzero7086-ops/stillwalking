# stillwalking — 官方網站

> 用 AI 建立一種「真假無法完全分辨」的視覺存在感。
> An AI Synthetic Realism project. Next.js + TailwindCSS + Framer Motion.

一個陌生人一進站就能讀懂的單頁網站：這個 AI 在做什麼、做到哪、技術架構、未來方向、視覺風格與核心價值。深色科技風，視覺系統直接長在專案自己的詞彙上（polluted blacks、sodium light、green-tinted fluorescent、台北濕度寫實）。

---

## 技術棧

- **Next.js 14**（App Router）
- **TailwindCSS 3**
- **Framer Motion 11**（進場動畫、捲動揭露、FAQ 手風琴）
- **TypeScript**
- 字體以 `<link>` 載入 Google Fonts（Noto Serif TC / Noto Sans TC / JetBrains Mono），離線也能 build
- 可直接部署 **Vercel**

---

## 檔案結構

```
stillwalking-site/
├── app/
│   ├── layout.tsx        # 全站 layout、字體載入、SEO metadata
│   ├── page.tsx          # 首頁，組裝所有區塊
│   └── globals.css       # 底色氛圍、film grain、捲軸、基礎排版
├── components/
│   ├── Nav.tsx           # 固定導覽列（捲動變色 + 手機選單）
│   ├── Hero.tsx          # 主視覺 Hero（staggered 進場）
│   ├── SectionHead.tsx   # 共用的區塊標題
│   ├── Reveal.tsx        # Framer Motion 捲動揭露包裝
│   ├── Concept.tsx       # 核心價值（這是什麼 + 四根支柱）
│   ├── Features.tsx      # 系統模組（Pipeline 四模組）
│   ├── Vocabulary.tsx    # 感受詞 → 視覺機制 對照表
│   ├── Workflow.tsx      # AI 工作流四階段
│   ├── Roadmap.tsx       # 路線圖時間軸（含狀態）
│   ├── TechStack.tsx     # 技術棧（AI 編排 + 網站技術）
│   ├── Faq.tsx           # FAQ 手風琴
│   ├── Contact.tsx       # 聯絡區塊
│   └── Footer.tsx        # 頁尾
├── lib/
│   └── content.ts        # ★ 所有文案集中在這裡，改字只改這個檔案
├── public/               # 靜態資源（放圖片 / favicon）
├── tailwind.config.ts    # 色票、字體、動畫定義
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── .gitignore
```

---

## 本機開發

需要 **Node.js 18.17+**。

```bash
npm install        # 安裝依賴
npm run dev        # 開發模式，預設 http://localhost:3000
npm run build      # 產生正式版
npm run start      # 啟動正式版
```

---

## 改文案 / 改設計

- **改所有文字**：只動 `lib/content.ts`。標語、四大支柱、模組說明、工作流、路線圖、FAQ、聯絡方式全在裡面，不必碰元件程式碼。
- **改顏色**：`tailwind.config.ts` 的 `colors`。核心色：`ink`（底）、`bone`（字）、`sodium`（暖橘）、`fluo`（螢光綠）。
- **改字體**：改 `app/layout.tsx` 的 Google Fonts `<link>`，再改 `app/globals.css` 的 `--font-*` 變數。
- **改顆粒強度**：`app/globals.css` 的 `--grain-opacity`（預設 0.05）。
- **聯絡資訊**：`lib/content.ts` 的 `contact.links`（Email / IG / Notion 都是佔位，記得換成你的）。

---

## 部署到 Vercel

### 方法 A：從 GitHub 匯入（推薦，最簡單）

1. 先把專案推上 GitHub（見下一節）。
2. 到 [vercel.com](https://vercel.com) 用 GitHub 帳號登入。
3. 點 **Add New → Project**，選你的 repo，按 **Import**。
4. Framework 會自動偵測為 **Next.js**，其他設定全部保持預設，按 **Deploy**。
5. 約一分鐘後拿到網址（`xxx.vercel.app`）。之後每次 `git push` 都會自動重新部署。

### 方法 B：用 Vercel CLI（不經過 GitHub）

```bash
npm i -g vercel      # 安裝 CLI
cd stillwalking-site
vercel               # 第一次會問幾個問題，全部按 Enter 用預設即可
vercel --prod        # 正式上線
```

> 不需要任何環境變數。這是純前端靜態站，開箱即部署。

---

## 上傳到 GitHub

### 方法 A：命令列（git）

```bash
cd stillwalking-site
git init
git add .
git commit -m "init: stillwalking official site"
git branch -M main

# 先到 github.com 建一個「空的」新 repo（不要勾 README / .gitignore）
# 然後把下面網址換成你的 repo 網址：
git remote add origin https://github.com/你的帳號/stillwalking-site.git
git push -u origin main
```

之後要更新：

```bash
git add .
git commit -m "update copy"
git push
```

### 方法 B：GitHub Desktop（不想碰指令）

1. 下載安裝 [GitHub Desktop](https://desktop.github.com)。
2. **File → Add Local Repository**，選 `stillwalking-site` 資料夾。
3. 它會提示尚未是 git repo，點 **create a repository**。
4. 填名稱 → **Create Repository** → 左下角 **Commit** → 右上角 **Publish repository**。
5. 完成後即可在 Vercel 用「方法 A」匯入。

> `.gitignore` 已設定好，`node_modules` 與 `.next` 不會被上傳。

---

## 注意

- 站上的 Email、IG、Notion 連結為佔位字串，請在 `lib/content.ts` 換成真實資訊。
- 若要加 favicon，把 `icon.png` 放進 `app/` 資料夾，Next.js 會自動套用。
- 路線圖的狀態（DONE / IN PROGRESS / NEXT…）也在 `lib/content.ts`，進度推進時直接改字串即可。
