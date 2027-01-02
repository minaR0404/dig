---
title: 環境変数と秘密の渡し方
fullName: Environment Variables / Secrets
description: パスワードなどはイメージに入れず、動かすときに外から渡す。
tags: [tools, aws]
created: 2026-12-31
updated: 2027-01-02
related:
  - computer/linux/env-var
  - tools/container/docker
  - tools/container/compose
  - aws/compute/ecs
  - aws/iam/role
---

## ポイント

- **環境変数**：動かすときに、外から渡す設定。コードは `process.env.名前` で受け取る
- イメージは**配るもの**。中に入れると、取り出せる人全員に見える
- チームで共有するときは、**名前だけ**を `.env.example` に書いて GitHub に置く。本物の値は、パスワード管理ツールで渡す

| 場所 | 置き場所 | 渡し方 |
| --- | --- | --- |
| 自分の PC | `.env` ファイル | compose の `env_file` |
| 本番（AWS） | **Secrets Manager** など、秘密の保管場所 | ECS が起動時に取り出して渡す |

## コード例

```yaml
# compose.yaml（自分の PC）
services:
  app:
    build: .
    env_file: .env # この中身を、環境変数として渡す

# .env（GitHub に上げない）
#   DATABASE_URL=postgresql://app:本物のパスワード@db:5432/app
#
# .env.example（GitHub に上げる。名前だけを共有する）
#   DATABASE_URL=
```

## 注意

> ⚠️ `.env` を GitHub に上げてしまったら、消すだけでは足りない。履歴に残るので、**パスワードやキーを新しいものに変える**。
