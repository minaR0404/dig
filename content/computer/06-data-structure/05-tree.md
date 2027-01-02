---
title: 木
fullName: Tree
description: 1つの根元から、枝分かれしていく並べ方。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data-structure/data-structure
  - computer/data-structure/complexity
  - web/rendering/dom
  - computer/linux/path
  - database/performance/index
---

## ポイント

- 会社の組織図と同じ。**親は1つ、子はいくつでも**
- 身近なもの：フォルダ、HTML（DOM）、JSON、コメントの返信
- どこを取っても同じ形なので、**自分を呼ぶ関数（再帰）**で全部を回ることが多い

## コード例

```js
const comment = {
  text: "質問です",
  replies: [{ text: "回答です", replies: [{ text: "ありがとう", replies: [] }] }],
};

// コメントの数を数える：自分の1件 + 返信それぞれの数
function count(c) {
  return 1 + c.replies.reduce((sum, r) => sum + count(r), 0);
}
count(comment); // 3
```

## 注意

> ⚠️ DB のインデックスも木の形（**B-tree**）。枝を選ぶたびに候補が大きく減るので、100万行でも数回で見つかる。
