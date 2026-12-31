# 42-Urania

**GemiClokPT-42 Urania** の発表を描いた、日英対応の非公式パロディ作品です。GOpenXAI∞ は架空の企業です。実在する企業との提携や承認はありません。デモは固定回答で、登録・課金・外部AIへの送信はありません。

## 編集したい場所から探す

| 編集する内容 | ファイル |
| --- | --- |
| タブの初期タイトル、検索向けの説明、読み込み順 | [index.html](index.html) |
| 共通のモデル名、ナビ、ヘッダー、フッター、注意書き | [shared.js](js/shared.js) |
| トップ画面、発表記事、推薦コメント、比較デモ | [home.js](js/home.js) |
| 機能一覧・詳細、炎と太陽の図、使用量メーター | [features.js](js/features.js) |
| 指標、比較表、グラフ、実験条件 | [benchmarks.js](js/benchmarks.js) |
| 料金、プラン名、各プランの説明 | [pricing.js](js/pricing.js) |
| システムカード、命名の由来 | [system.js](js/system.js) |
| 論考と架空のSNS投稿 | [journal.js](js/journal.js) |
| 「Urania を試す」の質問と回答、ダイアログ | [demo.js](js/demo.js) |
| ページ切替、言語切替、クリック時の処理、プレスキット | [app.js](js/app.js) |

通常は `t('日本語', 'English')` の順です。機能は `features` と `jpFeatures`、論考は `essays` と `jpEssays`、投稿は `posts` と `jpPosts` の同じ位置が対応します。番号でリンクしているため、新しい項目は末尾に足すと既存リンクを維持できます。

## 見た目と画像

- [base.css](css/base.css) で配色・書体・ナビ、[home.css](css/home.css) で星空・タイトル・記事の余白を調整します。
- [components.css](css/components.css) は料金表・グラフ・フッター・ダイアログ用です。[responsive.css](css/responsive.css) に画面幅ごとの設定、[pages.css](css/pages.css) に個別ページや追加の上書き設定があります。
- [assets](assets/) 内の brand-dark.svg は暗いヘッダー用、brand.svg は明るいフッター用、favicon.svg はタブ用です。
- poster.svg と wordmark.svg は単体で保存できる配布用の画像です。ロゴやモデル名の図形を内蔵しているので、変更時には個別に更新してください。art.svg はトップの天体図、sky.svg は背景、scholars.webp は推薦欄の画像です。

## 表示確認

フォルダ構成を保って index.html をブラウザで開きます。ビルドは不要です。日英を切り替えて、変更したページとスマートフォン幅での表示を確認してください。共有部品を最初に、画面を起動する app.js を最後に読み込みます。
