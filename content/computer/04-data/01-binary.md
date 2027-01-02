---
title: 2進数とバイト
fullName: Binary / Byte
description: コンピューターは、すべてを0と1の並びで持っている。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data/character-code
  - computer/data/floating-point
  - computer/execution/machine-code
  - computer/machine/hardware
---

## ポイント

- 電気の**オンとオフ**で表すので、0と1だけ。数も文字も画像も、全部これに置きかえる
- 0か1の1つ分が**ビット**、8個集めたのが**バイト**。1バイトで256通り（0〜255）を表せる
- 0と1は長くて読みにくいので、人が見るときは**16進数**（0〜9 と a〜f）で短く書く

## コード例

```text
10進数   2進数       16進数
  65     01000001    41
 255     11111111    ff

色の #ff0000 は、赤・緑・青が1バイトずつ
  ff = 255（赤は最大）   00 = 0（緑はなし）   00 = 0（青はなし）
```

## 注意

> ⚠️ ビットとバイトは8倍違う。回線の速さの 100**Mbps** はビットなので、1秒に届くのは約12**MB**（バイト）。
