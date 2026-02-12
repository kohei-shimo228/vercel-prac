# Tips & トラブルシューティング

## よくあるエラーと対処法

### 1. `"use client"` 忘れ

**エラー例:**
```
Error: useState only works in Client Components.
Add the "use client" directive at the top of the file to use it.
```

**対処法:** ファイルの先頭に `"use client"` を追加する。

```tsx
"use client"; // ← これを追加

import { useState } from "react";
```

---

### 2. ハイドレーションエラー

**エラー例:**
```
Error: Hydration failed because the initial UI does not match what was rendered on the server.
```

**よくある原因:**
- `Date.now()` や `Math.random()` をレンダリング中に直接使っている
- ブラウザ拡張機能が DOM を書き換えている
- `<p>` の中に `<div>` がある等、不正な HTML ネスト

**対処法:**
```tsx
"use client";
import { useState, useEffect } from "react";

export default function TimeDisplay() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);

  return <p>{time || "読み込み中..."}</p>;
}
```

---

### 3. `Module not found` エラー

**対処法:**
```bash
# node_modules を削除して再インストール
rm -rf node_modules .next
npm install
```

Windows の場合:
```powershell
Remove-Item -Recurse -Force node_modules, .next
npm install
```

---

### 4. ポートが使用中

**エラー例:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**対処法:**
```bash
# 別のポートで起動
npm run dev -- -p 3001

# または使用中のプロセスを終了
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID番号> /F

# macOS/Linux
lsof -i :3000
kill -9 <PID>
```

---

## 開発 Tips

### 1. Turbopack を使って高速開発

Next.js 15 では Turbopack がデフォルトの開発バンドラーです。

```bash
# 自動的に Turbopack が使われる
npm run dev
```

### 2. 便利な VS Code 拡張機能

| 拡張機能 | 説明 |
|----------|------|
| ES7+ React/Redux/React-Native snippets | React コンポーネントのスニペット |
| Tailwind CSS IntelliSense | Tailwind の補完（使う場合） |
| Pretty TypeScript Errors | TS エラーを読みやすく表示 |
| Error Lens | エラーをインラインで表示 |

### 3. パスエイリアス

`tsconfig.json` で設定済みのパスエイリアスを活用しましょう。

```tsx
// 相対パスの代わりに
import { Button } from "../../../components/Button";

// パスエイリアスを使う
import { Button } from "@/components/Button";
```

### 4. 環境変数のバリデーション

```tsx
// src/lib/env.ts
function getEnvVar(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`環境変数 ${key} が設定されていません`);
  }
  return value;
}

export const env = {
  DATABASE_URL: getEnvVar("DATABASE_URL"),
  // 必要に応じて追加
};
```

---

## Vercel デプロイ時の Tips

### 1. ビルドエラーの確認

Vercel のデプロイが失敗した場合:
1. Vercel ダッシュボード → プロジェクト → 「Deployments」タブ
2. 失敗したデプロイをクリック
3. 「Building」ステップのログを確認

### 2. ローカルで本番ビルドを確認

```bash
# Vercel にデプロイする前にローカルで確認
npm run build && npm run start
```

ビルドエラーがないことを確認してから push しましょう。

### 3. Vercel の機能を活用

- **Analytics**: Web Vitals を自動計測（Pro プラン以上）
- **Speed Insights**: パフォーマンス分析
- **Edge Config**: 低レイテンシの設定ストア
- **Cron Jobs**: 定期実行タスク（`vercel.json` で設定）

```json
// vercel.json
{
  "crons": [
    {
      "path": "/api/cron",
      "schedule": "0 0 * * *"
    }
  ]
}
```

---

## 学習リソース

### 公式

- [Next.js Learn](https://nextjs.org/learn) — 公式チュートリアル（初心者向け）
- [Next.js Documentation](https://nextjs.org/docs) — 公式リファレンス
- [Vercel Documentation](https://vercel.com/docs) — Vercel の使い方

### コミュニティ

- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions)
- [Vercel Community](https://github.com/orgs/vercel/discussions)
- [Stack Overflow - next.js](https://stackoverflow.com/questions/tagged/next.js)
