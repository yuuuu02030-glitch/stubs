# STUBS 🎬

**YOUR MOVIE TICKET LOG** — 観た映画を「映画の半券」として記録・コレクションできる Web アプリです。

🔗 **デモ：** https://stubs-psi.vercel.app

![STUBS のスクリーンショット](docs/screenshot.png)

---

## 概要

観た映画を、ネオンサインと半券をモチーフにしたデザインで記録できるアプリです。
作品名を検索すると、ポスター・英題・公開年・上映時間・ジャンル・あらすじが TMDB から自動で入ります。
観た日・観た場所・評価・感想を添えて、自分だけの半券を発行できます。

## 主な機能

- **半券の登録・編集・削除**
  - TMDB の作品検索から選ぶだけで、作品情報が自動で入ります
  - 入力中の内容を、半券のプレビューでリアルタイムに確認できます
- **WATCHED / WATCHLIST**
  - 「観た作品」と「観たい作品」をタブで切り替えられます
  - 半券には観た順に `NO.001` から番号が付きます
- **並び替え**：新しい順・古い順など
- **詳細ページ**：ポスター、英題、公開年、上映時間、ジャンル、あらすじ、メモを表示します
- **STATS（記録）**：年ごと（2026 / 2025 / ALL）に切り替えて、次の項目を表示します
  - 観た本数・平均評価・映画館で観た割合
  - 月別グラフ（今月の棒がネオンのように光ります）
  - ジャンル TOP5
  - BEST 3
- **レスポンシブ対応**：スマホではハンバーガーメニューに切り替わります

## 使用技術

| 分類           | 技術                                      |
| -------------- | ----------------------------------------- |
| フロントエンド | React / Vite / React Router               |
| スタイル       | CSS（BEM 記法・CSS 変数）                 |
| API            | TMDB API                                  |
| サーバー       | Vercel Serverless Functions               |
| ホスティング   | Vercel（`main` への push で自動デプロイ） |
| データ保存     | localStorage                              |
| デザイン       | Figma                                     |

## 工夫したところ

### 1. API トークンをブラウザに出さない設計

Vite では `VITE_` で始まる環境変数がビルド時に JS へ埋め込まれ、公開サイトでは誰でも読めてしまいます。
そこで、TMDB へのリクエストは **Vercel のサーバーレス関数（`api/tmdb.js`）を経由**するようにしました。

```
ブラウザ ──→ /api/tmdb ──(トークン付き)──→ TMDB
                ↑ トークンはサーバー側の環境変数にだけ存在
```

- トークンは Vercel に **Secret** として保存し、ブラウザ側のコードには一切含めていません
- 関数が他の用途に悪用されないよう（オープンプロキシ対策）、**呼び出せるパスを「作品検索」と「作品詳細」だけに制限**しています

### 2. 半券のデザインを CSS で再現

- 半券の丸い切り欠きは、画像を使わず **CSS の `mask` と `radial-gradient`** で作っています
- スマホでは、ミシン目の向き（縦 → 横）と切り欠きの位置を、media query で切り替えています

### 3. 日本語入力への配慮

検索欄で Enter を押すと検索しますが、**日本語の変換を確定する Enter では検索しない**ようにしています（`isComposing` で判定）。

### 4. アクセシビリティ

- アイコンだけのボタンに `aria-label` を付けています
- メニューの開閉状態を `aria-expanded`、選択中のボタンを `aria-pressed` で伝えています

## ディレクトリ構成

```
stubs/
├── api/
│   └── tmdb.js          # TMDB へ中継するサーバーレス関数
├── src/
│   ├── api/tmdb.js      # ブラウザから /api/tmdb を呼ぶ関数
│   ├── components/      # Stub・Button・Tab などの部品
│   ├── pages/           # List・Detail・StubForm・Stats・Login
│   ├── styles/          # CSS 変数など
│   └── utils/
└── vercel.json          # React Router 用のリライト設定
```

## ローカルでの起動方法

```bash
git clone https://github.com/yuuuu02030-glitch/stubs.git
cd stubs
npm install
```

プロジェクトの直下に `.env` を作り、TMDB の API 読み取りアクセストークンを設定します。

```
TMDB_TOKEN=あなたのTMDBトークン
```

サーバーレス関数も一緒に動かすため、`npm run dev` ではなく **Vercel CLI** で起動します。

```bash
npm i -g vercel
vercel dev
```

## 今後やりたいこと

- [ ] Supabase でデータを保存して、PC とスマホで同期する
- [ ] ログイン・ログアウト機能（現在は画面のみ）
- [ ] PC で画面幅に合わせて半券の列数や大きさが変わるレイアウト

## クレジット

![TMDB](src/assets/tmdb-logo.svg)

This product uses the TMDB API but is not endorsed or certified by TMDB.
映画の情報と画像は [TMDB](https://www.themoviedb.org/) から取得しています。
