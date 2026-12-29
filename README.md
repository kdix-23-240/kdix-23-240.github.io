# kdix-23-240.github.io

三上晃英のポートフォリオ。使いやすさ優先の方針は [PRINCIPLES.md](./PRINCIPLES.md) を参照。

## 構成

| パス | 内容 |
|---|---|
| `/` | 作品一覧（軸ごとの絞り込み、結果は URL に残る） |
| `/works/<id>/` | 作品ページ |
| `/works/by/<軸>/<値>/` | 絞り込み結果の固定 URL（例 `/works/by/role/hardware/`） |
| `/records/` | 実績の時系列 |
| `/2026/` | 27卒就活時の旧ポートフォリオ（そのまま保存。`public/2026/`） |

## データの置き場所

- `src/content/taxonomy.yaml` … 分類の語彙（担当・分野・作った場・公開状況・実績の種別と結果）。書いた順に画面へ並び、ここに無い値を使うとビルドが落ちる。作品が0件の値は画面に出ない。
- `src/content/works/<id>/index.md` … 作品。1作品1フォルダ。画像も同じフォルダに置き `cover: ./cover.png` のように参照する。
- `src/content/records.yaml` … 出場・受賞・活動の正本。`work: <id>` で作品に紐づく。トップの数字と作品ページの実績はここから算出。

## 作品を追加する

各作品の frontmatter には、作品を知らない人向けの `what`（これは何か。24字まで。一覧や棚の見出しになる）と `did`（自分がエンジニアとして何をしたか。110字まで、本文で確かめられる事実だけ）が必須。

ほかに任意で `color`（`'#2a9d5c'` のようなパッケージの色。棚の背表紙・一覧の台紙・詳細ページの地に使い、上に載る文字の白黒は自動で決まる）と `codename`（英字の呼び名。キーワード検索の対象）を書ける。`scene` に遊んでいる画面や現物の絵を指定すると、棚と一覧では `cover` より優先して使う。トップの棚に出す4作品は `src/lib/data.ts` の `SHELF` で選ぶ。`cover` の縦横比は自由（切り抜かずに台紙へ載せる）。

1. `src/content/works/<id>/` を作り、既存の `index.md` をコピーして書き換える。
2. 受賞・出場があれば `records.yaml` に行を足し、`work: <id>` を付ける。
本文は「作品の内容」「担当と技術」、必要なら「開発の経過」の順に、事実だけを書く。考え方や思い入れは書かない。賞は `records.yaml` から自動で出るので本文に書かない。

3. `npm run build` が通れば完了（分類の値の間違いはここで検出される）。

## 開発

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
npm run build:preview   # dist-preview/ に相対リンク版を出力（サブフォルダ配信・プレビュー共有用）
```

main への push で GitHub Actions がビルドし、GitHub Pages に配信する（Pages の Source は「GitHub Actions」にしておく）。
