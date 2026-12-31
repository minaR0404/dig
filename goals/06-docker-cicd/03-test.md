---
title: テスト
scene: ほかの人が書いたテストを読んで、何を守っているのか説明する。
check:
  - q: テストを書くと、何がうれしい？
    a: 何度でも一瞬で確かめられる。直したときに、別の場所を壊してもすぐ気づける。
  - q: 単体・結合・E2E の違いは？
    a: 確かめる広さ。関数1つ、部品のつながり、画面から最後まで。
  - q: 境目の値（18歳と17歳）を確かめるのはなぜ？
    a: 「以上」と「より大きい」の書き間違いが起きやすいから。
notes:
  - tools/test/test
  - tools/test/vitest
---

## 案件ではこう使う

`>=` を、うっかり `>` に書き換えてしまった。

```ts
export function isAdult(age: number) {
  return age > 18; // 18歳が、成人ではなくなった
}
```

画面を見ているだけでは、気づきにくい。テストがあれば、すぐに落ちる。

```text
FAIL  age.test.ts > 18歳は成人
AssertionError: expected false to be true

- Expected
+ Received

- true
+ false

❯ age.test.ts:5:23
```

| 読む場所 | わかること |
| --- | --- |
| `FAIL` の行 | **どのテスト**が落ちたか |
| `expected ... to be ...` | 実際の値と、期待した値 |
| `age.test.ts:5:23` | **どの行**か |

テストの書き方は、自分で API を作るときに練習する。ここでは、読めれば十分。
