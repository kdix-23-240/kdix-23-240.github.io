# 引き継ぎプロンプト（ポートフォリオ作り直し）

以下をそのまま新しいセッションの最初のメッセージとして貼ってください。

---

リポジトリ `kdix-23-240/kdix-23-240.github.io` のポートフォリオ作り直しを引き継いでください。作業ブランチは `claude/jolly-curie-2vwpcc`（main は未変更、PR 未作成）。最初に `README.md` と `PRINCIPLES.md` を読み、`npm install && npm run build` が通ることを確認してから始めてください。

## 私（サイトの主）について
三上晃英（Akihide Mikami）。Unity/C# のゲームクライアントを軸に Web・ハードウェアも作る。27卒就活用に作った旧サイトは `/2026/` に保存済みで、院進が決まったので「名前・作品・実績だけ」の新サイトをルートに作り直している。思想や哲学の文章は載せない。

## 現在の状態（完了していること）
- Astro 7 の静的サイト。`src/content/works/<id>/index.md`（作品、1作品1フォルダ、画像同梱）、`src/content/records.yaml`（出場・受賞の正本、`work: <id>` で作品に紐づく）、`src/content/taxonomy.yaml`（分類語彙。未知の値はビルドが落ちる）。受賞数はすべて records から算出。
- ページ: `/`（作品一覧）、`/works/<id>/`、`/works/by/<軸>/<値>/`（絞り込みの固定URL）、`/records/`（年ごとの表）、`/2026/`（旧サイトそのまま）。
- 一覧のUX: 左の列に「担当」が件数つきで常に見え（すべて付き）、分野・作った場・キーワード・並び順は「条件を追加」の中。同じ軸はOR、軸をまたぐとAND、状態はURLクエリに同期（`?field=game&role=director&sort=awards`）。1件に出すのは絵・これは何か（`what`）・作品名と年・受賞数・担当。JS無しでも全件表示。
- 見た目は白地に顔・名前・作品だけ（考え方と参考サイトは PRINCIPLES.md）。黄色の背景、大きな切り抜き写真、キャッチコピー、作品の棚は「ひどい」「いらない」と言われてやめた。戻さないこと。
- Playwright で確認済み: 29ページビルド、JSエラー0、絞り込み/URL同期/空状態/JS無効、幅360〜1920pxで横はみ出し無し、スマホのタップ領域44px。
- GitHub Actions でのデプロイ用 `.github/workflows/deploy.yml` を作成済み（まだ main に入っていない）。
- 共有用プレビューは `npm run build:preview` で `dist-preview/` を作り（`_astro/`→`assets/`、相対リンク化）、Claude artifact（slug `4a545865-f380-404a-a50e-96859d305177`、URL https://claude.ai/artifact/ABMYTRhbJGcNzy8rkJtYo8）に `publish_files` の mode=replace で上げている。

## 分類の考え方（3つの軸）
「ゲーム・Webフロント・ハードウェア・モデル・マネジメント・ハッカソン・卒業研究」のように種類の違う分類を1本のタグ列にすると検索が濁るので、軸を分けている。語彙は `src/content/taxonomy.yaml` が正本。同じ軸の中は OR、軸をまたぐと AND。以前は公開状況も含む4軸で、分野がタブだった。

| 軸 | 問い | 値 |
|---|---|---|
| role 担当 | 自分は何をしたか | client / frontend / backend / hardware / modeler / director / planner |
| field 分野 | 何を作ったか | game / web / hardware / installation / cg |
| context 作った場 | どこで作ったか | hackathon / exhibition / research / club / personal / work |

- 一覧では role だけを常に見せ、残り2軸は「条件を追加」に入れている。担当ごとの件数が「何ができる人か」の紹介を兼ねるため。
- 研究は「何を」ではなく「どこで」の話なので、field ではなく context に置く。
- 1作品しかない値も作ってよい。0件の値は画面にもページにも出ない。
- status（公開状況）は作品ページに表示するだけで、絞り込みには使わない。

## 主要ファイル
- `src/lib/data.ts` … 取得・集計・ラベル・`SITE`（名前/SNS）・`WORK_AXES`（絞り込みの軸）
- `src/components/Filter.astro` … 左の列の絞り込みとURL同期の一式（`[data-row]`, `[data-sortable]` 規約）
- `src/components/WorkList.astro` … 作品一覧の格子
- `src/layouts/Base.astro` … head/フォント/左の列（顔・名前・`side` スロット）/フッター
- `src/styles/base.css` … 全スタイル
- `src/pages/index.astro`, `records.astro`, `works/[id].astro`, `works/by/[axis]/[value].astro`
- `scripts/build-preview.mjs` … プレビュー変換
- `public/2026/` … 旧サイト（触らない）

## 私がまだ判断していないこと（聞かれたら答えます／自分で直すかも）
1. 作品の分類のうち、軸と値の名前は確定。各作品への割り当て（特に role の planner / director）と featured/period は Claude の推測なので要レビュー。
   マグロ大学ミュージアムは、イベント名、企画と銃の3Dモデルを誰が担当したかが未確認（役割は client と hardware だけ付けている。`records.yaml` にも未登録）。
2. 画像が無い作品が2つ（イベント周遊促進アプリ、MAGRAT）。灰色の枠になっている。詠印魔道と E-ma は題字だけで、遊んでいる画面が無い。
3. records.yaml に日付不明の TODO 2件（Mirativ インターン、kitbucket 設立）。
4. 顔写真は旧サイトの写真（`public/2026/images/me.png`）を正方形に切った `src/assets/me.jpg`。
5. マージ前に GitHub Pages の Source を「GitHub Actions」に切り替える必要がある（切り替え後に main へマージ）。

## 作業ルール
- 見た目の判断は PRINCIPLES.md の10原則に照らす。情報を持つ要素を演出で隠さない。数字は手書きしない。
- 変更したら `npm run build` → Playwright で確認 → `npm run build:preview` → artifact を更新（base_version は直前の publish 結果の version） → `claude/jolly-curie-2vwpcc` にコミット・push。
- `_astro/` は artifact 側で予約名なので preview ビルドで `assets/` に改名している（既に対応済み、気にしなくてよい）。
- コミットメッセージは日本語。PR は私が頼むまで作らない。

## 次にやりたいこと（優先順）
（ここに次の依頼を書く。例: 「分類を見直したい」「実績ページをもっと面白く」「スマホの見え方を詰める」「Lighthouse を測って改善」「main にマージしてデプロイ」）
