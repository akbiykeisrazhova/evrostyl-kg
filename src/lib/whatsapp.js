import { COMPANY } from './config'

export function waLink(text = '') {
  const base = `https://wa.me/${COMPANY.phoneIntl}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export function buildOrderMessage({ name, phone, product_name, quantity, comment }) {
  const lines = [
    'Здравствуйте! Заявка с сайта EVROSTYL KG',
    '',
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Товар: ${product_name}`,
    `Количество: ${quantity}`,
  ]
  if (comment && comment.trim()) lines.push(`Комментарий: ${comment.trim()}`)
  return lines.join('\n')
}
