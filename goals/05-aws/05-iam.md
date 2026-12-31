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

## 案件ではこう使う

プロフィール画像の**表示はできるのに、保存だけ失敗する**。

**1. エラーを読む**（大事な部分だけ）

```text
my-app-task-role                ← 誰が
is not authorized to perform:
s3:PutObject                    ← 何を
on resource:
example-app-images/users/1.png  ← どれに
```

**2. ポリシーを見る**（`my-app-task-role` に付いているもの）

```json
"Action": ["s3:GetObject"]
```

`s3:PutObject` を探すと、見つからない。読む許可（Get）だけで、**置く許可（Put）がない**。だから表示だけできた。

**3. 足りない許可を足す**

```json
"Action": ["s3:GetObject", "s3:PutObject"]
```

エラーに `explicit deny` とあれば、許可を足しても直らない。どこかにある拒否を探す。
