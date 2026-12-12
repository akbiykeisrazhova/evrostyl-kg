import { Link } from 'react-router-dom'
import { ArrowRight, BadgePercent, Handshake, ShieldCheck, Truck, ClipboardList, MessageCircle, PhoneCall } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useOrder } from '../context/OrderContext'
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import { categoryIcon } from '../lib/icons'

const STATS = [
  { value: '10+', label: 'лет на рынке' },
  { value: '3', label: 'страны-поставщика' },
  { value: '35 тыс.', label: 'подписчиков в Instagram' },
  { value: '8', label: 'категорий товаров' },
]

const ADVANTAGES = [
  { icon: Truck, title: 'Прямые поставки', text: 'Работаем напрямую с производителями в России, Казахстане и Китае — без лишних посредников.' },
  { icon: BadgePercent, title: 'Выгодные цены', text: 'Оптовые цены от объёма и регулярные акции. Чем больше берёте — тем выгоднее.' },
  { icon: ShieldCheck, title: 'Качество', text: 'Проверенные материалы для строительства и отделки: от шпаклёвки до утеплителей.' },
  { icon: Handshake, title: 'Надёжное сотрудничество', text: 'Более 10 лет работаем с бригадами, магазинами и строительными компаниями.' },
]

const STEPS = [
  { icon: ClipboardList, title: 'Выберите товар', text: 'Найдите нужный материал в каталоге или воспользуйтесь поиском.' },
  { icon: MessageCircle, title: 'Оставьте заявку', text: 'Заполните короткую форму — заявка уйдёт нам в WhatsApp.' },
  { icon: PhoneCall, title: 'Получите цену', text: 'Менеджер свяжется, назовёт оптовую цену и условия доставки.' },
]

export default function Home() {
  const { categories, visibleProducts, loading, error, reload } = useData()
  const { openOrder } = useOrder()
  const promo = visibleProducts.filter((p) => p.is_promo).slice(0, 4)
  const popular = visibleProducts.slice(0, 8)
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]))

  return (
    <>
      {/* HERO */}
      <section className="hero-bg relative overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-x relative grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold">
              EVROSTYL KG · оптовая торговля
            </span>
            <h1 className="mt-6 text-[1.9rem] font-extrabold uppercase leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Строительные материалы оптом <span className="text-gold">по выгодным ценам</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
              Качественные строительные материалы. Прямые поставки из России, Казахстана и Китая. Более 10 лет на рынке.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/catalog" className="btn-gold px-7 py-4 text-base">
                Смотреть каталог <ArrowRight className="h-5 w-5" />
              </Link>
              <button onClick={() => openOrder()} className="btn-outline-light px-7 py-4 text-base">
                Получить оптовую цену
              </button>
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative animate-fade-in">
              <div className="absolute -inset-6 rounded-full bg-gold/20 blur-3xl" />
              <img src="/logo.png" alt="Логотип EVROSTYL KG" width="360" height="360" className="relative h-80 w-80 rounded-full ring-2 ring-gold/60 xl:h-96 xl:w-96" />
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-black/30">
          <div className="container-x grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center md:text-left">
                <div className="font-display text-2xl font-extrabold text-gold sm:text-3xl">{s.value}</div>
                <div className="text-xs text-ink-300 sm:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* КАТЕГОРИИ */}
      <section className="container-x pt-16">
        <SectionTitle eyebrow="Каталог" title="Категории товаров" text="Выберите раздел — внутри вы найдёте фото, описание, характеристики и минимальный объём заказа." />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = categoryIcon(c.slug)
            const n = visibleProducts.filter((p) => p.category_id === c.id).length
            return (
              <Reveal key={c.id} delay={(i % 4) * 60}>
                <Link
                  to={`/catalog/${c.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-black/5 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl sm:p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-gold transition group-hover:bg-gold group-hover:text-ink-900 sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <h3 className="mt-4 text-sm font-bold leading-snug text-ink-900 sm:text-base">{c.name}</h3>
                  <p className="mt-1 text-xs text-ink-500">{n} {n === 1 ? 'товар' : n >= 2 && n <= 4 ? 'товара' : 'товаров'}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-gold-dark">
                    Открыть <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            )
          })}
          {loading && categories.length === 0 && Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton h-40 rounded-2xl" />)}
        </div>
      </section>

      {/* АКЦИИ */}
      {promo.length > 0 && (
        <section className="mt-16 bg-ink-900 py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionTitle light eyebrow="Горячие предложения" title="Акции" />
              <Link to="/promo" className="btn-outline-light mb-8 !py-2.5">Все акции <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {promo.map((p) => <ProductCard key={p.id} product={p} category={catById[p.category_id]} />)}
            </div>
          </div>
        </section>
      )}

      {/* ПОПУЛЯРНОЕ */}
      <section className="container-x pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="В наличии" title="Популярные товары" />
          <Link to="/catalog" className="btn-outline-dark mb-8 !py-2.5">Весь каталог <ArrowRight className="h-4 w-4" /></Link>
        </div>
        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <button onClick={() => reload()} className="btn-dark mt-4">Попробовать ещё раз</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {loading
              ? Array.from({ length: 8 }, (_, i) => <ProductCardSkeleton key={i} />)
              : popular.map((p) => <ProductCard key={p.id} product={p} category={catById[p.category_id]} />)}
          </div>
        )}
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section className="container-x pt-16">
        <SectionTitle center eyebrow="Почему мы" title="Почему выбирают EVROSTYL KG" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((a, i) => (
            <Reveal key={a.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold-dark"><a.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* КАК ЗАКАЗАТЬ */}
      <section className="container-x pt-16">
        <SectionTitle center eyebrow="Просто и быстро" title="Как сделать заказ" />
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="relative h-full overflow-hidden rounded-2xl bg-ink-900 p-6 text-white">
                <span className="absolute -right-2 -top-4 font-display text-8xl font-extrabold text-white/5">{i + 1}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-ink-900"><s.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-16">
        <div className="hero-bg relative overflow-hidden rounded-3xl p-8 text-center sm:p-14">
          <h2 className="text-2xl font-extrabold text-white sm:text-4xl">Нужна оптовая цена?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-300">Оставьте заявку — мы быстро ответим в WhatsApp и подберём лучшее предложение под ваш объём.</p>
          <button onClick={() => openOrder()} className="btn-gold mt-6 px-8 py-4 text-base">Оставить заявку</button>
        </div>
      </section>
    </>
  )
}
