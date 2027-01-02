---
title: データ構造と計算量
scene: テストでは速かった一覧画面が、本番のデータ量になったら固まった。
check:
  - q: 'O(n) と O(n²) の違いは？'
    a: 'データが10倍になると、O(n) は10倍、O(n²) は100倍の手間になる。'
  - q: 'ループの中の find が危ないのはなぜ？'
    a: 'find の中身もループなので、二重のループ（O(n²)）になるから。'
  - q: 'どう直す？'
    a: '先に「ID → データ」の Map を作っておき、get で直接取り出す。'
notes:
  - computer/data-structure/data-structure
  - computer/data-structure/complexity
  - computer/data-structure/array-map
  - computer/data-structure/stack-queue
  - computer/data-structure/tree
  - database/performance/index
  - database/app/n-plus-one
---

## 案件ではこう使う

AI のコードは、**ループの中に何があるか**を見る。

```ts
// 選ばれた ID のユーザーだけ残す
// 遅い：includes もループ。1万人 × 選択1万件 = 最大1億回
users.filter((u) => selectedIds.includes(u.id));

// 速い：Set にしておけば、あるかどうかがすぐわかる
const selected = new Set(selectedIds);
users.filter((u) => selected.has(u.id));
```

ループの中に **DB や API の呼び出し**があるときは、もっと遅い（N+1 問題）。
