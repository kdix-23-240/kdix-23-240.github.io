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
      codename: z.string().optional(),            // 英字の呼び名（HUD 風ラベルに使う）
      color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(), // 作品のテーマ色。行・詳細ページ・背景の色に使う
      summary: z.string().max(120),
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
      cover: image().optional(),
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

export const collections = { taxonomy, works, records };
