# 鼠鼠盒子 MICEBOX — 官方形象網站

純 HTML / CSS / JavaScript 的靜態網站（無需建置工具），設計目标「小而精緻」的兩頁式品牌站，佈署在 **GitHub Pages**。

## 頁面結構

| 檔案 | 說明 |
|---|---|
| `index.html` | 首頁：主視覺、ABOUT、CHARACTER（角色介紹彈窗）、ARTWORK 藝廊（燈箱上下張切換）、GOODS 商品、相關連結 |
| `experience.html` | 展演經歷（EXHIBITIONS）、品牌聯名合作（COLLABORATIONS）、合作洽詢（CONTACT） |
| `header-footer.js` | 共用頁首/頁尾 Web Component、全站對外連結設定（`SITE_LINKS`）、漢堡選單 / 回到頂端 |
| `images/` | 全部圖片素材 |
| `robots.txt` / `sitemap.xml` / `404.html` / `.nojekyll` | 佈署與 SEO 必備檔案 |

## 本地預覽

直接雙擊 `index.html` 可以看，但「圖片文案 captions.txt」需要透過 HTTP 讀取。
建議用 VS Code 的 **Live Server** 擴充功能，或：

```powershell
python -m http.server 8000   # 然後開啟 http://localhost:8000
```

## GitHub Pages 佈署步驟

1. 在 GitHub 建立一個 repository（例：`micebox`）。
2. 把這個資料夾的所有檔案 push 上去：

   ```powershell
   git init
   git add .
   git commit -m "MICEBOX 官網上線"
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/micebox.git
   git push -u origin main
   ```

3. 到 repo 的 **Settings → Pages**，Source 選 `Deploy from a branch`，Branch 選 `main` / `/(root)`，儲存。
4. 約 1-2 分鐘後網站就會出現在 `https://YOUR_GITHUB_USERNAME.github.io/micebox/`。

## ★ 上線前檢查清單（重要！）

以下佔位字串請用編輯器「全域搜尋取代」一次處理完
（範圍：`index.html`、`experience.html`、`header-footer.js`、`robots.txt`、`sitemap.xml`）：

| 佔位字串 | 替換成 | 出現位置 |
|---|---|---|
| `YOUR_GITHUB_USERNAME` | 你的 GitHub 帳號 | 兩頁 head / sitemap / robots |
| `YOUR_SHOPEE_SHOP` | 蝦皮賣場網址 | header-footer.js、商品卡、商店按鈕 |
| `YOUR_IG_ACCOUNT` | Instagram 帳號 | header-footer.js、連結區、CONTACT |
| `YOUR_FB_PAGE` | Facebook 粉專 | header-footer.js、連結區 |
| `YOUR_LINE_ID` | LINE 官方帳號 ID | 連結區 |
| `YOUR_CONTACT_EMAIL` | 合作信箱 | header-footer.js、experience.html CONTACT |

其他建議：

- [ ] 角色介紹彈窗文案目前是【暫代】：請修改 `index.html` 內嵌腳本最下方的 `CHARACTER_PROFILES`（每個角色的 `taglines` 與 `profile` 三項）。
- [ ] 商品卡目前都連到賣場首頁，之後可換成各商品單頁網址（保留 `utm_` 參數）。
- [ ] `experience.html` 的展演與合作圖片目前有佔位圖，請確認並替換成實際作品照；
      各卡片下方的 `visual-link`（`href="#"`）也請補上實際的展覽/合作報導連結。
- [ ] GA4：移除 `index.html` head 內的註解，把 `G-XXXXXXXXXX` 換成你的評估 ID。
- [ ] Search Console：佈署後用網址前綴驗證 `https://YOUR_GITHUB_USERNAME.github.io/micebox/`，再提交 `sitemap.xml`。
- [ ] OG 分享圖：建議做一張 1200×630 的 `images/og_cover.jpg`，替換 head 內的 `og:image` / `twitter:image`。
- [ ] Hero 大圖 `hero_01.png` 約 2.6MB，建議轉成 WebP（品質 80 左右）後把檔名換掉，行動裝置載入會明顯變快（`hero_01m.png` 為手機版直式構圖）。

## SEO / 導流功能（已完成）

- 兩頁完整 `<head>`：唯一 title、description、canonical、Open Graph、Twitter Card、`lang="zh-Hant-TW"`、favicon。
- 首頁隱藏式唯一 `<h1>`，各區塊標題改為 `<h2>`，內文不再用標題標籤排版。
- `Organization` JSON-LD 結構化資料（`sameAs` 綁定社群帳號）。
- Hero 改用 `<picture>`：手機自動載入直式構圖 + `preload` 加速 LCP。
- 全站圖片補上 `loading="lazy"` / `decoding="async"`，移除空的 `src`，alt 全部改為描述性文字。
- 商品卡直接連蝦皮（UTM 追蹤）、相關連結區變成導流中樞、頁尾新增導流列與合作信箱。
- robots.txt / sitemap.xml / 404.html / .nojekyll 部署檔案齊全。

## UX 互動功能

- ARTWORK 藝廊 / ABOUT 品牌漫畫的燈箱支援**上一張 / 下一張**：‹ › 圓形按鈕、鍵盤左右鍵、手機左右滑動，文案隨圖片切換。
- ≤768px 顯示**漢堡選單**（奶油色下拉面板），點連結 / 點頁面其他處 / 按 Esc 自動收合。
- 全站**回到頂端**按鈕（品牌棕圓形 ↑，捲超過 400px 浮出）。
- **ABOUT 品牌漫畫**：桌面版視差滾動——進入區塊後文案釘選置中（sticky），6 張漫畫洗牌分 **3 組（一次 2 張）**，三組構圖交錯（左高右低 → 左低右略高 → 左低右高），隨滾動一張一張浮現、輕微視差漂移後一起淡出換下一組（無白框、不可點擊、純顯示，每次載入組合不同）；漫畫加大至 **380px**，與中央文案重疊時位於**文字後層**（文字 z-index 較高不遮字）；手機版維持 2 張隨機斜貼。
- **無障礙**：系統開啟「減少動態」時停用平滑捲動與介面過渡動畫（`prefers-reduced-motion`）。
- **角色介紹彈窗**：點擊（或鍵盤 Enter）角色卡開啟，顯示立繪 + 文案；文案為【暫代】，正式版改 `CHARACTER_PROFILES`。
- **CHARACTER 滾動視差**：4 張角色圖隨捲動由小慢慢放大（腳踩定點、像從遠方跑過來，左→右接力錯位長大），圖片長到約 75% 後該卡文案才淡入；肌肉鼠 HAKO 的角色圖為 **1.2 倍**、海獺 RAKO 為 **1.1 倍**（向上溢出、下緣對齊不變）。
- 頁尾與相關連結區新增 **🏷️ LINE 貼圖小舖**（實際上架網址 + UTM 導流參數）。
- **字體整體放大**：兩頁標題與內文尺寸上調（章節標題 36→40px、內文 15–18px 級距各 +1～2px），提升可讀性。
