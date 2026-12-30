---
title: データベース
fullName: Database（DB）
description: たくさんのデータを保存して、すぐ探せて、大勢で同時に使えるようにする仕組み。
tags: [database]
created: 2026-12-30
updated: 2026-12-30
related:
  - database/kinds/database-types
  - database/table/table
  - database/sql/sql
  - react/state-render/state
---

## ポイント

- アプリの**データの置き場所**。state は再読み込みで消えるが、DB に入れたものは残る
- 「DB」は、**データそのもの**を指すことも、それを管理する**ソフト**（PostgreSQL など）を指すこともある
- Excel のようなファイルとの違いは、大勢で使っても速くて壊れにくいこと

| | ファイル（Excel など） | DB |
| --- | --- | --- |
| 大勢で同時に書き込む | ぶつかりやすい | 順番を整理してくれる |
| 大量のデータから探す | 重くなる | 速く探せる |
| 間違ったデータ | 何でも入ってしまう | ルールを決めて断れる |

## コード例

```text
登録する   アプリ →「Taro を保存して」→ DB
後日見る   アプリ →「Taro を探して」  → DB → { id: 1, name: "Taro" }
```

## 注意

> ⚠️ ブラウザから DB へ直接はつながない。接続用のパスワードが見えてしまうので、必ずサーバーを通す。
