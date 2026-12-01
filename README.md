# Violet's MIS Lab

**資訊管理知識庫｜從理論到實務**

*Information Systems Knowledge Base · From Theory to Practice*

[🌐 Live Website](https://violet720.github.io/violet-mis-lab/) · [GitHub Repository](https://github.com/violet720/violet-mis-lab)

## About｜專案簡介

Violet's MIS Lab 是一個以繁體中文為主的個人資訊管理（Management Information Systems, MIS）學習與知識整理平台。

從公共行政的組織與管理視角出發，我希望進一步理解資訊科技如何改善組織流程、協助決策，以及促進不同專業角色之間的溝通。

因此，我以 Docusaurus 建立這座持續更新的知識庫，將學習過程中的概念、架構與思考整理成易於查閱的數位內容。

這不只是課堂筆記，也是我探索**資訊系統、需求分析與數位產品開發**的實作專案。

## Problem Statement｜希望解決的問題

在跨領域學習資訊管理的過程中，我觀察到三個需要改善的學習問題：

1. **知識分散，缺乏整體架構**：MIS、SDLC、ERP、資訊安全等主題常分別出現在課程、教材與個人筆記中，不容易建立概念之間的連結。
2. **理論與實務存在落差**：理解名詞不等於知道如何運用。若缺少企業情境或流程案例，較難判斷資訊系統實際能解決什麼問題。
3. **學習成果不易持續整理與回顧**：零散筆記不利於更新、查找，也難以追蹤自己對各主題的理解如何逐步深化。

**目前的解決方式：** 以 Docusaurus 建立一個有導覽架構、可版本管理、可持續更新的公開知識庫，將概念整理、案例思考與研究筆記放在同一個平台。

> **專案範圍：** MIS Lab 目前是個人學習與知識整理網站，尚非企業資訊系統或已完成使用者驗證的教學產品；上述問題是設計動機，而非已量化證明的改善成效。

## Objectives｜專案目標

- **Knowledge Organization**：將分散的 MIS 概念整理成具層次且可持續擴充的學習內容。
- **Theory to Practice**：思考資訊系統如何應用於企業流程、跨部門協作與問題解決。
- **Digital Product Development**：從內容規劃、資訊架構到網站建置、測試與部署，完成可公開瀏覽的數位作品。
- **Cross-disciplinary Learning**：記錄從公共行政延伸至資訊管理的學習歷程與專業探索。

## Knowledge Areas｜知識架構

網站持續整理與補充以下資訊管理領域：

| 主題 | 探索重點 |
|---|---|
| MIS Foundations | 管理資訊系統的基本概念與組織應用 |
| Systems Development (SDLC) | 系統開發流程與需求分析 |
| Enterprise Systems (ERP) | 企業流程整合與系統導入 |
| Information Security | 資訊安全基礎與 CIA 三要素 |
| Project Management | 專案規劃、協作與風險思考 |
| Research Notes | 文獻閱讀、研究問題與學習反思 |

*本專案持續建置中，各主題的內容完整度可能不同。*

## My Contributions｜專案實作與個人貢獻

- **Content Strategy & Information Architecture**：規劃知識分類、文件組織、文章呈現與閱讀架構。
- **Web Design & UI Customization**：調整網站視覺風格、版面與介面細節，兼顧閱讀清晰度。
- **AI-Assisted Development**：運用生成式 AI 輔助程式設定與問題排查；負責需求定義、內容編排、測試與結果確認。
- **Version Control & Deployment**：使用 Git／GitHub 管理專案，並透過 GitHub Actions 與 GitHub Pages 發布網站。

## Tech Stack｜技術與工具

| Category | Tools |
|---|---|
| Static Site Generator | Docusaurus |
| Frontend / Styling | React、CSS |
| Content | Markdown / MDX |
| Version Control | Git、GitHub |
| CI/CD & Hosting | GitHub Actions、GitHub Pages |
| Development Support | AI-Assisted Development |

## Local Development｜本機開發

環境需求：Node.js 20 或以上版本、npm。

```bash
git clone https://github.com/violet720/violet-mis-lab.git
cd violet-mis-lab
npm ci
npm run start
```

正式建置：

```bash
npm run build
```

本機預覽正式版本：

```bash
npm run serve
```

## Deployment｜網站部署

本專案使用 GitHub Pages 發布，並透過 GitHub Actions 執行自動化建置與部署。

當部署工作流程監聽的 `main` 分支收到更新時，GitHub Actions 會安裝依賴、建置 Docusaurus 網站並發布至 GitHub Pages。

**Live Website:** https://violet720.github.io/violet-mis-lab/

## Current Limitations & Roadmap｜目前限制與優化方向

| 優先順序 | 目前限制／待改善處 | 預計優化方式 | 預期成果 |
| --- | --- | --- | --- |
| **P1** | 文件與導覽結構仍需整理 | 清理不必要的 Docusaurus 範例、統一分類與檔名，檢查內部連結 | 讓讀者能順利找到主要文章 |
| **P1** | 知識內容尚在累積 | 先補齊 MIS、SDLC、ERP、資訊安全等核心概念，統一文章格式 | 建立清楚、可持續擴充的知識基礎 |
| **P2** | 理論與實務案例連結不足 | 在文章加入「問題情境 → 核心概念 → 解決思路 → 限制與反思」 | 不只解釋名詞，也呈現如何應用 |
| **P2** | 研究與需求分析內容仍在探索 | 新增需求澄清、跨部門溝通與系統導入的情境分析筆記 | 逐步建立資管研究與系統分析作品 |
| **P3** | 閱讀體驗仍有改善空間 | 檢查手機版排版、文章目錄、交叉連結與搜尋需求 | 提升閱讀與查找效率 |
| **P3** | 尚未建立系統性的外部回饋 | 邀請少量讀者試讀，蒐集找資料是否順暢、內容是否易懂等意見 | 依實際回饋決定優先改善事項 |

**近期完成標準（規劃中）：**

- [ ] 確認主要文章都能從導覽列順利進入，沒有失效連結
- [ ] 統一核心文章的標題、定義、實務案例與延伸思考格式
- [ ] 至少完成一篇從實際企業問題切入的需求分析案例
- [ ] 檢查手機與桌面版的閱讀體驗

## Project Perspective｜專案理念

**From Real-World Problems to Practical Solutions.**

我希望透過這個專案，把抽象的管理與資訊概念整理成可理解、可應用、可持續改善的知識。

Violet's MIS Lab 也是我走向資訊管理、系統分析與數位產品領域的學習紀錄。

---

Created & maintained by [Violet](https://github.com/violet720)

*Independent Learning Project · Work in Progress*
