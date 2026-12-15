# DevFest Taipei 2026 逐字稿與分享報告

DevFest Taipei 2026（2026-12-13，台大）其中 11 場的分享報告，以及部分場次的逐字稿。

報告網頁：<https://erichaung.github.io/DevFest-2026/>

## 檔案位置

| 路徑 | 內容 |
| --- | --- |
| [Markdown](Markdown/) | 逐字稿，檔名是場次編號，不含 06、07、09 三場。語音辨識後校訂的版本，沒有逐句核聽，引用前請先看每份開頭的說明。 |
| [DevFest_Taipei_2026_分享報告.md](DevFest_Taipei_2026_分享報告.md) | 分享報告全文：簡單版加上逐場的重點與借鏡。 |
| [site](site/) | 把報告和逐字稿轉成網頁的腳本與樣式。 |
| [docs](docs/) | 產生出來的網頁，GitHub Pages 從這裡發佈。 |

## 更新網頁

改了報告或逐字稿以後，重新產生 `docs/` 再 commit、push。

```powershell
Set-Location site
npm ci
npm run build
```

`build.js` 依賴報告裡的固定格式，例如每場的「適合誰讀」「閱讀價值」「深入程度」三行。格式對不上時會直接報錯，不會產出缺內容的頁面。
