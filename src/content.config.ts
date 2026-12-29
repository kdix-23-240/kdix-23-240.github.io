import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { parse as parseYaml } from 'yaml';

const ym = z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/, 'YYYY-MM か YYYY-MM-DD');

const taxonomy = defineCollection({
  loader: file('src/content/taxonomy.yaml', {
    parser: (text) => {
      const data = parseYaml(text) as Record<string, { key: string; label: string }[]>;
      return Object.entries(data).map(([id, values]) => ({ id, values }));
    },
  }),
  schema: z.object({ values: z.array(z.object({ key: z.string(), label: z.string() })) }),
});

const works = defineCollection({
  loader: glob({ pattern: '*/index.md', base: 'src/content/works', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      codename: z.string().optional(),            // 英字の呼び名（キーワード検索の対象）
      color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(), // パッケージの色。棚・一覧・詳細ページの地に使う
      summary: z.string().max(120),               // キャッチコピー（作品ページの冒頭）
      what: z.string().max(24),                   // 作品を知らない人向けの「これは何か」。一覧や棚の見出しになる。固有名詞や比喩を避ける
      did: z.string().max(110),                   // 自分がエンジニアとして何をしたか。本文で確かめられる事実だけ
      period: z.object({ start: ym, end: ym.optional() }),
      status: z.enum(['playable', 'released', 'wip', 'archived']),
      field: z.array(z.string()).min(1),
      role: z.array(z.string()).min(1),
      context: z.string(),
      tech: z.array(z.string()).default([]),
      team: z.object({ size: z.number().int().positive(), mine: z.string().optional() }),
      featured: z.number().int().min(0).default(0),
      links: z
        .array(z.object({ kind: z.enum(['play', 'video', 'repo', 'article', 'site', 'other']), url: z.string().url(), label: z.string().optional() }))
        .default([]),
      cover: image().optional(),                  // 題字やロゴの絵。作品ページで使う
      scene: image().optional(),                  // 遊んでいる画面や現物の絵。知らない人にはロゴより伝わるので、棚と一覧で優先して使う
      shots: z.array(image()).default([]),
    }),
});

const records = defineCollection({
  // id を書かなくて済むよう、配列の位置から自動採番する
  loader: file('src/content/records.yaml', {
    parser: (text) => (parseYaml(text) as Record<string, unknown>[]).map((r, i) => ({ id: `r${String(i + 1).padStart(3, '0')}`, ...r })),
  }),
  schema: z.object({
    date: ym,
    event: z.string(),
    kind: z.enum(['hackathon', 'exhibition', 'contest', 'work', 'talk', 'organize']),
    result: z.enum(['award', 'finalist', 'entry']).optional(),
    title: z.string().optional(),
    count: z.number().int().positive().default(1),
    tier: z.enum(['national']).optional(),
    work: z.string().optional(),
    note: z.string().optional(),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.yaml', { parser: (text) => (parseYaml(text) as Record<string, unknown>[]).map((k, order) => ({ ...k, order })) }), // 書いた順に並べる
  schema: z.object({
    order: z.number(), title: z.string(), axis: z.enum(['field', 'role']), value: z.string(),
    text: z.string(), tech: z.array(z.string()).default([]),
  }),
});

export const collections = { taxonomy, works, records, skills };
