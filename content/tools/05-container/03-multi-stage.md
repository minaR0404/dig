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
- 1つ目は、**ビルドの結果（`dist`）を作るため**だけに使う。2つ目は新しいイメージから始めて、**結果だけをもらう**
- 残るのは2つ目だけ。ビルドの道具や元のコードは、1つ目と一緒に捨てられる

## コード例

```dockerfile
# 1. 作る場所：dist を作る
FROM node:24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 2. 動かす場所：まっさらなイメージから始める（こちらだけが残る）
FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
# 1 で作った dist だけをもらう
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]
```

## 注意

> ⚠️ 2つ目に移し忘れたファイルは、本番にない。「ファイルが見つからない」と出たら、`COPY --from` を確かめる。
