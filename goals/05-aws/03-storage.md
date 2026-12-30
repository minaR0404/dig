---
title: データを置く場所
scene: ユーザーのプロフィール画像と、名前やメールを、それぞれどこに保存するか決める。
check:
  - q: 画像を DB ではなく S3 に置くのはなぜ？
    a: 大きなファイルを安く、いくらでも置けるから。DB には場所（キー）だけを保存する。
  - q: 非公開の画像を、本人にだけ見せるには？
    a: サーバーが本人か確かめてから、短い時間だけ使える署名付き URL を渡す。
  - q: Aurora と DynamoDB は、どう選ぶ？
    a: いろいろな条件で探す業務データは Aurora。決まったキーで大量に取り出すなら DynamoDB。
notes:
  - aws/storage/s3
  - aws/storage/presigned-url
  - database/kinds/rds
  - database/kinds/aurora
  - database/kinds/dynamodb
  - database/kinds/redis
---

## 選び方

| 置くもの | 場所 | 理由 |
| --- | --- | --- |
| 画像、PDF、CSV | **S3** | 大きなファイルを、安くいくらでも置ける |
| ユーザー、注文など | **Aurora / RDS** | 条件で探す、つなげて取り出す |
| キーで大量に取り出すもの | **DynamoDB** | 件数が増えても速い |
| すぐ消えてよいもの | **Redis** | メモリに置くので速い |

## 案件ではこう使う

```text
プロフィール画像を登録する

1. ブラウザ → サーバー  「画像を送りたい」
2. サーバー → ブラウザ  署名付き URL を返す（5分だけ有効）
3. ブラウザ → S3        その URL に、画像を直接送る
4. ブラウザ → サーバー  「送り終わった」
5. サーバー → Aurora    users の image_key に users/1.png を保存
```
