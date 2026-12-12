export default function SectionTitle({ eyebrow, title, text, light = false, center = false }) {
  return (
    <div className={`mb-8 max-w-2xl sm:mb-10 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">{eyebrow}</p>}
      <h2 className={`text-2xl font-extrabold leading-tight sm:text-4xl ${light ? 'text-white' : 'text-ink-900'}`}>{title}</h2>
      <div className={`mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-gold to-gold-light ${center ? 'mx-auto' : ''}`} />
      {text && <p className={`mt-4 text-base leading-relaxed ${light ? 'text-ink-300' : 'text-ink-500'}`}>{text}</p>}
    </div>
  )
}
