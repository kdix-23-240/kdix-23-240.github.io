import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;
export type Rec = CollectionEntry<'records'>;
export type Axis = 'field' | 'role' | 'context' | 'status' | 'kind' | 'result';

/** 作品を絞り込む軸。先頭が、一覧で常に見えるタブになる */
export const WORK_AXES = ['role', 'field', 'context'] as const;
export type WorkAxis = (typeof WORK_AXES)[number];

const taxonomyEntries = await getCollection('taxonomy');
const taxonomy = new Map(taxonomyEntries.map((t) => [t.id as Axis, t.data.values]));

export const AXIS_LABEL: Record<Axis, string> = {
  field: '分野', role: '担当', context: '作った場', status: '公開状況', kind: '種別', result: '結果',
};

export function values(axis: Axis) {
  return taxonomy.get(axis) ?? [];
}

export function label(axis: Axis, key: string | undefined) {
  if (!key) return '';
  return values(axis).find((v) => v.key === key)?.label ?? key;
}

/** 未知のキーを使っている作品・実績があればビルドを落とす（語彙を taxonomy.yaml に集約するため） */
function assertKnown(axis: Axis, keys: string[], where: string) {
  const known = new Set(values(axis).map((v) => v.key));
  for (const k of keys) if (!known.has(k)) throw new Error(`${where}: ${axis} に未知の値 "${k}"。src/content/taxonomy.yaml に追加してください。`);
}

const allWorks = await getCollection('works');
for (const w of allWorks) {
  assertKnown('field', w.data.field, w.id);
  assertKnown('role', w.data.role, w.id);
  assertKnown('context', [w.data.context], w.id);
  assertKnown('status', [w.data.status], w.id);
}
const allRecords = await getCollection('records');
const workIds = new Set(allWorks.map((w) => w.id));
for (const r of allRecords) {
  if (r.data.work && !workIds.has(r.data.work)) throw new Error(`records.yaml: 存在しない作品 "${r.data.work}" を参照しています`);
}

const endOf = (w: Work) => w.data.period.end ?? '9999-99';

export function getWorks(): Work[] {
  return [...allWorks].sort((a, b) =>
    b.data.featured - a.data.featured || endOf(b).localeCompare(endOf(a)) || b.data.period.start.localeCompare(a.data.period.start),
  );
}

export const worksBy = (axis: WorkAxis, value: string) => getWorks().filter((w) => [w.data[axis]].flat().includes(value));
/** 軸の値と、当てはまる作品の件数。0件の値は含めない */
export const usedValues = (axis: WorkAxis) => values(axis).map((v) => ({ ...v, n: worksBy(axis, v.key).length })).filter((v) => v.n > 0);

export function getRecords(): Rec[] {
  return [...allRecords].sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export function recordsForWork(id: string): Rec[] {
  return getRecords().filter((r) => r.data.work === id);
}

export function awardSummary(recs: Rec[]) {
  const awards = recs.filter((r) => r.data.result === 'award').reduce((n, r) => n + r.data.count, 0);
  const finalist = recs.filter((r) => r.data.result === 'finalist').length;
  const national = recs.some((r) => r.data.tier === 'national');
  return { awards, finalist, national };
}

export const fmtYM = (ym: string) => ym.slice(0, 7).replace('-', '.');

export function periodLabel(w: Work) {
  const { start, end } = w.data.period;
  if (!end) return `${fmtYM(start)} –`;
  if (start.slice(0, 7) === end.slice(0, 7)) return fmtYM(start);
  return `${fmtYM(start)} – ${fmtYM(end)}`;
}

export const LINK_LABEL: Record<string, string> = {
  play: '遊ぶ', video: '動画を見る', repo: 'GitHub', article: '記事を読む', site: '公式サイト', other: 'リンク',
};

/** 一覧に出す絵。画面や現物があればそれ、なければ題字 */
export const sceneOf = (w: Work) => w.data.scene ?? w.data.cover;
export const codename = (w: Work) => w.data.codename ?? w.id.toUpperCase();
/** 作品の年。続いているものは始めた年 */
export const yearOf = (w: Work) => (w.data.period.end ?? w.data.period.start).slice(0, 4);

export const SITE = {
  name: '三上 晃英',
  nameEn: 'Akihide Mikami',
  social: [
    { label: 'GitHub', url: 'https://github.com/kdix-23-240' },
    { label: 'X', url: 'https://x.com/game_game_nuts' },
    { label: 'Qiita', url: 'https://qiita.com/nut_nuts_nut' },
  ],
};
