---
title: import / export
fullName: Module
description: ファイルを分けて、必要なものだけ読み込む仕組み。
tags: [javascript, runtime]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/runtime/built-in
  - tools/node/npm
  - react/component-jsx/component
---

## ポイント

- `export` を付けたものだけ、ほかのファイルから使える
- `./` や `@/` で始まれば**自分のファイル**、名前だけなら**ライブラリ**（`node_modules` の中）
- `{ }` あり：名前を指定して読み込む。`{ }` なし：`export default` されたものを読み込む

## コード例

```tsx
// UserRow.tsx
export function UserRow() {
  return <li>Hanako</li>;
}

// page.tsx
import { useState } from "react"; // ライブラリ
import Link from "next/link"; // ライブラリ（default）
import { UserRow } from "./UserRow"; // 自分のファイル
```

## 注意

> ⚠️ 見慣れない名前が出てきたら、ファイルの上の `import` を見る。どこから来たかが分かる。
