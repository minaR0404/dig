---
title: ブランチとプルリクエスト
fullName: Branch / Pull Request（PR）
description: 本流に影響を出さずに変更し、確認してから取り込む流れ。
tags: [tools, git]
created: 2026-12-31
updated: 2026-12-31
related:
  - tools/ci-cd/ci
---

## ポイント

- **ブランチ**：コードの枝分かれ。本流（`main`）を壊さずに変更できる
- **push**：手元の変更を GitHub に送ること
- **プルリクエスト（PR）**：「この変更を取り込んで」というお願い。確認が済んだら `main` に**マージ**（合流）する

## コード例

```bash
git switch -c feat/user-form      # ブランチを作って移る
git add .                         # 変更を選ぶ
git commit -m "ユーザー登録を追加"   # 記録する
git push -u origin feat/user-form # GitHub に送る → PR を作る
```

## 注意

> ⚠️ `main` に直接 push しない。確認の機会がなく、自動デプロイがあると、そのまま本番に出てしまう。
