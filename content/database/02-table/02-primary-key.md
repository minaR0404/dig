---
title: 主キー
fullName: Primary Key
description: 1行を確実に見分けるための列。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/table/table
  - database/table/foreign-key
---

## ポイント

- 同じ値は入らず、空にもできない。だから**必ず1行に決まる**
- ふつうは `id` という列を作り、番号を自動で付ける
- `/users/1` の `1` は、たいていこの主キー

## コード例

```sql
CREATE TABLE users (
  id   integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL
);

INSERT INTO users (name) VALUES ('Taro'), ('Taro'); -- 同じ名前でも
SELECT * FROM users WHERE id = 2;                   -- id なら1人に決まる
```

## 注意

> ⚠️ 名前やメールを主キーにしない。後から変わることがあり、変えると他のテーブルにも影響する。
