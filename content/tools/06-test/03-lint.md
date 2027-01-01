---
title: lint
fullName: リント
description: コードを動かさずに読んで、怪しい書き方を見つける道具。
tags: [tools]
created: 2027-01-01
updated: 2027-01-01
related:
  - tools/test/test
  - tools/ci-cd/ci
  - tools/node/npm-scripts
  - react/effect-data/use-effect
---

## ポイント

- JavaScript / TypeScript では **ESLint** が定番。`npm run lint` で動かすことが多い
- 似たチェックとは、見るものが違う

| チェック | 見つけるもの | コードを動かす？ |
| --- | --- | --- |
| **lint** | 怪しい書き方 | 動かさない |
| **型チェック** | 型の食い違い | 動かさない |
| **テスト** | 動きの間違い | **動かす** |

## コード例

```text
UserName.tsx
   5:9  warning  'count' is assigned a value but never used
  11:6  warning  React Hook useEffect has a missing dependency: 'id'

5行目   作った変数 count を、どこでも使っていない
11行目  useEffect の [ ] に id がない（id が変わっても、取り直さない）
```

## 注意

> ⚠️ `error` があると CI は落ちるが、`warning` だけなら、ふつうは落ちない。通っていても、警告は読んでおく。
