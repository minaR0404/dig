---
title: テーブル
fullName: Table
description: データを入れる表。1行が1件、列が項目。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/table/primary-key
  - database/sql/select
  - typescript/writing-types/type-and-interface
---

## ポイント

- **行**が1件のデータ（Taro さん）、**列**が項目（名前、メール）
- 列ごとに**型**を決める。TypeScript の `type User` と考え方は同じ
- `NOT NULL` は「空は禁止」、`UNIQUE` は「重複は禁止」

| id | name | email |
| --- | --- | --- |
| 1 | Taro | taro@example.com |
| 2 | Hanako | hanako@example.com |

## コード例

```sql
CREATE TABLE users (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY, -- 番号は自動で付く
  name  text NOT NULL,        -- 空は禁止
  email text NOT NULL UNIQUE  -- 空も重複も禁止
);
```

## 注意

> ⚠️ ルールは画面のチェックだけに頼らない。DB にも付けておくと、どこから書き込まれても守られる。
