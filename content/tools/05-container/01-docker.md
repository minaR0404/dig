---
title: Docker
fullName: ドッカー
description: コンテナを作って、動かすための道具。
tags: [tools]
created: 2026-12-30
updated: 2026-12-30
related:
  - computer/isolation/container
  - aws/compute/ecr
  - tools/node/npm-scripts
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

```dockerfile
# Node.js 入りのイメージから始める
FROM node:24
WORKDIR /app
# コードを入れて、ライブラリを入れ、ビルドする
COPY . .
RUN npm ci
RUN npm run build
# コンテナを動かしたときに実行する
CMD ["npm", "start"]

# 作る    docker build -t my-app .
# 動かす  docker run -p 3000:3000 my-app
```

## 注意

> ⚠️ パスワードを書いた `.env` を、イメージに入れない。`.dockerignore` に書いて除き、動かすときに渡す。
