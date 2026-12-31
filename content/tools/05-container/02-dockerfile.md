---
title: Dockerfile
fullName: ドッカーファイル
description: イメージの作り方を、上から順に書いたファイル。
tags: [tools]
created: 2026-12-31
updated: 2026-12-31
related:
  - tools/container/docker
  - tools/container/multi-stage
  - tools/container/secrets
  - tools/node/npm-install-ci
---

## ポイント

- `node:24` は、**Linux と Node.js 24 が入った既製品のイメージ**。Docker Hub という公開の置き場所から取ってくる
- 上から1行ずつ実行され、結果が**層**として積み重なる

| 命令 | 意味 |
| --- | --- |
| `FROM` | 元にするイメージ |
| `WORKDIR` | 作業するフォルダ |
| `COPY` | 自分の PC から、イメージの中へコピー |
| `RUN` | **作るとき**に実行する |
| `CMD` | **動かすとき**に実行する |

- 変わっていない層は使い回される。だから、**めったに変わらないものを先に**書く

## コード例

```dockerfile
FROM node:24
WORKDIR /app
# 先にライブラリだけ入れる（コードを直しても、ここは使い回される）
COPY package*.json ./
RUN npm ci
# その後で、コードを入れてビルドする
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 注意

> ⚠️ `.dockerignore` に `node_modules` と `.env` を書く。書かないと、PC 用のライブラリやパスワードまでイメージに入ってしまう。
