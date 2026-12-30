---
title: リージョンと AZ
fullName: Region / Availability Zone
description: AWS のサーバーが、実際に置いてある場所。
tags: [aws]
created: 2026-12-30
updated: 2026-12-30
related:
  - aws/overview/aws
  - database/kinds/aurora
---

## ポイント

- **リージョン**：地域。東京は `ap-northeast-1`、大阪は `ap-northeast-3`
- **AZ**（アベイラビリティーゾーン）：1つの地域の中で、離れた場所にあるデータセンターのまとまり
- 複数の AZ に分けて置くと、1か所が止まっても動き続けられる（**マルチ AZ**）

## コード例

```text
東京リージョン（ap-northeast-1）
 ├ ap-northeast-1a  ← アプリ、DB
 ├ ap-northeast-1c  ← アプリ、DB の予備
 └ ap-northeast-1d
```

## 注意

> ⚠️ 「作ったはずのものが見つからない」ときは、画面右上の**リージョン**を確かめる。違う地域を開いていると表示されない。
