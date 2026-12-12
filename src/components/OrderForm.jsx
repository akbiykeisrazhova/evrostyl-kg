import { useState } from 'react'
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import { createOrder } from '../lib/api'
import { buildOrderMessage, waLink } from '../lib/whatsapp'
import { COMPANY } from '../lib/config'

const withTimeout = (promise, ms) =>
  Promise.race([promise, new Promise((resolve) => setTimeout(resolve, ms))])

export default function OrderForm({ initial = {}, onDone, dark = false }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    product_name: initial.product_name || '',
    quantity: initial.quantity || '',
    comment: '',
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [waUrl, setWaUrl] = useState('')

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  function validate() {
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Введите ваше имя'
    if (form.phone.replace(/\D/g, '').length < 9) er.phone = 'Введите корректный номер телефона'
    if (form.product_name.trim().length < 2) er.product_name = 'Укажите название товара'
    if (!form.quantity.trim()) er.quantity = 'Укажите количество'
    setErrors(er)
    return Object.keys(er).length === 0
  }

  async function submit(e) {
    e.preventDefault()
    if (status === 'sending') return
    if (!validate()) return
    setStatus('sending')
    // Сохраняем заявку в базу (админ увидит её в панели). Если база недоступна —
    // всё равно отправляем в WhatsApp, чтобы клиент не потерял заявку.
    try {
      await withTimeout(createOrder({ ...form, product_id: initial.product_id }), 5000)
    } catch (err) {
      console.error('Не удалось сохранить заявку в базе', err)
    }
    const url = waLink(buildOrderMessage(form))
    setWaUrl(url)
    setStatus('done')
    try {
      window.open(url, '_blank', 'noopener')
    } catch {
      /* кнопка ниже откроет вручную */
    }
  }

  if (status === 'done') {
    return (
      <div className="animate-pop py-4 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-green-500" />
        <h3 className={`mt-4 text-xl font-extrabold ${dark ? 'text-white' : 'text-ink-900'}`}>Заявка готова!</h3>
        <p className={`mx-auto mt-2 max-w-sm text-sm ${dark ? 'text-ink-300' : 'text-ink-500'}`}>
          Нажмите кнопку ниже, чтобы отправить её нам в WhatsApp. Если окно не открылось само — просто нажмите ещё раз.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-5 w-full bg-[#25D366] text-white shadow-lg shadow-green-500/30 hover:bg-[#1fb957]"
        >
          <MessageCircle className="h-5 w-5" /> Отправить в WhatsApp
        </a>
        <p className={`mt-3 text-xs ${dark ? 'text-ink-400' : 'text-ink-500'}`}>
          Или позвоните: <a className="font-bold text-gold-dark" href={`tel:+${COMPANY.phoneIntl}`}>{COMPANY.phoneDisplay}</a>
        </p>
        {onDone && (
          <button type="button" onClick={onDone} className={`mt-4 text-sm font-semibold underline ${dark ? 'text-ink-300' : 'text-ink-500'}`}>
            Закрыть
          </button>
        )}
      </div>
    )
  }

  const field = (id, label, props = {}) => (
    <div>
      <label htmlFor={`of-${id}`} className={`label ${dark ? '!text-ink-300' : ''}`}>{label}</label>
      <input
        id={`of-${id}`}
        value={form[id]}
        onChange={set(id)}
        className={`input ${errors[id] ? '!border-red-500' : ''}`}
        {...props}
      />
      {errors[id] && <p className="mt-1 text-xs font-medium text-red-500">{errors[id]}</p>}
    </div>
  )

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', 'Ваше имя', { placeholder: 'Например, Азамат', autoComplete: 'name' })}
        {field('phone', 'Номер телефона', { placeholder: '0707 120 198', type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
      </div>
      {field('product_name', 'Название товара', { placeholder: 'Что хотите заказать?' })}
      {field('quantity', 'Количество', {
        placeholder: initial.min_order ? `Минимум: ${initial.min_order}` : 'Например, 50 мешков',
      })}
      <div>
        <label htmlFor="of-comment" className={`label ${dark ? '!text-ink-300' : ''}`}>Комментарий (необязательно)</label>
        <textarea
          id="of-comment"
          rows={3}
          value={form.comment}
          onChange={set('comment')}
          className="input resize-none"
          placeholder="Город, доставка, пожелания…"
        />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-gold w-full py-3.5">
        {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
        {status === 'sending' ? 'Отправляем…' : 'Отправить заявку в WhatsApp'}
      </button>
      <p className={`text-center text-xs ${dark ? 'text-ink-400' : 'text-ink-500'}`}>
        Мы свяжемся с вами и назовём оптовую цену. Телефон: {COMPANY.phoneDisplay}
      </p>
    </form>
  )
}
