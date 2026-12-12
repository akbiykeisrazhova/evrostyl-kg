import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Minus, PackageCheck, Plus, ShoppingCart, Tag, Truck } from 'lucide-react'
import { useData } from '../context/DataContext'
import { useOrder } from '../context/OrderContext'
import ProductImage from '../components/ProductImage'
import ProductCard from '../components/ProductCard'
import { discountPercent, formatPrice, hasPrice } from '../lib/format'

export default function ProductPage() {
  const { id } = useParams()
  const { visibleProducts, categories, loading } = useData()
  const { openOrder } = useOrder()
  const [qty, setQty] = useState(1)

  const product = visibleProducts.find((p) => String(p.id) === id)
  const category = product && categories.find((c) => c.id === product.category_id)

  useEffect(() => setQty(1), [id])
  useEffect(() => {
    if (product) document.title = `${product.name} — EVROSTYL KG`
    return () => { document.title = 'EVROSTYL KG — строительные материалы оптом' }
  }, [product])

  if (loading && !product) {
    return (
      <div className="container-x grid gap-8 py-10 md:grid-cols-2">
        <div className="skeleton aspect-square rounded-3xl" />
        <div className="space-y-4">
          <div className="skeleton h-8 w-3/4 rounded" />
          <div className="skeleton h-5 w-full rounded" />
          <div className="skeleton h-12 w-1/2 rounded" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="text-3xl font-extrabold text-ink-900">Товар не найден</h1>
        <p className="mt-2 text-ink-500">Возможно, он был удалён или скрыт.</p>
        <Link to="/catalog" className="btn-gold mt-6">Перейти в каталог</Link>
      </div>
    )
  }

  const priced = hasPrice(product)
  const disc = discountPercent(product)
  const safeQty = Math.max(1, Number(qty) || 1)
  const related = visibleProducts.filter((p) => p.category_id === product.category_id && p.id !== product.id).slice(0, 4)
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]))
  const specs = Array.isArray(product.specs) ? product.specs : []

  const order = () => openOrder({ product, quantity: `${safeQty} ${product.unit}` })

  return (
    <div className="container-x py-8 sm:py-12">
      <Link to={category ? `/catalog/${category.slug}` : '/catalog'} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-500 transition hover:text-gold-dark">
        <ArrowLeft className="h-4 w-4" /> {category ? category.name : 'Каталог'}
      </Link>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative overflow-hidden rounded-3xl bg-ink-800 shadow-xl">
          <ProductImage src={product.image_url} alt={product.name} priority className="aspect-square w-full object-cover" />
          {product.is_promo && (
            <span className="absolute left-4 top-4 rounded-full bg-gold px-4 py-1.5 text-xs font-extrabold uppercase text-ink-900 shadow">
              Акция{disc ? ` −${disc}%` : ''}
            </span>
          )}
        </div>

        <div>
          {category && <span className="text-xs font-bold uppercase tracking-widest text-gold-dark">{category.name}</span>}
          <h1 className="mt-2 text-2xl font-extrabold leading-tight text-ink-900 sm:text-4xl">{product.name}</h1>
          <p className="mt-4 leading-relaxed text-ink-500">{product.description}</p>

          <div className="mt-6 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
            {priced ? (
              <div className="flex flex-wrap items-end gap-3">
                <span className="text-3xl font-extrabold text-ink-900 sm:text-4xl">{formatPrice(product.price)}</span>
                <span className="pb-1 text-sm text-ink-500">за {product.unit}</span>
                {disc > 0 && <span className="pb-1 text-base text-ink-400 line-through">{formatPrice(product.old_price)}</span>}
              </div>
            ) : (
              <div>
                <span className="text-2xl font-extrabold text-ink-900">Цена по запросу</span>
                <p className="mt-1 text-sm text-ink-500">Оптовая цена зависит от объёма — узнайте у менеджера.</p>
              </div>
            )}
            {product.promo_note && product.is_promo && (
              <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-gold/15 px-3 py-1.5 text-sm font-semibold text-gold-dark">
                <Tag className="h-4 w-4" /> {product.promo_note}
              </p>
            )}
            {product.min_order && (
              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-ink-700">
                <PackageCheck className="h-4 w-4 text-gold-dark" /> Минимальный оптовый заказ: <b>{product.min_order}</b>
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-ink-900/15 bg-white">
                <button type="button" onClick={() => setQty(Math.max(1, safeQty - 1))} aria-label="Меньше" className="p-3 text-ink-700 hover:text-gold-dark"><Minus className="h-4 w-4" /></button>
                <input
                  type="number" min="1" value={qty}
                  onChange={(e) => setQty(e.target.value)}
                  onBlur={() => setQty(safeQty)}
                  aria-label="Количество"
                  className="w-16 border-0 bg-transparent text-center text-base font-bold text-ink-900 focus:outline-none"
                />
                <button type="button" onClick={() => setQty(safeQty + 1)} aria-label="Больше" className="p-3 text-ink-700 hover:text-gold-dark"><Plus className="h-4 w-4" /></button>
              </div>
              <span className="text-sm text-ink-500">{product.unit}</span>
              {priced && <span className="ml-auto text-sm text-ink-500">Итого: <b className="text-lg text-ink-900">{formatPrice(Number(product.price) * safeQty)}</b></span>}
            </div>

            <button onClick={order} className={`mt-5 w-full py-4 text-base ${priced ? 'btn-gold' : 'btn-gold'}`}>
              <ShoppingCart className="h-5 w-5" /> {priced ? 'Оформить заказ' : 'Узнать оптовую цену'}
            </button>
            <p className="mt-3 flex items-center gap-2 text-xs text-ink-500"><Truck className="h-4 w-4" /> Доставка товаров — уточняйте у менеджера</p>
          </div>

          {specs.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-3 text-lg font-bold text-ink-900">Характеристики</h2>
              <dl className="overflow-hidden rounded-2xl border border-black/5 bg-white">
                {specs.map((s, i) => (
                  <div key={i} className={`flex justify-between gap-4 px-4 py-3 text-sm ${i % 2 ? 'bg-cream' : ''}`}>
                    <dt className="text-ink-500">{s.label}</dt>
                    <dd className="text-right font-semibold text-ink-900">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-extrabold text-ink-900">Похожие товары</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} category={catById[p.category_id]} />)}
          </div>
        </section>
      )}
    </div>
  )
}
