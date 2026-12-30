---
title: XSS
fullName: Cross-Site Scripting
description: 悪意のある JS をページに埋め込まれ、見た人のブラウザで動いてしまう攻撃。
tags: [web, security]
created: 2026-12-25
updated: 2026-12-30
related:
  - web/http/cookie
  - web/security/csrf
  - web/security/sql-injection
  - react/component-jsx/jsx
---

## ポイント

![攻撃者が投稿した JS を、サイトがそのまま表示し、見た人のブラウザで動いて情報が盗まれる図](/diagrams/xss.svg)

- 入力された文字を**そのまま HTML として表示**すると起きる
- なりすましや、情報の盗み出しにつながる
- React は `{}` の中を自動で**ただの文字**として扱うので、基本は防げる（図の4で動かなくなる）

## コード例

```tsx
const comment = '<img src="x" onerror="alert(1)">'; // 悪意のある入力

<p>{comment}</p>; // ○ 文字として表示されるだけ
<p dangerouslySetInnerHTML={{ __html: comment }} />; // × JS が動く
```

## 注意

> ⚠️ `dangerouslySetInnerHTML` に、ユーザーの入力をそのまま渡さない。
