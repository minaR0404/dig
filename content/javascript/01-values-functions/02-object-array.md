---
title: オブジェクトと配列
description: 複数の値をまとめる入れ物。名前で取り出すか、順番で取り出すか。
tags: [javascript]
created: 2026-12-28
updated: 2027-01-02
related:
  - javascript/values-functions/let-const
  - javascript/values-functions/array-methods
  - javascript/values-functions/destructuring
  - computer/execution/reference
---

## ポイント

| | 書き方 | 取り出し方 | 使う場面 |
| --- | --- | --- | --- |
| オブジェクト | `{ 名前: 値 }` | `user.name` | 1つのものの情報 |
| 配列 | `[値, 値]` | `users[0]` | 同じ種類のものの一覧 |

- API のデータは、**オブジェクトの配列**で届くことが多い
- `...` で中身を広げて、**新しく作り直す**（元は変えない）

## コード例

```js
const users = [
  { id: 1, name: "Hanako" },
  { id: 2, name: "Taro" },
];
users[0].name; // "Hanako"（順番は 0 から）

const added = [...users, { id: 3, name: "Jiro" }]; // 1件足した新しい配列
const renamed = { ...users[0], name: "Hana" }; // 名前だけ変えた新しいオブジェクト
```

## 注意

> ⚠️ React の state では `users.push(...)` のように直接変えない。変わったことに React が気づけないので、`...` で新しく作る。
