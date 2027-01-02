---
title: インタプリタ
fullName: Interpreter
description: コードを読みながら、その場で動かすプログラム。
tags: [computer]
created: 2027-01-02
updated: 2027-01-02
related:
  - computer/execution/compile
  - computer/execution/jit
  - tools/terminal/shell
---

## ポイント

- 本でいうと**同時通訳**。先に翻訳版を作らず、読んだそばから動かす
- 書いてすぐ試せる。代わりに、動かしながら読むぶん**遅くなりやすい**
- Python やシェルがこの方式。動かす相手のコンピューターに、**インタプリタが入っている必要がある**

## コード例

```python
# bad.py を python3 bad.py で動かす
print("start")   # start と出る
foo()            # ここで初めて NameError: name 'foo' is not defined
```

## 注意

> ⚠️ その行に来るまで、間違いに気づけないことが多い。だから、型チェックや lint、テストで先に見つける。
