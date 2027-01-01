---
title: Vitest
fullName: ヴィテスト
description: JavaScript / TypeScript のテストを書いて、動かす道具。
tags: [tools, typescript]
created: 2026-12-31
updated: 2027-01-01
related:
  - tools/test/test
  - tools/build-tool/vite
  - tools/node/npm-scripts
  - tools/node/npx
---

## ポイント

- `test("何を確かめるか", 関数)` の形で書く
- `expect(実際の値).toBe(期待する値)` で比べる。**違っていたら失敗**
- ファイル名は `〇〇.test.ts`。`npx vitest run` で動かす

## コード例

```ts
// age.ts
export function isAdult(age: number) {
  return age >= 18;
}

// age.test.ts
import { expect, test } from "vitest";
import { isAdult } from "./age";

test("18歳は成人", () => {
  expect(isAdult(18)).toBe(true);
});
test("17歳は成人ではない", () => {
  expect(isAdult(17)).toBe(false);
});
```

## 注意

> ⚠️ 落ちたテストを、期待する値のほうを書き換えて通さない。まず、コードとテストのどちらが間違っているかを考える。
