---
title: npx
fullName: エヌピーエックス
description: npm で入れた道具を、ターミナルから動かすコマンド。
tags: [tools, npm]
created: 2027-01-01
updated: 2027-01-02
related:
  - tools/terminal/terminal
  - tools/node/npm
  - tools/node/npm-scripts
---

## ポイント

- `node_modules` の中にある道具を探して動かす。npm と一緒に入っている
- 入れていない道具を、**その場でダウンロードして動かす**こともできる。最初に1回だけ使うものに便利
- `npm run` や `npm test` で動かすときは、`npx` は要らない

## コード例

```bash
npx vitest run                     # 入れてある道具を動かす
npx create-next-app@latest my-app  # その場でダウンロードして動かす

npm test                           # package.json に登録したコマンドを動かす
```

## 注意

> ⚠️ 名前を打ち間違えると、別のものをダウンロードして動かすおそれがある。知らない名前では使わない。
