---
title: 1対多・多対多
fullName: One-to-Many / Many-to-Many
description: テーブル同士のつながり方。どちらに id を持たせるかが決まる。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/table/foreign-key
  - database/sql/join
  - web/auth/authorization
---

## ポイント

- **1対多**：1つの部署に、ユーザーが何人もいる → **多い側**（users）に部署の id を持たせる
- **多対多**：1人が複数の権限を持ち、1つの権限を何人も持つ → **間にテーブルを1つ作る**
- 間のテーブルは「誰が、どの権限を持つか」の組を1行ずつ入れる

| user_id | role_id | 意味 |
| --- | --- | --- |
| 1 | 1 | Taro は管理者 |
| 1 | 2 | Taro は編集者でもある |
| 2 | 2 | Hanako は編集者 |

## コード例

```sql
-- 多対多の、間のテーブル
CREATE TABLE user_roles (
  user_id integer REFERENCES users (id),
  role_id integer REFERENCES roles (id),
  PRIMARY KEY (user_id, role_id) -- 同じ組は1回だけ
);
```

## 注意

> ⚠️ 1つの列に `1,2` のように複数の id を詰め込まない。検索も更新も難しくなる。
