---
title: トランザクション
scene: ユーザーの登録中にエラーが起き、権限のないユーザーだけが残ってしまった。
check:
  - q: トランザクションは何のため？
    a: いくつかの操作を1セットにして、半端なデータを残さないため。
  - q: COMMIT と ROLLBACK の違いは？
    a: COMMIT は確定する。ROLLBACK は始める前の状態に戻す。
  - q: 登録完了のメールは、いつ送る？
    a: COMMIT の後。メールは ROLLBACK しても戻せないから。
notes:
  - database/consistency/transaction
  - database/sql/write
  - database/sql/how-sql-runs
  - database/app/placeholder
  - database/table/relation
---

## 何が違うか

![トランザクションがないと、権限の追加に失敗したとき権限のない人が残る。あると ROLLBACK で登録前の状態に戻る図](/diagrams/transaction.svg)

## 案件ではこう使う

サーバーのコードから、SQL を1つずつ DB に送る。

```js
try {
  await db.query("BEGIN"); // ここから1セット

  // 1. ユーザーを追加して、付いた id を受け取る
  const result = await db.query(
    "INSERT INTO users (name, email) VALUES ('Ken', 'ken@example.com') RETURNING id",
  );
  const userId = result.rows[0].id;

  // 2. その人に権限を付ける（$1 に userId が入る）
  await db.query("INSERT INTO user_roles (user_id, role_id) VALUES ($1, 1)", [userId]);

  await db.query("COMMIT"); // 両方成功したら、確定
} catch (error) {
  await db.query("ROLLBACK"); // どこかで失敗したら、BEGIN の前に戻す
  throw error;
}
```

ORM のトランザクション機能を使えば、`COMMIT` と `ROLLBACK` は自動で送ってくれる。
