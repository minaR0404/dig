---
title: メモリの使われ方
scene: コピーしたつもりのデータを変えたら、元のデータまで変わってしまった。
check:
  - q: 'const b = a のあと b を変えると、a も変わることがあるのはなぜ？'
    a: 'オブジェクトや配列は、中身ではなく置き場所（参照）がコピーされるから。'
  - q: 'React の state を直接書き換えると、画面が変わらないのはなぜ？'
    a: '置き場所が同じままなので、React が変わったと気づけないから。'
  - q: 'メモリリークとは？'
    a: '使わないデータへの参照が残り、片付けられずにたまり続けること。'
notes:
  - computer/execution/stack-heap
  - computer/execution/reference
  - computer/execution/garbage-collection
  - computer/machine/hardware
  - react/state-render/use-state
---

## 何が違うか

![b = a だと a と b が同じオブジェクトを指し、スプレッド構文で写すと c は別のオブジェクトを指す図](/diagrams/reference.svg)

## 案件ではこう使う

`sort` は、**元の配列を並べ替えてしまう**。

```tsx
// 悪い例：props で受け取った users が、親の側でも並べ替わる
const sorted = users.sort((a, b) => a.age - b.age);

// 良い例：写してから並べ替える
const sorted = [...users].sort((a, b) => a.age - b.age);
```
