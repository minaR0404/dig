---
title: GitHub Actions
fullName: ギットハブ アクションズ
description: GitHub の上で、決めた作業を自動で動かす機能。
tags: [tools]
created: 2026-12-31
updated: 2027-01-01
related:
  - tools/ci-cd/ci
  - tools/test/lint
  - tools/node/npm-install-ci
  - tools/node/npm-scripts
---

## ポイント

- `.github/workflows/` に YAML で書いて置くだけで、GitHub が見つけて動かす
- 読むのは3か所

| 項目 | 意味 |
| --- | --- |
| `on` | **いつ**動かすか |
| `runs-on` | **どこで**動かすか。GitHub が貸してくれる使い捨てのコンピューター |
| `steps` | **何を**するか。上から順に動き、失敗したら止まる |

- `uses` は誰かが作った部品を使う、`run` はコマンドを打つ

## コード例

```yaml
name: CI
on:
  pull_request:
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7 # コードを取ってくる
      - uses: actions/setup-node@v7 # Node.js を入れる
        with:
          node-version: 24
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
```

## 注意

> ⚠️ パスワードやキーを YAML に直接書かない。GitHub の **Secrets** に入れて、`secrets.名前` で使う。
