---
title: ビルド
fullName: Build
description: 書いたコードを、ブラウザが読める形に変換してまとめること。
tags: [javascript, runtime]
created: 2026-12-28
updated: 2027-01-02
related:
  - nextjs/setup/nextjs
  - tools/build-tool/vite
  - javascript/runtime/engine
  - javascript/runtime/module
  - react/component-jsx/jsx
  - typescript/writing-types/type-annotation
  - tools/node/npm-scripts
  - computer/execution/transpile
---

## ポイント

- ブラウザは **JSX も TypeScript も読めない**。届く前に普通の JS へ変換する
- **Next.js や Vite** が自動で行う。`npm run dev` は書き換えるたびに、`npm run build` は公開前にまとめて
- 型は変換のときに**消える**。動いているときには残っていない

## コード例

```tsx
// 書いたコード
const title: string = "一覧";
<h1 className="big">{title}</h1>;

// 変換後（イメージ）
const title = "一覧";
jsx("h1", { className: "big", children: title });
```

## 注意

> ⚠️ `npm run dev` で動いても、`npm run build` で型エラーが見つかることがある。公開前に一度実行する。
