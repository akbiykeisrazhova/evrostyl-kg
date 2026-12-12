import { useCallback, useEffect, useState } from 'react'
import { CheckCheck, Loader2, MessageCircle, Phone, RefreshCw, RotateCcw, Trash2 } from 'lucide-react'
import { deleteOrder, fetchOrders, setOrderStatus } from '../lib/api'
import { formatDate, normalizePhone } from '../lib/format'

export default function OrdersTab({ notify, onChange }) {
  const [orders, setOrders] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      setOrders(await fetchOrders())
    } catch (e) {
      console.error(e)
      notify('Не удалось загрузить заявки', 'error')
      setOrders((o) => o || [])
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    load()
  }, [load])

  async function toggle(o) {
    try {
      await setOrderStatus(o.id, o.status === 'new' ? 'processed' : 'new')
      await load()
      onChange?.()
    } catch (e) {
      notify(e.message || 'Ошибка', 'error')
    }
  }

  async function remove(o) {
    if (!window.confirm(`Удалить заявку от ${o.name}?`)) return
    try {
      await deleteOrder(o.id)
      await load()
      onChange?.()
      notify('Заявка удалена')
    } catch (e) {
      notify(e.message || 'Не удалось удалить', 'error')
    }
  }

  if (orders === null) {
    return <div className="flex justify-center py-16"><Loader2 className="h-8 w-8 animate-spin text-gold" /></div>
  }

  const list = orders.filter((o) => filter === 'all' || o.status === filter)
  const FILTERS = [['all', 'Все'], ['new', 'Новые'], ['processed', 'Обработаны']]

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {FILTERS.map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)} className={`chip ${filter === id ? 'chip-active' : ''}`}>{label}</button>
          ))}
        </div>
        <button onClick={load} disabled={loading} className="btn-outline-dark !py-2">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Обновить
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {list.map((o) => (
          <article key={o.id} className={`rounded-2xl border bg-white p-4 shadow-sm sm:p-5 ${o.status === 'new' ? 'border-gold/60' : 'border-black/5'}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-extrabold text-ink-900">{o.name}</h3>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${o.status === 'new' ? 'bg-red-500 text-white' : 'bg-green-100 text-green-700'}`}>
                    {o.status === 'new' ? 'Новая' : 'Обработана'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-ink-500">{formatDate(o.created_at)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a href={`tel:+${normalizePhone(o.phone)}`} className="btn-outline-dark !px-3 !py-2 text-xs"><Phone className="h-4 w-4" /> {o.phone}</a>
                <a href={`https://wa.me/${normalizePhone(o.phone)}`} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25D366] !px-3 !py-2 text-xs text-white"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
              </div>
            </div>
            <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <div><dt className="inline text-ink-500">Товар: </dt><dd className="inline font-semibold text-ink-900">{o.product_name}</dd></div>
              <div><dt className="inline text-ink-500">Количество: </dt><dd className="inline font-semibold text-ink-900">{o.quantity}</dd></div>
              {o.comment && <div className="sm:col-span-2"><dt className="inline text-ink-500">Комментарий: </dt><dd className="inline text-ink-900">{o.comment}</dd></div>}
            </dl>
            <div className="mt-4 flex gap-2 border-t border-black/5 pt-3">
              <button onClick={() => toggle(o)} className="btn-dark !px-4 !py-2 text-xs">
                {o.status === 'new' ? <><CheckCheck className="h-4 w-4" /> Отметить обработанной</> : <><RotateCcw className="h-4 w-4" /> Вернуть в новые</>}
              </button>
              <button onClick={() => remove(o)} className="btn !px-3 !py-2 text-xs text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /> Удалить</button>
            </div>
          </article>
        ))}
        {list.length === 0 && (
          <div className="rounded-2xl bg-white p-12 text-center text-sm text-ink-500">
            {orders.length === 0 ? 'Заявок пока нет. Когда клиент отправит заявку, она появится здесь.' : 'В этом разделе заявок нет.'}
          </div>
        )}
      </div>
    </div>
  )
}
