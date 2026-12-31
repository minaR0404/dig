---
title: docker compose
fullName: ドッカーコンポーズ
description: 複数のコンテナを、1つのファイルにまとめて動かす道具。
tags: [tools, database]
created: 2026-12-31
updated: 2026-12-31
related:
  - tools/container/docker
  - tools/container/secrets
  - web/network/port
  - database/kinds/postgresql
---

## ポイント

- `compose.yaml` に、必要なコンテナを並べて書く。`docker compose up` で**全部まとめて**起動する
- コンテナ同士は、**サービスの名前**（`db` など）で呼び合う
- コンテナを消してもデータを残すには、**ボリューム**（外の置き場所）につなぐ

## コード例

```yaml
services:
  app:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgresql://app:secret@db:5432/app # @ の後ろが db
  db:
    image: postgres:18
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret # 自分の PC だけの練習用。本番の値は書かない
    volumes:
      - db-data:/var/lib/postgresql

volumes:
  db-data:
```

## 注意

> ⚠️ PostgreSQL は、18 からボリュームのつなぎ先が変わった。17 以前の記事にある `/var/lib/postgresql/data` ではなく、`/var/lib/postgresql` にする。
