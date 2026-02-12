# Next.js 主要機能リファレンス

## 1. ルーティング

### 静的ルート

```
src/app/page.tsx          → /
src/app/about/page.tsx    → /about
src/app/contact/page.tsx  → /contact
```

### 動的ルート

```
src/app/blog/[slug]/page.tsx → /blog/hello-world, /blog/my-post, ...
```

```tsx
// src/app/blog/[slug]/page.tsx
type Props = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  return <h1>記事: {slug}</h1>;
}
```

### ルートグループ

フォルダ名を `(name)` で囲むと URL に影響しないグループを作れます。

```
src/app/(marketing)/about/page.tsx  → /about
src/app/(marketing)/blog/page.tsx   → /blog
src/app/(dashboard)/settings/page.tsx → /settings
```

---

## 2. データ取得

### サーバーコンポーネントでの取得（推奨）

```tsx
// src/app/users/page.tsx
type User = {
  id: number;
  name: string;
};

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users: User[] = await res.json();

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

### キャッシュ制御

```tsx
// デフォルト: キャッシュする（static）
await fetch(url);

// キャッシュしない（常に最新を取得）
await fetch(url, { cache: "no-store" });

// 一定時間キャッシュ（ISR: Incremental Static Regeneration）
await fetch(url, { next: { revalidate: 60 } }); // 60秒ごと
```

---

## 3. API Routes (Route Handlers)

`src/app/api/` 以下に `route.ts` を配置すると API エンドポイントになります。

```tsx
// src/app/api/hello/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from API!" });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}
```

アクセス: `GET /api/hello`

---

## 4. ミドルウェア

`src/middleware.ts` を配置すると、リクエストの前処理ができます。

```tsx
// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // 例: /dashboard へのアクセスをリダイレクト
  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
```

---

## 5. メタデータ（SEO）

### 静的メタデータ

```tsx
// src/app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Vercel Practice",
  description: "このアプリについての説明",
};

export default function AboutPage() {
  return <h1>About</h1>;
}
```

### 動的メタデータ

```tsx
type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${slug} | Blog`,
  };
}
```

---

## 6. 画像最適化

```tsx
import Image from "next/image";

export default function Avatar() {
  return (
    <Image
      src="/profile.jpg"
      alt="プロフィール画像"
      width={200}
      height={200}
      priority // LCP 画像にはこれを付ける
    />
  );
}
```

`next/image` の利点:
- 自動的に WebP/AVIF に変換
- レスポンシブ対応
- 遅延読み込み（デフォルト）
- CLS（レイアウトシフト）防止

---

## 7. フォント最適化

```tsx
// src/app/layout.tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

`next/font` の利点:
- ビルド時にフォントファイルをダウンロード（外部リクエスト不要）
- レイアウトシフトなし
- プライバシーの向上（Google にリクエストが飛ばない）

---

## 8. loading.tsx と error.tsx

### ローディング UI

```tsx
// src/app/users/loading.tsx
export default function Loading() {
  return <p>読み込み中...</p>;
}
```

`loading.tsx` を置くと、`page.tsx` のデータ取得中に自動的に表示されます（React Suspense を利用）。

### エラー UI

```tsx
// src/app/users/error.tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>エラーが発生しました</h2>
      <p>{error.message}</p>
      <button onClick={reset}>再試行</button>
    </div>
  );
}
```

---

## 参考リンク

- [Routing](https://nextjs.org/docs/app/building-your-application/routing)
- [Data Fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Optimizing](https://nextjs.org/docs/app/building-your-application/optimizing)
