# princess-payday

公主出糧日子計算 PWA：輸入出糧日期，計出今期糧係幾多號至幾多號。

計法：由出糧日之前最近嗰個星期五開始，連埋嗰日向前數 28 日。例如 2026-12-24 出糧，糧期係 2026-11-21 至 2026-12-18。規則喺 `period.js`。

純 HTML、CSS、JavaScript，唔使 build，由 GitHub Pages 直接供應。本機試用：`python3 -m http.server`。
