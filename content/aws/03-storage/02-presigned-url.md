---
title: 署名付き URL
fullName: Presigned URL
description: 非公開のファイルを、決めた時間だけ見せたり送らせたりする URL。
tags: [aws, javascript]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/storage/s3
  - web/http/method
  - web/security/cors
---

## ポイント

- サーバーが URL を作り、ブラウザはその URL で **S3 と直接**やり取りする
- 大きなファイルがサーバーを通らないので、軽くて速い
- 時間が過ぎると使えなくなる

## コード例

```js
// サーバー：5分だけ使える、アップロード用の URL を作る
const command = new PutObjectCommand({
  Bucket: "example-app-images",
  Key: "users/1.png",
});
const url = await getSignedUrl(s3, command, { expiresIn: 300 });

// ブラウザ：その URL に、ファイルを直接送る
await fetch(url, { method: "PUT", body: file });
```

## 注意

> ⚠️ URL を知っていれば、時間内は誰でも使える。期限は短くする。ブラウザから送るには、S3 側の CORS の設定も必要。
