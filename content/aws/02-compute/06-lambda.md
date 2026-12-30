---
title: Lambda
fullName: ラムダ
description: 関数を1つ置いておくと、呼ばれたときだけ動くサービス。
tags: [aws, javascript]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/compute/compute-types
  - aws/storage/s3
  - javascript/values-functions/callback
---

## ポイント

- サーバーを意識しなくてよい（**サーバーレス**）。使わない間は、実行の料金がかからない
- 「S3 にファイルが置かれた」「毎朝9時になった」などを**きっかけ**に動かせる
- 1回の実行は**最長30分**。それより長い処理は ECS などで動かす

## コード例

```js
// S3 にファイルが置かれたら、AWS がこの関数を呼ぶ
export const handler = async (event) => {
  const fileName = event.Records[0].s3.object.key;
  console.log(`${fileName} が置かれました`); // CloudWatch に残る
};
```

## 注意

> ⚠️ しばらく使われないと、次の1回目だけ返事が遅くなる（**コールドスタート**）。いつも速さが必要な画面では気をつける。
