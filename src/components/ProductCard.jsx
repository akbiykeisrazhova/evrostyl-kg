import { Link } from 'react-router-dom'
import { ShoppingCart, PackageCheck } from 'lucide-react'
import ProductImage from './ProductImage'
import { useOrder } from '../context/OrderContext'
import { discountPercent, formatPrice, hasPrice } from '../lib/format'

export default function ProductCard({ product, category }) {
  const { openOrder } = useOrder()
  const priced = hasPrice(product)
  const disc = discountPercent(product)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-ink-800" aria-label={product.name}>
        <ProductImage
          src={product.image_url}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.is_promo && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink-900 shadow">
            Акция{disc ? ` −${disc}%` : ''}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {category && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">{category.name}</span>
        )}
        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-ink-900 transition group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">{product.description}</p>

        <div className="mt-auto pt-4">
          <div className="flex items-end gap-2">
            {priced ? (
              <>
                <span className="text-xl font-extrabold text-ink-900">{formatPrice(product.price)}</span>
                <span className="pb-0.5 text-xs text-ink-500">/ {product.unit}</span>
                {disc > 0 && (
                  <span className="pb-0.5 text-xs text-ink-400 line-through">{formatPrice(product.old_price)}</span>
                )}
              </>
            ) : (
              <span className="text-sm font-bold text-ink-700">Цена по запросу</span>
            )}
          </div>
          {product.min_order && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-ink-500">
              <PackageCheck className="h-3.5 w-3.5 text-gold-dark" /> Мин. заказ: {product.min_order}
            </p>
          )}
          <button
            onClick={() => openOrder({ product })}
            className={`mt-3 w-full ${priced ? 'btn-dark' : 'btn-gold'} !py-2.5`}
          >
            <ShoppingCart className="h-4 w-4" />
            {priced ? 'Заказать' : 'Узнать оптовую цену'}
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white">
      <div className="skeleton aspect-square" />
      <div className="space-y-3 p-4">
        <div className="skeleton h-3 w-1/3 rounded" />
        <div className="skeleton h-5 w-4/5 rounded" />
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-10 w-full rounded-xl" />
      </div>
    </div>
  )
}
