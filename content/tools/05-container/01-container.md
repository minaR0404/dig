---
title: コンテナ
fullName: Container（Docker）
description: アプリと、動かすのに必要なもの一式を、1つにまとめた箱。
tags: [tools]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/compute/ecs
  - tools/node/nodejs
  - tools/node/npm-scripts
---

## ポイント

- 「自分の PC では動くのに、本番では動かない」を防ぐ。**箱ごと運ぶ**ので、どこでも同じように動く
- 作るための道具として、**Docker** がよく使われる
- 言葉は2つ

| 言葉 | 意味 |
| --- | --- |
| イメージ | 箱の**元になる型** |
| コンテナ | 型から作られ、**動いている箱** |

## コード例

```dockerfile
# Node.js 入りの箱から始める
FROM node:24
WORKDIR /app
# コードを入れて、ライブラリを入れ、ビルドする
COPY . .
RUN npm ci
RUN npm run build
# 箱を動かしたときに実行する
CMD ["npm", "start"]
```

## 注意

> ⚠️ パスワードを書いた `.env` を、箱に入れない。`.dockerignore` に書いて除き、動かすときに渡す。
