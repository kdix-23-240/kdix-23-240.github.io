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

配信者と視聴者が同じ画面で干渉し合う2Dアクションシューティング。「ハッカソン参加者70人全員が一つになれるゲーム」という課題感から生まれた、5名チームの看板作品。

## コンセプト ── 「70人が一つになれるゲーム」を作りたかった

ハッカソンの会場には70人の参加者がいるのに、誰もが自分の画面の中だけで完結している。その光景への違和感から、「配信を見ている全員が同じゲームに同時に干渉できたら熱狂が生まれるはず」と考えました。視聴者はWebから配信中のゲームに介入でき、観戦が遊びに変わる。体験の欠落を技術で埋める、という私のいつもの発想から生まれた企画です。

## 設計 ── ファサードで「知らなくても作れる」境界を引く

Unity・サーバー・Webフロントと技術もメンバーの習熟度もバラバラな即席チーム。摩擦を最小化するために、私は「お互いの実装を知らなくても並行開発できる境界」を設計しました。サーバーとの通信はファサードでカプセル化し、サーバー班はUnity内部を知らずに敵生成や攻撃を制御できる。UI↔ゲームシステム間にも同じく境界を置きました。インゲームはMV(R)Pで描画とロジックを分離し、R3で状態と表示を接続。敵は強・中・弱のカテゴリごとにScriptableObjectでPrefabを管理し、コードを書き換えずに種類を増やせる構造にしました。メンバーの強みを最大化する設計をする、という自分の考えをそのまま形にした作品です。

## 危機 ── 最終日のデプロイ崩壊を、チームで乗り切る

ハッカソン最終日、デプロイ直前に複数の不具合が噴き出しました。リーダーとして残りの工数を全員で可視化し、メンバーの担当を組み替え、仮実装で先に動く形（ハリボテ）を作ってから中身を詰める方針に切り替えて完成にこぎつけました。事前に引いておいた境界のおかげで、終盤でも影響範囲を局所化でき、全員でデバッグを楽しむ余裕すら残っていました。そのまま技育展2025の決勝大会まで進みました。
