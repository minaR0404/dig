---
title: オブジェクトと配列
scene: API から届いたユーザー一覧から、必要なものだけ取り出して表示する。
check:
  - q: 'オブジェクトと配列の使い分けは？'
    a: '1つのものの情報はオブジェクト、同じ種類のものの一覧は配列。'
  - q: 'map と filter の違いは？'
    a: 'map は1つずつ変換する。filter は条件に合うものだけ残す。どちらも新しい配列を返す。'
  - q: '[...users, user] は何をしている？'
    a: 'users の中身を広げて、最後に user を足した新しい配列を作っている。'
notes:
  - javascript/values-functions/object-array
  - javascript/values-functions/array-methods
  - javascript/values-functions/destructuring
  - javascript/values-functions/let-const
---

## 案件ではこう使う

```js
const users = [
  { id: 1, name: "Hanako", active: true },
  { id: 2, name: "Taro", active: false },
];

const names = users
  .filter((u) => u.active) // 有効な人だけ残す
  .map((u) => u.name); // 名前だけにする → ["Hanako"]
```
