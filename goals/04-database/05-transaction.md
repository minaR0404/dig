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
  - database/table/relation
---

## 何が違うか

![トランザクションがないと、権限の追加に失敗したとき権限のない人が残る。あると ROLLBACK で登録前の状態に戻る図](/diagrams/transaction.svg)

## 案件ではこう使う

```sql
-- 成功したとき
BEGIN;
INSERT INTO users (name, email) VALUES ('Ken', 'ken@example.com')
RETURNING id; -- 新しい id が返る（ここでは 4）
INSERT INTO user_roles (user_id, role_id) VALUES (4, 1);
COMMIT; -- 2つとも確定する

-- 失敗したとき
BEGIN;
INSERT INTO users (name, email) VALUES ('Mei', 'mei@example.com')
RETURNING id; -- 5
INSERT INTO user_roles (user_id, role_id) VALUES (5, 99); -- エラー：99 の権限はない
ROLLBACK; -- BEGIN の前に戻る。Mei も残らない
```

失敗したときに `ROLLBACK` を送るのは、アプリのコードの役目。ORM のトランザクション機能を使えば、自動で送ってくれる。
