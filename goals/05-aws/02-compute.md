---
title: プログラムを動かす場所
scene: ユーザー管理画面の API と、画像を縮小する処理を、それぞれどこで動かすか決める。
check:
  - q: ECS と Fargate の役割の違いは？
    a: ECS はコンテナの管理役。Fargate は動かす場所で、サーバーの面倒は AWS が見る。
  - q: Lambda が向いているのは、どんな処理？
    a: ときどき動く、短い処理。呼ばれたときだけ動き、使った分だけ払う。
  - q: コンテナを使うと、何がうれしい？
    a: 必要なもの一式をまとめて運ぶので、どこでも同じように動く。
notes:
  - aws/compute/compute-types
  - aws/compute/ec2
  - aws/compute/ecr
  - aws/compute/ecs
  - aws/compute/fargate
  - aws/compute/lambda
  - computer/isolation/container
  - computer/isolation/virtual-machine
  - computer/machine/os
---

## 選び方

![短い処理でときどき動くなら Lambda、コンテナで動かせるなら ECS + Fargate、どちらでもなければ EC2 だけ、と選ぶ図](/diagrams/aws-compute.svg)

## 案件ではこう使う

```text
ユーザー管理画面の API     → ECS + Fargate
  いつもアクセスがあり、すぐ返事をしたい

画像を置いたら縮小する     → Lambda
  置かれたときだけ動けばよく、すぐ終わる

毎晩、1時間かかる集計      → ECS + Fargate
  Lambda の上限（30分）を超える
```
