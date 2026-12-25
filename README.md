# STUBS 🎬

**YOUR MOVIE TICKET LOG** — 観た映画を「映画の半券」として記録・コレクションできる Web アプリです。

🔗 **デモ：** https://stubs-psi.vercel.app
（「START AS GUEST」から、登録なしでサンプルデータ入りの状態を試せます）

![STUBS のスクリーンショット](docs/screenshot.png)

---

## 概要

観た映画を、ネオンサインと半券をモチーフにしたデザインで記録できるアプリです。
作品名を検索すると、ポスター・英題・公開年・上映時間・ジャンル・あらすじが TMDB から自動で入ります。
観た日・観た場所・評価・感想を添えて、自分だけの半券を発行できます。

データはクラウド（Supabase）に保存されるので、**PC とスマホで同じ記録を見られます**。

## 主な機能

- **ログイン**
  - **ゲスト**：登録なしですぐに始められます。約60本のサンプル半券が入った状態で体験できます
  - **メール（マジックリンク）**：パスワードなし。メールに届いたリンクを押すだけでログインできます
  - **ログアウト**：ゲストの場合は「データが消えます」と確認を出します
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

| 分類           | 技術                                          |
| -------------- | --------------------------------------------- |
| フロントエンド | React / Vite / React Router                   |
| スタイル       | CSS（BEM 記法・CSS 変数）                     |
| 認証           | Supabase Auth（匿名ログイン・マジックリンク） |
| データベース   | Supabase（PostgreSQL・RLS・トリガー）         |
| 外部 API       | TMDB API                                      |
| サーバー       | Vercel Serverless Functions                   |
| ホスティング   | Vercel（`main` への push で自動デプロイ）     |
| デザイン       | Figma                                         |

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

一方、Supabase の URL と **publishable key** は、ブラウザで使うことを前提にした公開用の値なので `VITE_` で渡しています。
データは次の RLS で守っています。

### 2. RLS で「本人のデータだけ」に制限

Supabase の **Row Level Security** で、`stubs` テーブルの読み書きを**ログインしている本人の行だけ**に制限しています。

- `user_id` の初期値を `auth.uid()` にしているので、アプリからは `user_id` を送っていません
- 他の人の `id` を指定して更新・削除しようとしても、データベース側で弾かれます

### 3. ゲスト用サンプルデータをデータベースのトリガーで作成

ゲストで始めた人にもアプリの雰囲気が伝わるよう、サンプルの半券を最初から入れています。

```
ゲストユーザーが作られる（auth.users）
        ↓ トリガー
お手本テーブル（sample_stubs）から、その人の stubs にコピー
```

最初はアプリ側（React）で入れる方法を考えましたが、

- ログイン直後の読み込みと、サンプルの追加の**順番がずれて**空っぽに見える
- 開発中は StrictMode で処理が2回動き、**サンプルが2セット**入ってしまう

という問題があったため、**ユーザーが作られた瞬間にデータベースの中で処理する**形にしました。
`sample_stubs` は RLS を有効にしてルールを作らないことで、アプリからは読み書きできないようにしています。

### 4. 空の日付の扱い

アプリの中では空の日付を `""`、データベースでは `null` で扱っています。
`src/api/stubs.js` の `toRow` / `fromRow` で、**データベースとやりとりするときだけ変換**することで、画面側のコードを変えずに保存先を localStorage から Supabase に切り替えました。

### 5. 半券のデザインを CSS で再現

- 半券の丸い切り欠きは、画像を使わず **CSS の `mask` と `radial-gradient`** で作っています
- スマホでは、ミシン目の向き（縦 → 横）と切り欠きの位置を、media query で切り替えています

### 6. 日本語入力・スマホへの配慮

- 検索欄で Enter を押すと検索しますが、**日本語の変換を確定する Enter では検索しない**ようにしています（`isComposing` で判定）
- iPhone の Safari / Chrome で日付の入力欄がはみ出す問題を、Grid の `minmax(0, 1fr)` などで修正しました

### 7. アクセシビリティ

- アイコンだけのボタンに `aria-label` を付けています
- メニューの開閉状態を `aria-expanded`、選択中のボタンを `aria-pressed` で伝えています

## ディレクトリ構成

```
stubs/
├── api/
│   └── tmdb.js          # TMDB へ中継するサーバーレス関数
├── src/
│   ├── api/
│   │   ├── stubs.js     # Supabase の stubs テーブルを読み書きする関数
│   │   └── tmdb.js      # ブラウザから /api/tmdb を呼ぶ関数
│   ├── lib/
│   │   └── supabase.js  # Supabase クライアント
│   ├── components/      # Stub・Button・Tab・Layout などの部品
│   ├── pages/           # List・Detail・StubForm・Stats・Login
│   ├── styles/          # CSS 変数など
│   └── utils/
├── docs/                # スクリーンショット・TODO
└── vercel.json          # React Router 用のリライト設定
```

## ローカルでの起動方法

```bash
git clone https://github.com/yuuuu02030-glitch/stubs.git
cd stubs
npm install
```

プロジェクトの直下に `.env` を作り、次の3つを設定します。

```
TMDB_TOKEN=TMDBのAPI読み取りアクセストークン
VITE_SUPABASE_URL=SupabaseのプロジェクトURL
VITE_SUPABASE_PUBLISHABLE_KEY=Supabaseのpublishable key
```

Supabase 側では、`stubs` テーブル・RLS のルール・ゲスト用のトリガーを作成し、Authentication で **Anonymous sign-ins** を有効にしておきます。

サーバーレス関数も一緒に動かすため、`npm run dev` ではなく **Vercel CLI** で起動します。

```bash
npm i -g vercel
vercel dev
```

## 今後やりたいこと

- [ ] 匿名ログインに CAPTCHA を追加する（ボット対策）
- [ ] 再読み込み時に一瞬「半券0枚」の画面が映るのを直す
- [ ] PC で画面幅に合わせて半券の列数や大きさが変わるレイアウト

## クレジット

![TMDB](src/assets/tmdb-logo.svg)

This product uses the TMDB API but is not endorsed or certified by TMDB.
映画の情報と画像は [TMDB](https://www.themoviedb.org/) から取得しています。
