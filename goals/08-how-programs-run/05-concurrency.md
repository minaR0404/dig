---
title: 同時に動く仕組み
scene: 登録ボタンを素早く2回押したら、同じデータが2件できてしまった。
check:
  - q: '並行と並列の違いは？'
    a: '並行は1人が切り替えながら進める。並列は何人かで同時に進める。'
  - q: '「すでにあるか調べてから追加」で、重複するのはなぜ？'
    a: '2つのリクエストが、どちらも追加の前に調べて「まだない」と判断するから。'
  - q: 'どう防ぐ？'
    a: 'DB に UNIQUE を付けて、重複を DB に断ってもらう。ボタンを押せなくするだけでは足りない。'
notes:
  - computer/execution/thread
  - computer/execution/concurrency
  - computer/execution/race-condition
  - javascript/async/sync-async
  - database/table/table
  - database/consistency/transaction
---

## 何が起きているか

![2つのリクエストがどちらも「まだない」と確認し、両方とも追加して2件になる図](/diagrams/race-condition.svg)

## 案件ではこう使う

```ts
// 危ない：調べてから追加するまでの間に、もう1つのリクエストが割り込む
const exists = await findUserByEmail(email);
if (!exists) await createUser(email);

// 安全：email に UNIQUE を付けておき、断られたら「登録済み」と返す
try {
  await createUser(email);
} catch (error) {
  if (isUniqueError(error)) return new Response("登録済みです", { status: 409 });
  throw error;
}
```

`isUniqueError` は、重複のエラーかを調べる自作の関数（PostgreSQL のエラー番号は `23505`）。
