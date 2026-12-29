---
title: TalkScope
codename: TALKSCOPE
color: '#2563eb'
summary: 発表中の会話を「バブル」で可視化 ── 音声解析×物理シミュレーションの発表補助Webアプリ
what: 発表中の言葉をその場で見せるWebアプリ
did: フロントを1人で実装。React 19 と TypeScript をクリーンアーキテクチャで構成し、API の型定義を先に固めて3人で並行開発。
period:
  start: 2026-02
  end: 2026-05
status: playable
field:
  - web
role:
  - frontend
context: hackathon
tech:
  - React 19
  - TypeScript
  - FastAPI
  - GiNZA
team:
  size: 3
  mine: フロントエンドエンジニア（1人でフロント全担当）
featured: 1
links:
  - kind: play
    url: https://talk-scope-kohl.vercel.app/
    label: Open
  - kind: article
    url: https://talk-scope-descriotion-site.vercel.app/
    label: 技術解説
cover: ./cover.png
scene: ./shot1.png
shots:
  - ./shot1.png
---

話している言葉をリアルタイムに解析し、重要語を「バブル」として漂わせる発表補助Webアプリ。アプリはあくまで主役の発表を引き立てる脇役、という一貫性で2つの企業賞を受賞。

## コンセプト ── 発表中の言葉が「バブル」になって漂う

Web Speech APIでリアルタイム音声認識し、GiNZA/spaCy（300次元word2vec＋IDFスコアリング）で重要語・専門語を抽出。重要度に応じたサイズのバブルとして物理シミュレーション表示する発表補助Webアプリ。「発表がメインでアプリはサブ」という一貫したコンセプトが企画と一貫性の軸で評価されました。

## 技術 ── React 19 / クリーンアーキテクチャ / FastAPI × Cloud Run

フロントはReact 19 + TypeScript + Vite 6 + Tailwind v4 + Bun + Zustandをクリーンアーキテクチャで構成。バックエンドはPython + FastAPI + GiNZA + Gemini API、インフラはCloud Run + Vercel。バックエンド2名・フロント1名の分業で、APIの型定義を「契約」として先に固め、並行開発できる基盤を整備しました。

## 失敗と学び ── 「コードは次に読む人への手紙」

設計だけを担当しAIに実装を任せるバイブコーディングで開発を進めた結果、バックエンド側のドメイン型変更の影響範囲をフロント全体で把握できておらず変更を拒否。メンバーから「自分のコードに責任を持て」と指摘されました。この経験から「コードは次に読む人への手紙」「データ構造は設計者の契約」という意識へ到達。メンバーの強みを最大化するという設計の考え方を、コードの品質にも広げる原点になりました。
