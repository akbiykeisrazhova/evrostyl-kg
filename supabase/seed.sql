-- Стартовые данные каталога EVROSTYL KG (сгенерировано scripts/gen-seed-sql.mjs)
-- Можно запускать повторно: уже существующие записи не дублируются.

insert into public.categories (name, slug, sort_order) values
  ('Шпаклёвка', 'putty', 1),
  ('Краски и цветные маркировки', 'paints', 2),
  ('Цемент и строительные смеси', 'cement', 3),
  ('Профили и металлические изделия', 'profiles', 4),
  ('Гипсокартон', 'drywall', 5),
  ('Утеплители', 'insulation', 6),
  ('Клей и отделочные материалы', 'glue', 7),
  ('Другие строительные материалы', 'other', 8)
on conflict (slug) do nothing;

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Финишная шпаклёвка, ведро', 'Готовая финишная шпаклёвка для идеально ровной поверхности стен и потолков под покраску и обои. Легко наносится и шлифуется.', '[{"label":"Тип","value":"Финишная, готовая к применению"},{"label":"Применение","value":"Внутренние работы"},{"label":"Фасовка","value":"Ведро"},{"label":"Основа","value":"Полимерная"}]'::jsonb, null, null, 'вед.', 'от 10 вёдер', '/products/putty-finish.svg', true, 'Специальная оптовая цена от объёма', true, 1
from public.categories c
where c.slug = 'putty'
  and not exists (select 1 from public.products x where x.name = 'Финишная шпаклёвка, ведро');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Стартовая шпаклёвка, мешок', 'Сухая шпаклёвка для первичного выравнивания стен и устранения крупных неровностей перед финишным слоем.', '[{"label":"Тип","value":"Стартовая (базовая)"},{"label":"Применение","value":"Внутренние работы"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/putty-start.svg', false, '', true, 2
from public.categories c
where c.slug = 'putty'
  and not exists (select 1 from public.products x where x.name = 'Стартовая шпаклёвка, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гипсовая шпаклёвка, мешок', 'Гипсовая шпаклёвка для выравнивания и отделки стен и потолков в сухих помещениях.', '[{"label":"Основа","value":"Гипс"},{"label":"Применение","value":"Внутренние работы, сухие помещения"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/putty-gypsum.svg', false, '', true, 3
from public.categories c
where c.slug = 'putty'
  and not exists (select 1 from public.products x where x.name = 'Гипсовая шпаклёвка, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Акриловая шпаклёвка, ведро', 'Готовая акриловая шпаклёвка для заделки трещин и выравнивания поверхностей. Хорошая адгезия, удобна в работе.', '[{"label":"Основа","value":"Акрил"},{"label":"Применение","value":"Внутренние работы"},{"label":"Фасовка","value":"Ведро"}]'::jsonb, null, null, 'вед.', 'от 10 вёдер', '/products/putty-acrylic.svg', false, '', true, 4
from public.categories c
where c.slug = 'putty'
  and not exists (select 1 from public.products x where x.name = 'Акриловая шпаклёвка, ведро');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Грунтовка глубокого проникновения, ведро', 'Грунтовка для подготовки оснований перед шпаклёвкой, покраской и поклейкой обоев. Укрепляет поверхность и снижает расход отделочных материалов.', '[{"label":"Назначение","value":"Подготовка оснований"},{"label":"Применение","value":"Внутренние и наружные работы"},{"label":"Фасовка","value":"Ведро"}]'::jsonb, 1880, null, 'вед.', 'от 10 вёдер', '/products/primer.svg', true, 'Акция', true, 5
from public.categories c
where c.slug = 'paints'
  and not exists (select 1 from public.products x where x.name = 'Грунтовка глубокого проникновения, ведро');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Водоэмульсионная краска, белая', 'Белая краска для потолков и стен внутри помещений. Равномерно ложится, быстро сохнет, хорошо колеруется.', '[{"label":"Цвет","value":"Белый (колеруется)"},{"label":"Применение","value":"Внутренние работы"},{"label":"Основа","value":"Водная эмульсия"}]'::jsonb, null, null, 'вед.', 'от 10 вёдер', '/products/paint-interior.svg', false, '', true, 6
from public.categories c
where c.slug = 'paints'
  and not exists (select 1 from public.products x where x.name = 'Водоэмульсионная краска, белая');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Фасадная краска', 'Атмосферостойкая краска для наружных работ: бетон, штукатурка, кирпич. Устойчива к влаге и перепадам температур.', '[{"label":"Применение","value":"Наружные работы"},{"label":"Основа","value":"Водно-дисперсионная"},{"label":"Устойчивость","value":"Влага, перепады температур"}]'::jsonb, null, null, 'вед.', 'от 10 вёдер', '/products/paint-facade.svg', false, '', true, 7
from public.categories c
where c.slug = 'paints'
  and not exists (select 1 from public.products x where x.name = 'Фасадная краска');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Строительные каски (цветная маркировка)', 'Каски для стройплощадки. Цвет каски показывает роль на объекте: белая — руководители и инженеры, жёлтая — рабочие, синяя — технический персонал, красная — охрана, зелёная — безопасность, оранжевая — подрядчики.', '[{"label":"Цвета","value":"Белая, жёлтая, синяя, красная, зелёная, оранжевая"},{"label":"Назначение","value":"Защита головы, цветная маркировка персонала"}]'::jsonb, null, null, 'шт.', 'от 10 штук', '/products/helmets.svg', false, '', true, 8
from public.categories c
where c.slug = 'paints'
  and not exists (select 1 from public.products x where x.name = 'Строительные каски (цветная маркировка)');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Цемент М500, мешок 50 кг', 'Портландцемент для бетона, растворов и стяжек. Подходит для фундаментов, плит и кладочных работ.', '[{"label":"Марка","value":"М500"},{"label":"Фасовка","value":"Мешок 50 кг"},{"label":"Применение","value":"Бетон, растворы, стяжки"}]'::jsonb, null, null, 'меш.', 'от 1 тонны', '/products/cement.svg', false, '', true, 9
from public.categories c
where c.slug = 'cement'
  and not exists (select 1 from public.products x where x.name = 'Цемент М500, мешок 50 кг');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Цементно-песчаная смесь, мешок', 'Готовая сухая смесь для кладки, штукатурки и выравнивания оснований. Достаточно добавить воду.', '[{"label":"Состав","value":"Цемент + песок"},{"label":"Применение","value":"Кладка, штукатурка, стяжка"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 1 тонны', '/products/cps.svg', false, '', true, 10
from public.categories c
where c.slug = 'cement'
  and not exists (select 1 from public.products x where x.name = 'Цементно-песчаная смесь, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гипсовая штукатурка, мешок', 'Гипсовая штукатурка для машинного и ручного нанесения. Создаёт ровное основание под финишную отделку.', '[{"label":"Основа","value":"Гипс"},{"label":"Применение","value":"Внутренние работы"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/plaster-gypsum.svg', true, 'Специальная оптовая цена от объёма', true, 11
from public.categories c
where c.slug = 'cement'
  and not exists (select 1 from public.products x where x.name = 'Гипсовая штукатурка, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Наливной пол, мешок', 'Самовыравнивающаяся смесь для создания ровного основания пола под ламинат, плитку и линолеум.', '[{"label":"Тип","value":"Самовыравнивающийся"},{"label":"Применение","value":"Внутренние работы"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/self-leveling.svg', false, '', true, 12
from public.categories c
where c.slug = 'cement'
  and not exists (select 1 from public.products x where x.name = 'Наливной пол, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Профиль потолочный ПП 60×27', 'Оцинкованный потолочный профиль для каркаса подвесных потолков и перегородок из гипсокартона.', '[{"label":"Тип","value":"Потолочный (ПП)"},{"label":"Сечение","value":"60×27 мм"},{"label":"Покрытие","value":"Оцинкованная сталь"}]'::jsonb, null, null, 'шт.', 'от 100 штук', '/products/profile-pp.svg', false, '', true, 13
from public.categories c
where c.slug = 'profiles'
  and not exists (select 1 from public.products x where x.name = 'Профиль потолочный ПП 60×27');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Профиль направляющий ПН 28×27', 'Направляющий профиль для монтажа каркаса под гипсокартон — по периметру потолка и стен.', '[{"label":"Тип","value":"Направляющий (ПН)"},{"label":"Сечение","value":"28×27 мм"},{"label":"Покрытие","value":"Оцинкованная сталь"}]'::jsonb, null, null, 'шт.', 'от 100 штук', '/products/profile-pn.svg', false, '', true, 14
from public.categories c
where c.slug = 'profiles'
  and not exists (select 1 from public.products x where x.name = 'Профиль направляющий ПН 28×27');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гвозди строительные', 'Строительные гвозди для плотницких и общестроительных работ. Разные размеры в наличии — уточняйте у менеджера.', '[{"label":"Тип","value":"Строительные"},{"label":"Материал","value":"Сталь"},{"label":"Размеры","value":"Разные, уточняйте"}]'::jsonb, 90, null, 'кг', 'от 25 кг', '/products/nails.svg', true, 'Акция', true, 15
from public.categories c
where c.slug = 'profiles'
  and not exists (select 1 from public.products x where x.name = 'Гвозди строительные');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Саморезы для гипсокартона и металла', 'Фосфатированные саморезы для крепления гипсокартона к металлическому и деревянному каркасу.', '[{"label":"Покрытие","value":"Фосфат"},{"label":"Применение","value":"Гипсокартон, профиль"},{"label":"Размеры","value":"Разные, уточняйте"}]'::jsonb, null, null, 'упак.', 'от 10 упаковок', '/products/screws.svg', false, '', true, 16
from public.categories c
where c.slug = 'profiles'
  and not exists (select 1 from public.products x where x.name = 'Саморезы для гипсокартона и металла');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гипсокартон стеновой 12,5 мм', 'Стандартный гипсокартонный лист для обшивки стен и перегородок в помещениях с нормальной влажностью.', '[{"label":"Толщина","value":"12,5 мм"},{"label":"Размер","value":"2500×1200 мм"},{"label":"Применение","value":"Стены и перегородки"}]'::jsonb, null, null, 'лист', 'от 50 листов', '/products/gkl-wall.svg', false, '', true, 17
from public.categories c
where c.slug = 'drywall'
  and not exists (select 1 from public.products x where x.name = 'Гипсокартон стеновой 12,5 мм');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гипсокартон потолочный 9,5 мм', 'Облегчённый гипсокартонный лист для потолков. Лёгкий вес — удобнее монтаж и меньше нагрузка на каркас.', '[{"label":"Толщина","value":"9,5 мм"},{"label":"Размер","value":"2500×1200 мм"},{"label":"Применение","value":"Потолки"}]'::jsonb, null, null, 'лист', 'от 50 листов', '/products/gkl-ceiling.svg', false, '', true, 18
from public.categories c
where c.slug = 'drywall'
  and not exists (select 1 from public.products x where x.name = 'Гипсокартон потолочный 9,5 мм');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Гипсокартон влагостойкий 12,5 мм', 'Влагостойкий гипсокартон для кухонь, ванных комнат и других помещений с повышенной влажностью.', '[{"label":"Толщина","value":"12,5 мм"},{"label":"Размер","value":"2500×1200 мм"},{"label":"Тип","value":"Влагостойкий (ГКЛВ)"}]'::jsonb, null, null, 'лист', 'от 50 листов', '/products/gkl-moisture.svg', false, '', true, 19
from public.categories c
where c.slug = 'drywall'
  and not exists (select 1 from public.products x where x.name = 'Гипсокартон влагостойкий 12,5 мм');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Минеральная вата в рулонах', 'Тепло- и звукоизоляция для стен, перегородок, кровли и каркасных конструкций. Негорючий материал.', '[{"label":"Тип","value":"Минеральная вата"},{"label":"Форма","value":"Рулон"},{"label":"Свойства","value":"Негорючая, тепло- и звукоизоляция"}]'::jsonb, null, null, 'рулон', 'от 20 рулонов', '/products/wool-roll.svg', false, '', true, 20
from public.categories c
where c.slug = 'insulation'
  and not exists (select 1 from public.products x where x.name = 'Минеральная вата в рулонах');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Пенопласт (плиты)', 'Лёгкий утеплитель для фасадов, полов, стен и потолков. Разная плотность и толщина — подберём под задачу.', '[{"label":"Тип","value":"Пенополистирол (ППС)"},{"label":"Форма","value":"Плиты"},{"label":"Толщина и плотность","value":"Разные, уточняйте"}]'::jsonb, null, null, 'лист', 'от 50 листов', '/products/foam-eps.svg', false, '', true, 21
from public.categories c
where c.slug = 'insulation'
  and not exists (select 1 from public.products x where x.name = 'Пенопласт (плиты)');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Экструзионный пенополистирол', 'Плотный влагостойкий утеплитель для фундаментов, цоколей, полов и кровель.', '[{"label":"Тип","value":"Экструзионный пенополистирол"},{"label":"Свойства","value":"Влагостойкий, прочный"},{"label":"Толщина","value":"Разная, уточняйте"}]'::jsonb, null, null, 'лист', 'от 50 листов', '/products/foam-xps.svg', false, '', true, 22
from public.categories c
where c.slug = 'insulation'
  and not exists (select 1 from public.products x where x.name = 'Экструзионный пенополистирол');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Плиточный клей, мешок 25 кг', 'Клей для укладки керамической плитки и керамогранита на стены и пол внутри и снаружи помещений.', '[{"label":"Применение","value":"Плитка, керамогранит"},{"label":"Фасовка","value":"Мешок 25 кг"},{"label":"Основа","value":"Цемент"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/tile-glue.svg', false, '', true, 23
from public.categories c
where c.slug = 'glue'
  and not exists (select 1 from public.products x where x.name = 'Плиточный клей, мешок 25 кг');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Клей для гипсокартона, мешок', 'Гипсовый монтажный клей для крепления гипсокартона и пазогребневых плит к стенам без каркаса.', '[{"label":"Основа","value":"Гипс"},{"label":"Применение","value":"Монтаж ГКЛ, ПГП"},{"label":"Фасовка","value":"Мешок"}]'::jsonb, null, null, 'меш.', 'от 20 мешков', '/products/gkl-glue.svg', false, '', true, 24
from public.categories c
where c.slug = 'glue'
  and not exists (select 1 from public.products x where x.name = 'Клей для гипсокартона, мешок');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Затирка для швов', 'Затирка для заполнения межплиточных швов. Доступна в разных цветах — уточняйте наличие.', '[{"label":"Применение","value":"Швы плитки"},{"label":"Цвета","value":"Разные, уточняйте"}]'::jsonb, null, null, 'вед.', 'от 10 вёдер', '/products/grout.svg', false, '', true, 25
from public.categories c
where c.slug = 'glue'
  and not exists (select 1 from public.products x where x.name = 'Затирка для швов');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Монтажная пена', 'Полиуретановая монтажная пена для заполнения швов, монтажа окон и дверей, теплоизоляции стыков.', '[{"label":"Тип","value":"Полиуретановая"},{"label":"Применение","value":"Монтаж, заполнение швов"}]'::jsonb, null, null, 'шт.', 'от 12 штук', '/products/foam-pu.svg', false, '', true, 26
from public.categories c
where c.slug = 'other'
  and not exists (select 1 from public.products x where x.name = 'Монтажная пена');

insert into public.products (category_id, name, description, specs, price, old_price, unit, min_order, image_url, is_promo, promo_note, is_active, sort_order)
select c.id, 'Силиконовый герметик', 'Герметик для швов и стыков в ванных, кухнях, окнах. Влагостойкий и эластичный.', '[{"label":"Основа","value":"Силикон"},{"label":"Применение","value":"Швы, стыки, сантехника"}]'::jsonb, null, null, 'шт.', 'от 24 штук', '/products/sealant.svg', false, '', true, 27
from public.categories c
where c.slug = 'other'
  and not exists (select 1 from public.products x where x.name = 'Силиконовый герметик');

