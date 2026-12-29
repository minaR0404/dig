---
title: JOINと集計
scene: ユーザー一覧に部署名を出し、部署ごとの人数も表示する。
check:
  - q: JOIN と LEFT JOIN の違いは？
    a: JOIN は両方にある行だけ。LEFT JOIN は左の表を全部出し、相手がいなければ空になる。
  - q: 「部署ごとの人数」は、どの書き方？
    a: GROUP BY で部署ごとにまとめて、COUNT で数える。
  - q: 一覧に、部署が決まっていない人だけ出てこない。どこを疑う？
    a: LEFT JOIN にすべきところが JOIN になっている。
notes:
  - database/sql/join
  - database/sql/group-by
  - database/table/foreign-key
  - database/table/relation
  - database/sql/select
---

## つなげ方

![users の department_id と departments の id が同じ行をつなげ、部署のない Jiro は LEFT JOIN だと空で残り、JOIN だと消える図](/diagrams/join.svg)

## 案件ではこう使う

```sql
-- 部署ごとの人数（0人の部署も出す）
SELECT departments.name, COUNT(users.id) AS members
FROM departments
LEFT JOIN users ON users.department_id = departments.id
GROUP BY departments.id, departments.name
ORDER BY members DESC;
```
