---
title: 文字コード
fullName: Character Encoding
description: 文字と番号の対応表。どの文字を、どの0と1で表すか。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/data/binary
  - web/http/header
---

## ポイント

- コンピューターは文字を知らない。**文字に番号を付けて**、番号を保存している
- 今の標準は **UTF-8**。英数字は1文字1バイト、日本語はほとんどが3バイト
- **文字化け**は、保存したときと違う対応表で読んだときに起きる。Windows の古いファイルや Excel の CSV は **Shift_JIS** のことがある

## コード例

```text
「あ」を UTF-8 で保存する   →  e3 81 82（3バイト）

「こんにちは」を UTF-8 で保存して
  UTF-8 で読む              →  こんにちは
  Shift_JIS で読む          →  縺薙ｓ縺ｫ縺｡縺ｯ   ← 文字化け
```

## 注意

> ⚠️ JS の `length` は、見た目の文字数と違うことがある。`"👍".length` は 2 になる。
