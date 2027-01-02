---
title: トランスパイル
fullName: Transpile
description: ある言語のコードを、別の言語のコードに書き換えること。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/compile
  - javascript/runtime/build
  - typescript/writing-types/type-annotation
  - react/component-jsx/jsx
---

## ポイント

- **TypeScript → JavaScript** が代表。できるのは機械語ではなく、**人が読めるコード**
- コンパイルの一種なので、「TypeScript をコンパイルする」とも言う
- ビルドとの関係：**ビルド**は、トランスパイルや、ファイルをまとめる作業を含む全体の呼び方

## コード例

```ts
// 書いたコード（TypeScript）
const age: number = 20;

// 変換後（JavaScript）。型が消える
const age = 20;
```

## 注意

> ⚠️ **変換と型チェックは別の作業**。Node.js や Vite は型を消すだけなので、型が間違っていても動いてしまう。チェックは `tsc` がする。
