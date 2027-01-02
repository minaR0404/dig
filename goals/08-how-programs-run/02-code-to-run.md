---
title: コードが動くまで
scene: 型エラーが出ているのに動いてしまう理由や、ほかのコンピューターで動かない理由を説明する。
check:
  - q: "コンパイルとインタプリタの違いは？"
    a: "コンパイルは、動かす前に全体を翻訳しておく。インタプリタは、読みながらその場で動かす。"
  - q: "JavaScript はどちら？"
    a: "両方を混ぜた JIT。読みながら動かし、よく使うところだけ機械語に翻訳する。"
  - q: "型エラーがある TypeScript が、動いてしまうことがあるのはなぜ？"
    a: "型を消す変換と、型のチェックは別の作業だから。変換だけなら、型が間違っていても通る。"
notes:
  - computer/machine/program
  - computer/execution/machine-code
  - computer/execution/compile
  - computer/execution/interpreter
  - computer/execution/jit
  - computer/execution/transpile
  - javascript/runtime/build
---

## 流れ

どの言語も、最後は機械語になって CPU で動く。違うのは、**いつ翻訳するか**。

![C は動かす前に機械語へ、Python は動かすときにインタプリタが読み、TypeScript は JavaScript に変換してからエンジンが動かす図](/diagrams/code-to-run.svg)

## 案件ではこう使う

エラーの文を見れば、**どの段階で止まったか**がわかる。

```text
Type 'string' is not assignable to type 'number'.
└ 動かす前。型チェックが見つけた。コードはまだ動いていない

ReferenceError: foo is not defined
└ 動かしている途中。エンジンがその行まで来て、初めて気づいた

exec format error
└ 動かし始める所。機械語が、この CPU の種類に合っていない
```
