import { MessageCircle } from 'lucide-react'
import { waLink } from '../lib/whatsapp'

export default function WhatsAppButton() {
  return (
    <a
      href={waLink('Здравствуйте! Хочу узнать оптовые цены на строительные материалы.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-600/40 transition hover:scale-110 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <span className="absolute inset-0 -z-10 rounded-full bg-[#25D366] animate-ping2" />
      <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  )
}
