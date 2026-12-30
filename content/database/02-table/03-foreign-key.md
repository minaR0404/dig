---
title: 外部キー
fullName: Foreign Key
description: 別のテーブルの行を指す列。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/table/primary-key
  - database/table/relation
  - database/sql/join
---

## ポイント

- `users` に部署名を書かず、**部署の id だけ**を持たせる
- 部署名が変わっても、直すのは `departments` の1か所で済む
- 存在しない部署の id を入れようとすると、DB がエラーにしてくれる

## コード例

```sql
CREATE TABLE departments (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE users (
  id            integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name          text NOT NULL,
  department_id integer REFERENCES departments (id) -- 部署の id を指す
);
```

## 注意

> ⚠️ ユーザーがいる部署は、そのままでは消せない。先にユーザーの部署を変える必要がある。
