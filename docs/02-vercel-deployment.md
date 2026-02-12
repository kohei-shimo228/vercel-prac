# Vercel デプロイガイド

## Vercel とは

Vercel は Next.js を最適にホスティングするためのクラウドプラットフォームです。

- **ゼロ設定デプロイ** — Git リポジトリを接続するだけで自動デプロイ
- **プレビューデプロイ** — PR ごとにプレビュー URL が自動生成
- **グローバル CDN** — Edge Network で世界中に高速配信
- **サーバーレス関数** — API Routes が自動的にサーバーレス関数になる

---

## デプロイ手順

### 前提条件

1. [GitHub](https://github.com) のアカウント
2. [Vercel](https://vercel.com) のアカウント（GitHub で無料登録可能）
3. このプロジェクトが GitHub リポジトリにプッシュされていること

### Step 1: Git リポジトリを作成

```bash
# リポジトリを初期化
git init

# すべてのファイルをステージ
git add .

# 初回コミット
git commit -m "Initial commit: Next.js + TypeScript minimal SPA"

# GitHub にリポジトリを作成し、リモートを追加
# (GitHub で新しいリポジトリを作成した後)
git remote add origin https://github.com/<あなたのユーザー名>/vercel-prac.git
git branch -M main
git push -u origin main
```

### Step 2: Vercel にインポート

1. [vercel.com/new](https://vercel.com/new) にアクセス
2. 「Import Git Repository」で GitHub リポジトリを選択
3. **Framework Preset** が `Next.js` になっていることを確認
4. 「Deploy」をクリック

### Step 3: デプロイ完了

- 数十秒〜1分でデプロイが完了
- `https://vercel-prac-xxxx.vercel.app` のような URL が割り当てられる
- 以降、`main` ブランチへの push で自動的に再デプロイされる

---

## プレビューデプロイ

`main` 以外のブランチに push すると、**プレビューデプロイ**が作成されます。

```bash
# 新しいブランチを作成して push
git checkout -b feature/new-page
# ... 変更を加える ...
git add .
git commit -m "Add new page"
git push -u origin feature/new-page
```

- PR を作成すると、Vercel bot がプレビュー URL をコメントしてくれる
- チームメンバーが本番反映前にプレビューで確認できる

---

## 環境変数の設定

### Vercel ダッシュボードから

1. プロジェクト設定 → 「Environment Variables」
2. Key と Value を入力
3. 適用する環境（Production / Preview / Development）を選択

### コードでの使用

```tsx
// サーバーコンポーネント内で使用
const apiUrl = process.env.API_URL;

// クライアントに公開する場合は NEXT_PUBLIC_ プレフィックスを付ける
const publicApiUrl = process.env.NEXT_PUBLIC_API_URL;
```

> **注意**: `NEXT_PUBLIC_` プレフィックスなしの環境変数はサーバー側でのみ利用可能です。

---

## Vercel CLI（オプション）

コマンドラインからもデプロイ可能です。

```bash
# Vercel CLI をインストール
npm i -g vercel

# ログイン
vercel login

# プレビューデプロイ
vercel

# 本番デプロイ
vercel --prod

# 環境変数を追加
vercel env add API_KEY
```

---

## 料金プラン（概要）

| プラン | 価格 | 主な特徴 |
|--------|------|----------|
| Hobby | 無料 | 個人プロジェクト、商用利用不可 |
| Pro | $20/月 | チーム開発、商用利用可、高速ビルド |
| Enterprise | カスタム | SLA、高度なセキュリティ |

> 個人の練習・学習目的なら **Hobby プラン（無料）** で十分です。

---

## 参考リンク

- [Vercel 公式ドキュメント](https://vercel.com/docs)
- [Vercel CLI リファレンス](https://vercel.com/docs/cli)
- [Vercel ダッシュボード](https://vercel.com/dashboard)
