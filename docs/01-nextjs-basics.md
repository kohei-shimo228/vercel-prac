# Next.js 基礎ガイド

## Next.js とは

Next.js は React ベースのフルスタック Web フレームワークです。Vercel が開発・メンテナンスしており、以下の特徴があります。

- **ファイルベースルーティング** — `app/` ディレクトリの構造がそのまま URL になる
- **サーバーコンポーネント** — デフォルトでサーバー側レンダリング（React Server Components）
- **自動コード分割** — ページ単位で JavaScript を最適化
- **TypeScript サポート** — ゼロ設定で TypeScript が使える

---

## プロジェクト構成

```
vercel-prac/
├── src/
│   └── app/
│       ├── layout.tsx    ← ルートレイアウト（全ページ共通）
│       ├── page.tsx      ← ホームページ ( / )
│       └── globals.css   ← グローバルスタイル
├── docs/                 ← このドキュメント
├── package.json
├── tsconfig.json
├── next.config.ts
└── .gitignore
```

---

## App Router の基本

Next.js 13 以降で導入された **App Router** を使っています。

### ページの追加方法

新しいページを追加するには、`src/app/` の下にフォルダと `page.tsx` を作ります。

```
src/app/about/page.tsx   →  /about
src/app/blog/page.tsx    →  /blog
src/app/blog/[slug]/page.tsx → /blog/:slug（動的ルート）
```

### page.tsx の例

```tsx
export default function AboutPage() {
  return (
    <main>
      <h1>About</h1>
      <p>このページは /about でアクセスできます。</p>
    </main>
  );
}
```

### layout.tsx

`layout.tsx` はそのディレクトリ配下のすべてのページに適用される共通レイアウトです。

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
```

---

## サーバーコンポーネント vs クライアントコンポーネント

| 項目 | Server Component (デフォルト) | Client Component |
|------|-------------------------------|-------------------|
| 宣言 | 特になし | ファイル先頭に `"use client"` |
| useState/useEffect | 使えない | 使える |
| ブラウザ API | 使えない | 使える |
| データ取得 | `async/await` で直接 | `useEffect` や SWR 等 |
| バンドルサイズ | JS がクライアントに送られない | JS がクライアントに送られる |

### 使い分けの指針

- **インタラクティブな操作が必要** → `"use client"`
- **データを表示するだけ** → Server Component のまま
- **迷ったら** → Server Component にして、必要な部分だけ Client Component に切り出す

---

## 開発コマンド

```bash
# 開発サーバーを起動（ホットリロード付き）
npm run dev

# 本番ビルド
npm run build

# 本番サーバーを起動
npm run start

# リント実行
npm run lint
```

---

## 参考リンク

- [Next.js 公式ドキュメント](https://nextjs.org/docs)
- [Next.js チュートリアル](https://nextjs.org/learn)
- [App Router ドキュメント](https://nextjs.org/docs/app)
