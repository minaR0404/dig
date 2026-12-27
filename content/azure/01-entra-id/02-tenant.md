---
title: テナント
fullName: Tenant
description: Entra ID の中の、会社ごとの入れ物。ユーザーやアプリはこの中に入る。
tags: [azure, auth]
created: 2026-12-27
updated: 2026-12-27
related:
  - azure/entra-id/entra-id
  - azure/entra-id/app-registration
---

## ポイント

- 会社ごとに分かれていて、**テナント ID** で見分ける
- アプリを作るとき、どの会社の人がログインできるかを選ぶ

| 種類 | ログインできる人 | 向いているもの |
| --- | --- | --- |
| シングルテナント | 自社のテナントの人（ゲスト含む） | 社内アプリ |
| マルチテナント | 他社のテナントの人も | 他社にも提供するサービス |

## コード例

```ts
// ログイン先の URL に、テナント ID が入る
const authority = `https://login.microsoftonline.com/${tenantId}`;
```

## 注意

> ⚠️ 社内アプリは、基本シングルテナントにする。マルチテナントにすると、他社の人もログインできてしまう。
