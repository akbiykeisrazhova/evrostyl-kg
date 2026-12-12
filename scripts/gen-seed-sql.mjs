// Генерирует supabase/seed.sql из src/lib/seed.js. Запуск: npm run gen:seed
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEED_CATEGORIES, SEED_PRODUCTS } from '../src/lib/seed.js'

const q = (v) => `'${String(v).replace(/'/g, "''")}'`
const num = (v) => (v === null || v === undefined ? 'null' : Number(v))

let sql = `-- Стартовые данные каталога EVROSTYL KG (сгенерировано scripts/gen-seed-sql.mjs)
-- Можно запускать повторно: уже существующие записи не дублируются.

insert into public.categories (name, slug, sort_order) values
${SEED_CATEGORIES.map((c) => `  (${q(c.name)}, ${q(c.slug)}, ${c.sort_order})`).join(',\n')}
on conflict (slug) do nothing;

`

for (const p of SEED_PRODUCTS) {
  sql += `insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, ${q(p.name)}, ${q(p.description)}, ${q(JSON.stringify(p.specs))}::jsonb, ${num(p.price)}, ${num(p.old_price)}, ${q(p.unit)}, ${q(p.min_order)}, ${q(p.image_url)}, ${p.is_promo}, ${q(p.promo_note)}, true, ${p.sort_order}
from public.categories c
where c.slug = ${q(p.category_slug)}
  and not exists (select 1 from public.products x where x.name = ${q(p.name)});

`
}

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../supabase/seed.sql')
fs.writeFileSync(out, sql)
console.log('Готово:', out)
