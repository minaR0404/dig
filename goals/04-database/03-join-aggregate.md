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

## 案件ではこう使う

### 1. 一覧に部署名を出す（JOIN）

![users の department_id と departments の id が同じ行をつなげ、部署のない Jiro は LEFT JOIN だと空で残り、JOIN だと消える図](/diagrams/join.svg)

```sql
SELECT users.name, departments.name AS department
FROM users -- 全員を残したいので、users から始める
LEFT JOIN departments ON departments.id = users.department_id;
```

### 2. 部署ごとの人数を数える（集計）

```sql
SELECT departments.name, COUNT(users.id) AS members
FROM departments -- 全部の部署を残したいので、departments から始める
LEFT JOIN users ON users.department_id = departments.id
GROUP BY departments.id, departments.name;
```

| name | members |
| --- | --- |
| 営業 | 1 |
| 開発 | 1 |
