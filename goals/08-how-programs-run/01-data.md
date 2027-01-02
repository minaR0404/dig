---
title: データの表し方
scene: 本番だけ日付が1日ずれる、CSV が文字化けする、といった原因を見つける。
check:
  - q: '文字化けは、なぜ起きる？'
    a: '保存したときと違う文字コードで読んだから。'
  - q: '0.1 + 0.2 が 0.3 にならないのはなぜ？'
    a: '0.1 は2進数でぴったり表せず、丸めて持っているから。お金は整数で計算する。'
  - q: '手元では正しい日付が、本番でずれるのはなぜ？'
    a: 'サーバーの時計は UTC のことが多く、日本より9時間遅れているから。'
notes:
  - computer/data/binary
  - computer/data/character-code
  - computer/data/floating-point
  - computer/data/datetime
---

## 案件ではこう使う

日本の朝9時より前は、UTC ではまだ**前の日**。

```ts
// 悪い例：UTC の日付になる。朝8時に登録すると、前の日になる
const today = new Date().toISOString().slice(0, 10);

// 良い例：日本の日付だと、はっきり書く（sv-SE は 2027-01-02 の形で出すための指定）
const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
```

AI のコードに `toISOString().slice(0, 10)` が出てきたら、ずれても困らないか確かめる。
