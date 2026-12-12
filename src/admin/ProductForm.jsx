import { useEffect, useState } from 'react'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { saveProduct, uploadImage } from '../lib/api'
import { parseSpecs, specsToText } from '../lib/format'
import ProductImage from '../components/ProductImage'

const numOrNull = (v) => {
  if (v === '' || v === null || v === undefined) return null
  const n = Number(String(v).replace(',', '.').replace(/\s/g, ''))
  return Number.isFinite(n) && n >= 0 ? n : NaN
}

export default function ProductForm({ product, categories, onClose, onSaved, notify }) {
  const isNew = !product?.id
  const [f, setF] = useState({
    name: product?.name || '',
    category_id: product?.category_id || categories[0]?.id || '',
    description: product?.description || '',
    specsText: specsToText(product?.specs),
    price: product?.price ?? '',
    old_price: product?.old_price ?? '',
    unit: product?.unit || 'шт.',
    min_order: product?.min_order || '',
    image_url: product?.image_url || '',
    is_promo: !!product?.is_promo,
    promo_note: product?.promo_note || '',
    is_active: product ? product.is_active !== false : true,
  })
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  async function onFile(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const url = await uploadImage(file)
      setF((s) => ({ ...s, image_url: url }))
    } catch (err) {
      setError(err.message || 'Не удалось загрузить фото')
    } finally {
      setUploading(false)
    }
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (f.name.trim().length < 2) return setError('Введите название товара')
    const price = numOrNull(f.price)
    const old_price = numOrNull(f.old_price)
    if (Number.isNaN(price) || Number.isNaN(old_price)) return setError('Цена должна быть числом')
    setBusy(true)
    try {
      await saveProduct({
        id: product?.id,
        name: f.name.trim(),
        category_id: f.category_id || null,
        description: f.description.trim(),
        specs: parseSpecs(f.specsText),
        price,
        old_price,
        unit: f.unit.trim() || 'шт.',
        min_order: f.min_order.trim(),
        image_url: f.image_url.trim(),
        is_promo: f.is_promo,
        promo_note: f.promo_note.trim(),
        is_active: f.is_active,
      })
      notify(isNew ? 'Товар добавлен' : 'Изменения сохранены')
      await onSaved()
      onClose()
    } catch (err) {
      console.error(err)
      setError(err.message || 'Не удалось сохранить')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form onSubmit={submit} className="relative flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl animate-pop sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-4">
          <h2 className="text-xl font-extrabold text-ink-900">{isNew ? 'Новый товар' : 'Редактирование товара'}</h2>
          <button type="button" onClick={onClose} aria-label="Закрыть" className="rounded-full p-2 text-ink-500 hover:bg-ink-900/5"><X className="h-5 w-5" /></button>
        </div>

        <div className="grid flex-1 gap-5 overflow-y-auto p-6 md:grid-cols-[220px_1fr]">
          <div>
            <span className="label">Фото товара</span>
            <div className="overflow-hidden rounded-2xl bg-ink-800">
              <ProductImage src={f.image_url} alt="" className="aspect-square w-full object-cover" />
            </div>
            <label className={`btn-outline-dark mt-3 w-full cursor-pointer !py-2.5 ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
              {uploading ? 'Загрузка…' : 'Загрузить фото'}
              <input type="file" accept="image/*" className="hidden" onChange={onFile} />
            </label>
            <input value={f.image_url.startsWith('data:') ? '' : f.image_url} onChange={set('image_url')} placeholder="…или вставьте ссылку на фото" className="input mt-2 !py-2 text-xs" aria-label="Ссылка на фото" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="label" htmlFor="pf-name">Название *</label>
              <input id="pf-name" value={f.name} onChange={set('name')} className="input" placeholder="Например: Цемент М500, мешок 50 кг" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="pf-cat">Категория</label>
                <select id="pf-cat" value={f.category_id} onChange={set('category_id')} className="input">
                  <option value="">Без категории</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="pf-unit">Единица (шт., мешок, кг…)</label>
                <input id="pf-unit" value={f.unit} onChange={set('unit')} className="input" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="label" htmlFor="pf-price">Цена, сом</label>
                <input id="pf-price" inputMode="decimal" value={f.price} onChange={set('price')} className="input" placeholder="пусто = по запросу" />
              </div>
              <div>
                <label className="label" htmlFor="pf-old">Старая цена</label>
                <input id="pf-old" inputMode="decimal" value={f.old_price} onChange={set('old_price')} className="input" placeholder="для скидки" />
              </div>
              <div>
                <label className="label" htmlFor="pf-min">Мин. заказ</label>
                <input id="pf-min" value={f.min_order} onChange={set('min_order')} className="input" placeholder="от 10 мешков" />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="pf-desc">Описание</label>
              <textarea id="pf-desc" rows={3} value={f.description} onChange={set('description')} className="input resize-none" />
            </div>
            <div>
              <label className="label" htmlFor="pf-specs">Характеристики (каждая с новой строки: «Название: значение»)</label>
              <textarea id="pf-specs" rows={4} value={f.specsText} onChange={set('specsText')} className="input resize-none font-mono text-xs" placeholder={'Марка: М500\nФасовка: мешок 50 кг'} />
            </div>
            <div className="space-y-3 rounded-2xl bg-cream p-4">
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink-900">
                <input type="checkbox" checked={f.is_promo} onChange={set('is_promo')} className="h-5 w-5 accent-[#d4af37]" /> Товар участвует в акции
              </label>
              {f.is_promo && (
                <input value={f.promo_note} onChange={set('promo_note')} className="input" placeholder="Подпись акции, например: Акция до конца месяца" aria-label="Подпись акции" />
              )}
              <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold text-ink-900">
                <input type="checkbox" checked={f.is_active} onChange={set('is_active')} className="h-5 w-5 accent-[#d4af37]" /> Показывать на сайте
              </label>
            </div>
          </div>
        </div>

        <div className="border-t border-black/5 px-6 py-4">
          {error && <p className="mb-3 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-outline-dark">Отмена</button>
            <button type="submit" disabled={busy || uploading} className="btn-gold min-w-36">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Сохранить
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
