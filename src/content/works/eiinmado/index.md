---
title: 詠印魔道
codename: EIINMADO
color: '#5b21b6'
summary: 詠唱して、振って、撃ち抜け ── 声 × ジェスチャーの魔法対戦アクション
what: 声とリング型デバイスで魔法を撃ち合う、対戦アクション
did: 声、リング型デバイス、足元センサーの入力をゲームロジックに統合。アナグリフで、1つの画面にプレイヤーごとの別情報を表示。
period:
  start: 2025-06
  end: 2025-08
status: released
field:
  - game
  - hardware
  - installation
role:
  - planner
  - director
  - client
context: hackathon
tech:
  - Unity
  - 自作ハードウェア
team:
  size: 4
  mine: 企画 / 設計 / ディレクション / リードUnityエンジニア
featured: 1
links:
  - kind: video
    url: https://www.youtube.com/watch?v=9MgPosLRifY
    label: 動画を見る
  - kind: repo
    url: https://github.com/kdix-23-240/Eiinmado/tree/hard-controller-connection
    label: GitHub
cover: ./cover.png
---

声で詠唱し、リング型デバイスを振って魔法を撃ち合う、リアル×デジタルの対戦アクション。五感に訴える入力を統合した体験型作品。

## コンセプト ── 「魔法を使う」感覚を本気で作る

声で呪文を詠唱し、リング型デバイスを振るとスクリーンに魔法が走る。詠唱内容で攻撃力・防御力が変わり、ジェスチャーで発動する——「画面の中の魔法」ではなく「自分が魔法を使っている」感覚を、身体ごと巻き込んで作ることを狙いました。

## 技術 ── 五感で「撃つ」インターフェースを統合する

赤・緑フィルターのメガネで一つのスクリーンにプレイヤーごとの異なる情報を見せるアナグリフ、被弾を振動で返すハプティクスなど、没入のための要素技術を組み合わせました。リング型デバイスや足元センサーといった複数の独自入力とゲームロジックを破綻なく繋ぐため、チームで高速に試作と検証を回しています。
