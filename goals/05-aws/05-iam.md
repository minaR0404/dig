---
title: IAM（権限）
scene: AccessDenied が出たとき、エラーの文から、どの権限が足りないか読み取る。
check:
  - q: ロールとポリシーの違いは？
    a: ロールは借りる役割。ポリシーは、何をしてよいかのリスト。ポリシーをロールに付けて使う。
  - q: アプリから S3 を使うとき、アクセスキーを書かないのはなぜ？
    a: 漏れると悪用されるから。ロールを付ければ、期限つきの鍵が自動で渡される。
  - q: AccessDenied の文で、最初に見る3つは？
    a: 誰が（User）、何を（perform）、どれに（resource）。
notes:
  - aws/iam/iam
  - aws/iam/policy
  - aws/iam/role
  - azure/entra-id/permission-role
---

## 許可の決まり方

![はっきり拒否されていれば AccessDenied、許可が書いてあれば実行でき、書いていなければ AccessDenied になる図](/diagrams/aws-iam.svg)

## 案件ではこう使う

画像の保存で、エラーが出た。

```text
User: arn:aws:sts::123456789012:assumed-role/my-app-task-role/abc
is not authorized to perform: s3:PutObject
on resource: "arn:aws:s3:::example-app-images/users/1.png"
because no identity-based policy allows the s3:PutObject action
```

| 読む場所 | 書いてあること | わかること |
| --- | --- | --- |
| `User` | `my-app-task-role` | **誰が**：アプリのロール |
| `perform` | `s3:PutObject` | **何を**：S3 にファイルを置く |
| `resource` | `example-app-images/users/1.png` | **どれに**：このバケットのファイル |
| `because` | `no ... policy allows` | **なぜ**：許可が書かれていない |

→ `my-app-task-role` のポリシーに、`s3:PutObject` の許可を足す。`explicit deny` と出たら、許可を足しても直らない。どこかにある拒否を探す。
