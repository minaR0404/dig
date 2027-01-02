---
title: 並行と並列
fullName: Concurrency / Parallelism
description: 1人で切り替えながら進めるか、何人かで同時に進めるか。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/thread
  - javascript/async/sync-async
  - javascript/async/promise
---

## ポイント

| | たとえると | 向いている仕事 |
| --- | --- | --- |
| **並行** | 1人が、煮込む間に別の料理を切る | 待ち時間が多い（通信、DB） |
| **並列** | 2人が、同時に切る | 計算が多い（画像の変換など） |

- JS の `async / await` は**並行**。待っている間に、ほかのことを進める

## コード例

```js
// 1つずつ待つ：0.3秒 + 0.3秒 = 約0.6秒
const users = await getUsers();
const posts = await getPosts();

// 一緒に始めて、両方を待つ：約0.3秒
const [users, posts] = await Promise.all([getUsers(), getPosts()]);
```

## 注意

> ⚠️ まとめられるのは、**互いの結果を使わない**ときだけ。数百件を一度に送ると相手が落ちることもあるので、数を区切る。
