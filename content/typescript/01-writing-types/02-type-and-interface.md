---
title: type と interface
description: データの形（どんな項目があるか）に名前を付ける。
tags: [typescript]
created: 2026-12-14
updated: 2026-12-29
related:
  - javascript/values-functions/let-const
  - typescript/writing-types/optional
  - typescript/writing-types/union-type
---

## ポイント

- `type` は**記入前の用紙**（どんな欄があるか）、`const` は**記入済みの申込書**（実際の値）
- 用紙があると、書き忘れや間違いをエラーで教えてくれる
- `interface` も同じ「用紙」で、書き方が違うだけ。迷ったら `type` でOK

## コード例

```ts
type User = { id: number; name: string }; // 用紙
// interface User { id: number; name: string } と書いても同じ

const taro: User = { id: 1, name: "Taro" }; // 記入済み
const jiro: User = { id: 2 }; // エラー：name がない
```

## 注意

> ⚠️ 「どれか1つ」を表すユニオン型（`A | B`）は `type` でしか書けない。
