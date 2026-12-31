---
title: マルチステージビルド
fullName: Multi-stage Build
description: 作る場所と動かす場所を分けて、イメージを小さくする書き方。
tags: [tools]
created: 2026-12-31
updated: 2026-12-31
related:
  - tools/container/dockerfile
  - aws/compute/ecr
  - javascript/runtime/build
---

## ポイント

- `FROM` が**2回以上**出てきたら、これ
- 1つ目でビルドし、2つ目には**できあがったものだけ**を移す。料理でいうと、台所の道具は持っていかず、皿だけ運ぶ
- 小さいほど送るのも起動も速く、余計なものがないので狙われる場所も減る

## コード例

```dockerfile
# 1. 作る場所
FROM node:24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. 動かす場所（こちらだけが残る）
FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]
```

## 注意

> ⚠️ 2つ目に移し忘れたファイルは、本番にない。「ファイルが見つからない」と出たら、`COPY --from` を確かめる。
