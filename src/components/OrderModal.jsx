import { useEffect } from 'react'
import { X } from 'lucide-react'
import OrderForm from './OrderForm'

export default function OrderModal({ initial, onClose }) {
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

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Оформление заявки"
    >
      <div className="relative max-h-[94vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl animate-pop sm:rounded-3xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 rounded-full p-2 text-ink-500 transition hover:bg-ink-900/5 hover:text-ink-900"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">Оптовая заявка</p>
        <h2 className="mb-5 mt-1 pr-8 text-2xl font-extrabold text-ink-900">Оставить заявку</h2>
        <OrderForm key={initial?.key} initial={initial || {}} onDone={onClose} />
      </div>
    </div>
  )
}
