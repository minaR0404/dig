---
title: propsの型
description: "{ user }: { user: User } の読み方。"
tags: [typescript, react]
created: 2026-12-28
updated: 2026-12-29
related:
  - react/component-jsx/props
  - javascript/values-functions/destructuring
  - typescript/writing-types/type-annotation
---

## ポイント

React は、部品に渡すものを**箱（オブジェクト）に入れて**渡す

- **右**の `{ user: User }`：箱の中身の説明。user という名前で、User が入っている
- **左**の `{ user }`：箱から user を取り出す

## コード例

```tsx
type User = { id: number; name: string }; // User は自分で作る型

<UserRow user={hanako} />; // 箱に入れて渡す

function UserRow({ user }: { user: User }) {
  return <li>{user.name}</li>;
}
```

## 注意

> ⚠️ 左と右は同じ名前にする。箱にない名前は取り出せない。
