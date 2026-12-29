---
title: Streamerio
codename: STREAMERIO
color: '#e63946'
summary: 配信者 vs 視聴者 ── ライブ配信そのものを遊び場に変える2Dアクションシューティング
what: 配信の視聴者が介入できるアクションゲーム
did: サーバーとの通信をファサードで包み、5人が互いの実装を知らなくても並行開発できる構成を設計。描画とロジックは MV(R)P と R3 で分離。
period:
  start: 2025-09
  end: 2025-11
status: playable
field:
  - game
  - web
role:
  - planner
  - director
  - client
context: hackathon
tech:
  - Unity
  - C#
  - R3
  - UniTask
  - VContainer
team:
  size: 5
  mine: リーダー / 企画 / ゲームクライアントエンジニア
featured: 2
links:
  - kind: video
    url: https://youtu.be/aWU_fEskVf4
    label: 動画を見る
  - kind: play
    url: https://unityroom.com/games/streamerio
    label: unityroomでPlay
  - kind: repo
    url: https://github.com/kdix-23-240/Streamerio
    label: GitHub
  - kind: site
    url: https://topaz.dev/projects/2d89f0599342e4151ae1
    label: Topa'z
cover: ./cover.png
scene: ./shot1.png
shots:
  - ./shot1.png
---

## 作品の内容

配信者が遊ぶ2Dアクションシューティングに、視聴者が Web から介入できるゲーム。視聴者の操作で、配信中のゲームに敵の出現や攻撃が起きる。ハッカソンの参加者70人が同時に参加できるゲームとして企画した。

## 担当と技術

5人チームのリーダーと、ゲームクライアントの実装を担当した。

- サーバーとの通信をファサードにまとめ、サーバー班が Unity の内部を知らなくても敵の生成や攻撃を制御できるようにした。UI とゲームシステムの間も同じように分けた。
- 描画とロジックを MV(R)P で分け、状態と表示を R3 でつないだ。
- 敵は強・中・弱の分類ごとに ScriptableObject で Prefab を管理し、コードを書き換えずに種類を増やせるようにした。

## 開発の経過

最終日のデプロイ直前に複数の不具合が見つかった。残りの作業を全員で書き出して担当を組み替え、先に仮の実装で全体を動かしてから中身を仕上げて完成させた。
