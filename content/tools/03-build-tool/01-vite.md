---
title: Vite
description: 開発用サーバーとビルドをまとめたツール。React だけで画面を作るときの定番。読みはヴィート。
tags: [ツール, react]
created: 2026-12-28
updated: 2026-12-28
related:
  - javascript/runtime/build
  - nextjs/setup/nextjs
  - web/rendering/csr-ssr-ssg
  - tools/node/npm-scripts
---

## ポイント

- `npm run dev` で開発、`npm run build` でビルド。使い方は Next.js と似ている
- 開発用サーバーは、書いたコードを変換してブラウザに渡すだけ。**公開後に動くサーバーの処理**（API やデータベースの操作）は付いていない

| | Vite | Next.js |
| --- | --- | --- |
| 役割 | ビルドツール | フレームワーク（ビルドも含む） |
| 最初の HTML | ほぼ空。ブラウザの JS で作る（CSR） | サーバー側で作る（SSR / SSG） |
| 向いているもの | 社内の管理画面など | 公開サイト、検索に出したいページ |

## コード例

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
```

## 注意

> ⚠️ `VITE_` で始まる環境変数は、ブラウザに届く JS に入る。パスワードや API の秘密のキーは入れない。
