---
title: インデックス
fullName: Index
description: 本の索引と同じ。どこにあるかを先に並べておき、全部を見なくて済むようにする。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/performance/explain
  - database/table/primary-key
  - database/table/foreign-key
---

## ポイント

- ないと、DB は**全部の行を順番に見る**。行が増えるほど遅くなる
- あると、索引で場所を調べて、**その行へ直行**できる
- 主キーと `UNIQUE` の列には自動で付く。**外部キーには付かない**ので、自分で付ける（PostgreSQL の場合）

## コード例

```sql
-- CREATE INDEX 索引の名前 ON 表 (列);
CREATE INDEX users_department_id_idx -- 索引を作る（名前は自分で決める）
ON users (department_id);            -- users 表の、department_id 列に
```

## 注意

> ⚠️ 何にでも付ければよいわけではない。追加や更新のたびに索引も書き直すので、書き込みが遅くなる。よく検索する列だけに付ける。
