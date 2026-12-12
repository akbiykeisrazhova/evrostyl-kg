import { useMemo, useState } from 'react'
import { EyeOff, Pencil, Plus, Search, Star, Trash2 } from 'lucide-react'
import { useData } from '../context/DataContext'
import { deleteProduct, saveProduct } from '../lib/api'
import { formatPrice, hasPrice } from '../lib/format'
import ProductImage from '../components/ProductImage'
import ProductForm from './ProductForm'

export default function ProductsTab({ notify }) {
  const { products, categories, reload } = useData()
  const [q, setQ] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [editing, setEditing] = useState(null) // null | {} (новый) | product
  const catById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories])

  const list = products.filter((p) => {
    if (catFilter && p.category_id !== catFilter) return false
    if (q.trim() && !p.name.toLowerCase().includes(q.trim().toLowerCase())) return false
    return true
  })

  async function togglePromo(p) {
    try {
      await saveProduct({ id: p.id, is_promo: !p.is_promo })
      await reload(true)
      notify(p.is_promo ? 'Убрано из акций' : 'Добавлено в акции')
    } catch (e) {
      notify(e.message || 'Ошибка', 'error')
    }
  }

  async function remove(p) {
    if (!window.confirm(`Удалить товар «${p.name}»? Это действие нельзя отменить.`)) return
    try {
      await deleteProduct(p.id)
      await reload(true)
      notify('Товар удалён')
    } catch (e) {
      notify(e.message || 'Не удалось удалить', 'error')
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Поиск по названию" className="input !pl-12" aria-label="Поиск товара" />
        </div>
        <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="input md:w-64" aria-label="Категория">
          <option value="">Все категории</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button onClick={() => setEditing({})} className="btn-gold"><Plus className="h-5 w-5" /> Добавить товар</button>
      </div>

      <p className="mt-4 text-sm text-ink-500">Товаров: <b className="text-ink-900">{list.length}</b> из {products.length}</p>

      <div className="mt-3 space-y-3">
        {list.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-black/5 bg-white p-3 shadow-sm sm:flex-nowrap">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-ink-800">
              <ProductImage src={p.image_url} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1 basis-40">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-sm font-bold text-ink-900 sm:text-base">{p.name}</h3>
                {p.is_promo && <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold uppercase text-ink-900">Акция</span>}
                {p.is_active === false && <span className="inline-flex items-center gap-1 rounded-full bg-ink-900/10 px-2 py-0.5 text-[10px] font-bold uppercase text-ink-500"><EyeOff className="h-3 w-3" /> Скрыт</span>}
              </div>
              <p className="truncate text-xs text-ink-500">{catById[p.category_id]?.name || 'Без категории'}</p>
            </div>
            <div className="text-right text-sm font-bold text-ink-900">
              {hasPrice(p) ? <>{formatPrice(p.price)}<span className="block text-xs font-normal text-ink-500">/ {p.unit}</span></> : <span className="text-xs font-medium text-ink-500">Цена по запросу</span>}
            </div>
            <div className="flex gap-1">
              <button onClick={() => togglePromo(p)} title={p.is_promo ? 'Убрать из акций' : 'Добавить в акции'} aria-label="Акция" className={`rounded-lg p-2.5 transition hover:bg-gold/20 ${p.is_promo ? 'text-gold-dark' : 'text-ink-400'}`}>
                <Star className={`h-5 w-5 ${p.is_promo ? 'fill-gold' : ''}`} />
              </button>
              <button onClick={() => setEditing(p)} title="Изменить" aria-label="Изменить" className="rounded-lg p-2.5 text-ink-700 transition hover:bg-ink-900/5"><Pencil className="h-5 w-5" /></button>
              <button onClick={() => remove(p)} title="Удалить" aria-label="Удалить" className="rounded-lg p-2.5 text-red-500 transition hover:bg-red-50"><Trash2 className="h-5 w-5" /></button>
            </div>
          </div>
        ))}
        {list.length === 0 && <div className="rounded-2xl bg-white p-10 text-center text-sm text-ink-500">Товаров не найдено</div>}
      </div>

      {editing && (
        <ProductForm
          key={editing.id || 'new'}
          product={editing.id ? editing : null}
          categories={categories}
          notify={notify}
          onClose={() => setEditing(null)}
          onSaved={() => reload(true)}
        />
      )}
    </div>
  )
}
