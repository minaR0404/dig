---
title: Network タブ
description: ブラウザとサーバーのやり取りが、1行ずつ記録される場所。
tags: [tools, browser, http]
created: 2026-12-29
updated: 2026-12-29
related:
  - web/http/request-response
  - web/http/status-code
  - web/http/error-status
  - web/security/cors
---

## ポイント

- まず **Status**（ステータスコード）を見る。赤い行は失敗
- **Fetch/XHR** で絞り込むと、API の通信だけになる
- 行をクリックすると、中身を見られる

| 見る場所 | わかること |
| --- | --- |
| Headers | URL・メソッド・ステータス |
| Payload | 自分が**送った**データ |
| Response | サーバーから**返ってきた**データ |

## コード例

```text
Name        Status   Type
users       200      fetch   ← 成功
users/999   404      fetch   ← その ID のデータがない
login       500      fetch   ← サーバーの中でエラー
```

## 注意

> ⚠️ 記録されるのは、開いている間の通信だけ。先に開発者ツールを開いてから、ページを再読み込みする。
