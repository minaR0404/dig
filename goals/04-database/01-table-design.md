---
title: テーブル設計
scene: ユーザー管理画面のために、ユーザー・部署・権限をどう分けて保存するか決める。
check:
  - q: 主キーと外部キーの違いは？
    a: 主キーは自分の行を見分ける列。外部キーは別のテーブルの行を指す列。
  - q: ユーザーに部署名をそのまま書かず、部署の id を持たせるのはなぜ？
    a: 部署名が変わっても、直すのが1か所で済むから。
  - q: 1人が複数の権限を持てるようにするには？
    a: ユーザーと権限の間に、組み合わせを入れるテーブルを作る。
notes:
  - database/kinds/database
  - database/kinds/database-types
  - database/kinds/aurora
  - database/table/table
  - database/table/primary-key
  - database/table/foreign-key
  - database/table/relation
---

## つながり

![departments と users は1対多で、users の department_id が部署を指す。users と roles は多対多で、間の user_roles が両方の id を持つ図](/diagrams/tables.svg)

## 案件ではこう使う

```sql
CREATE TABLE departments (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE roles (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL UNIQUE
);

CREATE TABLE users (
  id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          text NOT NULL,
  email         text NOT NULL UNIQUE,
  department_id integer REFERENCES departments (id) -- 1対多
);

CREATE TABLE user_roles (                           -- 多対多
  user_id integer REFERENCES users (id),
  role_id integer REFERENCES roles (id),
  PRIMARY KEY (user_id, role_id)
);
```
