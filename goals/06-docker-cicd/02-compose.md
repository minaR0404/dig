---
title: docker compose
scene: 新しく入った人が、アプリと DB を1コマンドで立ち上げられるようにする。
check:
  - q: docker compose を使うと、何がうれしい？
    a: アプリと DB など、複数のコンテナを1つのファイルに書いて、まとめて起動できる。
  - q: アプリから DB につなぐとき、localhost ではだめなのはなぜ？
    a: コンテナの中の localhost は、そのコンテナ自身だから。サービスの名前（db）を使う。
  - q: ボリュームは何のためにある？
    a: コンテナを消しても、DB のデータを残すため。
notes:
  - tools/container/compose
  - tools/container/secrets
  - tools/container/docker
  - web/network/port
  - database/kinds/postgresql
---

## 案件ではこう使う

```yaml
services:
  app:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgresql://app:secret@db:5432/app
    depends_on:
      db:
        condition: service_healthy # DB の準備ができてから起動する
  db:
    image: postgres:18
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret # 自分の PC だけの練習用。本番の値は書かない
    volumes:
      - db-data:/var/lib/postgresql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s

volumes:
  db-data:
```

```bash
docker compose up -d       # まとめて起動する
docker compose logs app    # アプリのログを見る
docker compose down        # 止めて片付ける（データは残る）
```

`docker compose down -v` は、**ボリュームも消す**。DB のデータがなくなるので注意する。
