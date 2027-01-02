---
title: 値と参照
fullName: Value / Reference
description: 変数に入っているのは、中身そのものか、置き場所か。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/stack-heap
  - javascript/values-functions/object-array
  - react/state-render/use-state
---

## ポイント

- 数や文字は、**中身そのもの**が入る。コピーすると別々になる
- オブジェクトや配列は、**置き場所**が入る（＝参照）。コピーしても、指しているものは同じ
- ファイルを送るのと、**共有リンクを送る**の違い。リンクなら、誰かが書き換えると全員の中身が変わる

## コード例

```js
const a = { name: "taro" };
const b = a;          // 置き場所だけをコピー
b.name = "hanako";
a.name;               // "hanako"（a も変わる）

const c = { ...a };   // 中身を写して、新しく作る
c.name = "jiro";
a.name;               // "hanako"（a は変わらない）
```

## 注意

> ⚠️ `{ ...a }` が写すのは**1段目だけ**。中にあるオブジェクトは、置き場所のまま共有される。
