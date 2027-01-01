---
title: Docker
fullName: ドッカー
description: コンテナを作って、動かすための道具。
tags: [tools]
created: 2026-12-31
updated: 2026-12-31
related:
  - computer/isolation/container
  - tools/container/dockerfile
  - tools/container/compose
  - aws/compute/ecr
---

## ポイント

- **Dockerfile**（作り方のメモ）→ **イメージ** → **コンテナ** の順に作る

| 言葉 | 意味 | 料理でいうと |
| --- | --- | --- |
| Dockerfile | 作り方を書いたファイル | レシピ |
| イメージ | 必要なものを全部まとめたもの | 冷凍した料理 |
| コンテナ | イメージを動かしたもの | 温めて出した料理 |

- イメージは1つでも、コンテナは**何個でも**動かせる

## コード例

```bash
docker build -t my-app .            # Dockerfile からイメージを作る
docker run -p 3000:3000 my-app      # コンテナを動かす（自分のPCの3000番 : 中の3000番）

docker ps                           # 動いているコンテナを見る
docker logs コンテナID               # ログを見る
docker stop コンテナID               # 止める
```

## 注意

> ⚠️ 使い終わったイメージやコンテナは、残ってディスクを埋めていく。ときどき `docker system df` で量を確かめる。
