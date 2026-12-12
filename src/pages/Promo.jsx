import { BadgePercent, Percent, Truck } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useOrder } from '../context/OrderContext'
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'

export default function Promo() {
  const { visibleProducts, categories, loading, error, reload } = useData()
  const { openOrder } = useOrder()
  const promo = visibleProducts.filter((p) => p.is_promo)
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]))

  return (
    <>
      <section className="hero-bg relative overflow-hidden">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-x relative py-14 text-center sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gold">
            <BadgePercent className="h-4 w-4" /> Специальные предложения
          </span>
          <h1 className="mt-5 text-4xl font-extrabold uppercase text-white sm:text-6xl">Акции</h1>
          <p className="mx-auto mt-4 max-w-2xl text-ink-300">Товары со скидками, специальными оптовыми предложениями и актуальными ценами. Предложения обновляются — заглядывайте почаще.</p>
        </div>
      </section>

      <div className="container-x py-12">
        <div className="mb-10 grid gap-4 md:grid-cols-3">
          {[
            { icon: Percent, t: 'Цена зависит от объёма', d: 'Чем больше партия — тем ниже цена за единицу. Спрашивайте у менеджера.' },
            { icon: Truck, t: 'Прямые поставки', d: 'Работаем с производителями из России, Казахстана и Китая.' },
            { icon: BadgePercent, t: 'Актуальные цены', d: 'Акционные цены действуют до окончания остатков на складе.' },
          ].map((b) => (
            <div key={b.t} className="flex gap-4 rounded-2xl border border-gold/30 bg-white p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold"><b.icon className="h-6 w-6" /></span>
              <div>
                <h3 className="font-bold text-ink-900">{b.t}</h3>
                <p className="mt-1 text-sm text-ink-500">{b.d}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle eyebrow="Сейчас действуют" title="Товары по акции" />
        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <p className="font-medium text-red-700">{error}</p>
            <button onClick={() => reload()} className="btn-dark mt-4">Попробовать ещё раз</button>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => <ProductCardSkeleton key={i} />)}
          </div>
        ) : promo.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold text-ink-900">Сейчас нет активных акций</h2>
            <p className="mt-2 text-sm text-ink-500">Напишите нам — расскажем о специальных ценах для оптовых покупателей.</p>
            <button onClick={() => openOrder()} className="btn-gold mt-5">Узнать оптовую цену</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promo.map((p) => <ProductCard key={p.id} product={p} category={catById[p.category_id]} />)}
          </div>
        )}
      </div>
    </>
  )
}
