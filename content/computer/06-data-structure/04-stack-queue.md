---
title: スタックとキュー
fullName: Stack / Queue
description: 後から入れたものを先に出すか、先に入れたものから出すか。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data-structure/data-structure
  - computer/execution/stack-heap
---

## ポイント

| | たとえると | 使われている所 |
| --- | --- | --- |
| **スタック** | 積んだ皿。**上から**取る | 元に戻す（Ctrl+Z）、関数の呼び出し |
| **キュー** | レジの列。**先頭から**出る | 印刷の順番待ち、メール送信の順番待ち |

- Web のシステムでは、**時間のかかる仕事をキューに入れて**、後ろで順番に処理することが多い（AWS なら SQS）

## コード例

```js
const stack = [1, 2, 3];
stack.pop();    // 3（最後に入れたもの）

const queue = [1, 2, 3];
queue.shift();  // 1（最初に入れたもの）
```

## 注意

> ⚠️ キューに入れた仕事は、2回届くことがある。**2回処理しても困らない**作りにする。
