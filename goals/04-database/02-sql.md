---
title: SQLの基本
scene: ユーザーを検索し、名前の間違いを直す。
check:
  - q: SELECT 文は、どう読む？
    a: どの列を（SELECT）、どの表から（FROM）、どの行だけ（WHERE）。
  - q: UPDATE や DELETE で、一番気をつけることは？
    a: WHERE の付け忘れ。全部の行が変わってしまう。
  - q: 部署が決まっていない人を探すには？
    a: WHERE department_id IS NULL。= NULL では見つからない。
notes:
  - database/sql/sql
  - database/sql/how-sql-runs
  - database/sql/select
  - database/sql/write
  - database/table/table
  - database/table/primary-key
---

## 案件ではこう使う

```sql
-- 1. 先に SELECT で、対象が合っているか確かめる
SELECT id, name FROM users WHERE email = 'taro@example.com';

-- 2. 同じ人だけを直す（主キーで指定すると確実）
UPDATE users SET name = 'Taro Yamada' WHERE id = 1;
```
