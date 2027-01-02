---
title: インデックス
fullName: Index
description: 本の索引と同じ。どこにあるかを先に並べておき、全部を見なくて済むようにする。
tags: [database]
created: 2026-12-30
updated: 2027-01-02
related:
  - database/performance/explain
  - database/table/primary-key
  - database/table/foreign-key
  - computer/data-structure/complexity
---

## ポイント

- ないと、DB は**全部の行を順番に見る**。あると、索引で場所を調べて**その行へ直行**できる
- 一度作れば、あとは**自動**。`SELECT` の書き方は同じままで、速くなると DB が判断したときに使われる
- 中身は「値」と「行の場所」の組を、**値の順に並べたもの**。ディスクに保存され、よく使う部分はメモリにも乗る

| department_id | 行の場所 |
| --- | --- |
| 3 | 1行目 |
| 4 | 8行目 |
| 5 | 2行目、6行目 |

## コード例

```sql
-- CREATE INDEX 索引の名前 ON 表 (列);
CREATE INDEX users_department_id_idx -- 索引を作る（名前は自分で決める）
ON users (department_id);            -- users 表の、department_id 列に

-- 主キーと UNIQUE の列には、自動で付いている
-- 外部キーには付かないので、このように自分で作る（PostgreSQL の場合）
```

## 注意

> ⚠️ 何にでも付ければよいわけではない。追加や更新のたびに索引も書き直すので、書き込みが遅くなる。よく検索する列だけに付ける。
