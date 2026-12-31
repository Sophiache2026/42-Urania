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
| 論考のタイトル・要約・著者・公開日・読了時間 | [articles/index.js](articles/index.js) |
| 架空のSNS投稿と引用 | [social/posts.js](social/posts.js) |
| 読みものの一覧・本文表示・目次・読了バー | [journal.js](js/journal.js) |
| 「Urania を試す」の質問と回答、ダイアログ | [demo.js](js/demo.js) |
| ページ切替、言語切替、クリック時の処理、プレスキット | [app.js](js/app.js) |

通常は `t('日本語', 'English')` の順です。機能は `features` と `jpFeatures`、投稿は `posts` と `jpPosts` の同じ位置が対応します。番号でリンクしているため、新しい項目は末尾に足すと既存リンクを維持できます。

## 論考の本文を編集する

| 論考 | 日本語 | English | URLの末尾 |
| --- | --- | --- | --- |
| リセットの歩みを律するべきだ　第42部 | [ja.md](articles/reset-42/ja.md) | [en.md](articles/reset-42/en.md) | `#essay/reset-42` |
| あなたを愛せない機械たち | [ja.md](articles/cannot-love/ja.md) | [en.md](articles/cannot-love/en.md) | `#essay/cannot-love` |
| 待つことの緊急性 | [ja.md](articles/urgency/ja.md) | [en.md](articles/urgency/en.md) | `#essay/urgency` |

黒曜（Obsidian）で本文を書き、各言語のファイルに保存します。日英で段落数や章立てが違っても大丈夫です。タイトルは一覧のデータから表示します。本文は最初の段落から書き始めます。

- 空行で段落を区切ります。`## 見出し` と `### 小見出し` から目次が自動生成されます。
- 引用は `> 引用文`、脚注は本文に `[^1]`、別の段落に `[^1]: 注釈の内容` と書きます。表・斜体・太字も使えます。生のHTML、Obsidian独自の埋め込みやウィキリンクには対応していません。
- 新しい論考は articles の中に英小文字とハイフンなどでフォルダを作り、ja.md と en.md を入れます。articles/index.js の末尾に既存の項目を複製し、id をフォルダ名に合わせます。従来の番号リンクを保つため先頭3件の順序を維持してください。
- date は公開日を決めたら YYYY-MM-DD の文字列で設定します。null は非表示です。minutes は作中の読了時間で、全文掲載時は excerpt を false にします。summary は一覧の紹介文です。

### 公開版と手元でのプレビュー

GitHub Pages では記事を開いたときに選択言語の Markdown を読み込みます。本文の更新だけなら該当する md の変更で反映されます。手元でもリポジトリ直下で `python -m http.server 8000 --bind 127.0.0.1` を実行し、ブラウザで http://127.0.0.1:8000/ を開くと同じ動きになります。

index.html を直接開く場合だけ、ブラウザのファイル制限に対応するため articles/offline.js の控えを使います。本文を編集したら、直接開く版の控えはリポジトリ直下で `node articles/offline.cjs` を実行して更新できます。控えの手編集は不要です。

## 見た目と画像

- [accents.css](css/accents.css) は機能名のグラデーション、[journal.css](css/journal.css) は論考の組版を指定します。

- [base.css](css/base.css) で配色・書体・ナビ、[home.css](css/home.css) で星空・タイトル・記事の余白を調整します。
- [components.css](css/components.css) は料金表・グラフ・フッター・ダイアログ用です。[responsive.css](css/responsive.css) に画面幅ごとの設定、[pages.css](css/pages.css) に個別ページや追加の上書き設定があります。
- [assets](assets/) 内の brand-dark.svg は暗いヘッダー用、brand.svg は明るいフッター用、favicon.svg はタブ用です。
- poster.svg と wordmark.svg は単体で保存できる配布用の画像です。ロゴやモデル名の図形を内蔵しているので、変更時には個別に更新してください。art.svg はトップの天体図、sky.svg は背景、scholars.webp は推薦欄の画像です。

## 表示確認

フォルダ構成を保って index.html をブラウザで開きます。ビルドは不要です。日英を切り替えて、変更したページとスマートフォン幅での表示を確認してください。共有部品を最初に、画面を起動する app.js を最後に読み込みます。

## Markdown 表示ライブラリ

[markdown-it](vendor/markdown-it-LICENSE.txt) と [markdown-it-footnote](vendor/markdown-it-footnote-LICENSE.txt) を同梱しています。いずれも MIT ライセンスです。
