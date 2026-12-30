---
title: Redis
fullName: レディス
description: データをメモリに置く、とても速い DB。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database-types
  - web/auth/session
  - web/http/cache
---

## ポイント

- 「**名前**」と「**値**」の組で保存する（キーバリュー）。JS の `{ 名前: 値 }` に近い
- メモリに置くので速い。**期限**を付けて、自動で消すこともできる
- 主役の DB というより、RDB の横に置いて使う

| 使い道 | 例 |
| --- | --- |
| セッション | ログイン中の人の情報を、1時間だけ持つ |
| キャッシュ | 重い検索の結果を、しばらく取っておく |

## コード例

```text
SET session:a8f3 "ユーザー1" EX 3600   ← 保存する（3600秒で消える）
GET session:a8f3                       ← 取り出す
DEL session:a8f3                       ← 消す（ログアウト）
```

## 注意

> ⚠️ 消えて困るデータの本体は置かない。メモリが中心なので、設定によっては故障や再起動で失われる。本体は RDB に置く。
