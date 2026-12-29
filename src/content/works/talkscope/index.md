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

## 作品の内容

発表者の話した言葉をその場で解析し、重要な語や専門用語を「バブル」として画面に浮かべる Web アプリ。重要な語ほどバブルが大きくなり、物理シミュレーションで動く。

## 担当と技術

3人チームで、フロントエンドを1人で担当した。

- フロントエンド: React 19、TypeScript、Vite 6、Tailwind CSS v4、Bun、Zustand。クリーンアーキテクチャで構成した。
- 音声認識: Web Speech API
- バックエンド（ほかの2人が担当）: Python、FastAPI、GiNZA / spaCy、Gemini API。単語ベクトルと IDF で重要度を計算する。
- インフラ: Cloud Run、Vercel

API の型定義を先に決め、フロントエンドとバックエンドを並行して開発した。
