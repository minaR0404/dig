---
title: 日時とタイムゾーン
fullName: Time Zone
description: 同じ瞬間でも、場所によって時計の表示が違う。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data/binary
  - web/network/server
  - javascript/values-functions/json
---

## ポイント

- **UTC** が世界の基準の時刻。日本（**JST**）は、それより9時間進んでいる
- 保存と通信は **UTC**、表示するときだけその場所の時刻に直す、が基本
- サーバーやコンテナの時計は **UTC のことが多い**。手元では正しいのに、本番だけ9時間ずれる原因になる

## コード例

```js
// 日本の PC で、2027年1月2日の0時を作る（月は0から数える）
const date = new Date(2027, 0, 2);

date.toISOString(); // "2027-01-01T15:00:00.000Z"（Z は UTC の印）
// 先頭の10文字だけ取ると "2027-01-01"。1日ずれる

// 表示するときは、場所を指定する
date.toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }); // 2027/1/2
```

## 注意

> ⚠️ 誕生日のように**時刻のない日付**は、`Date` に変えず `"2027-01-02"` の文字のまま扱う方が、ずれない。
