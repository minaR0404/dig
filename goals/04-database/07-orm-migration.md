---
title: ORMとマイグレーション
scene: Next.js からユーザー一覧を取り出し、後から電話番号の列を増やす。
check:
  - q: ORM を使っても、DB で動くのは何？
    a: SQL。ORM がコードを SQL に変えて送っている。
  - q: 一覧ページだけ妙に遅い。まず何を疑う？
    a: N+1 問題。繰り返しの中で DB を呼んでいないかを見る。
  - q: テーブルの変更を、手で直接しないのはなぜ？
    a: ファイルに残せば、全員の DB と本番に同じ変更を順番に当てられるから。
notes:
  - database/app/orm
  - database/app/prisma
  - database/app/n-plus-one
  - database/app/migration
  - database/sql/how-sql-runs
  - database/sql/join
  - web/security/sql-injection
  - nextjs/server-client/server-client-components
---

## 案件ではこう使う

```tsx
// app/users/page.tsx（サーバーで動くので、DB を直接呼べる。Prisma 7 の例）
import { prisma } from "@/lib/prisma"; // 自分で用意する、DB につなぐためのファイル

export default async function UsersPage() {
  // include で部署もまとめて取る（N+1 にしない）
  const users = await prisma.user.findMany({ include: { department: true } });

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>
          {u.name}（{u.department?.name ?? "未所属"}）
        </li>
      ))}
    </ul>
  );
}
```
