---
title: ジェネリクス
description: 中に入れるものの型を、使うときに決められる仕組み。
tags: [typescript]
created: 2026-12-14
updated: 2026-12-29
related:
  - react/state-render/use-state
  - javascript/values-functions/array-methods
---

## ポイント

- `<>` の中に、**何が入るか**を書く
- `Array<string>` は「文字列が入る配列」、`useState<User[]>` は「User の配列が入る state」と読む
- 作るときは型を空欄（`T`）にしておき、使うときに決める

## コード例

```ts
type Box<T> = { value: T }; // 作るとき：中身の型は空欄（T）

const a: Box<string> = { value: "本" }; // 使うとき：T は string
const b: Box<number> = { value: 100 }; // 使うとき：T は number

type User = { id: number; name: string }; // User は自分で作る型
const [users, setUsers] = useState<User[]>([]); // User の配列が入る state
```

## 注意

> ⚠️ `<>` に書いた型と違うものは入れられない。`Box<string>` に `100` を入れるとエラー。
