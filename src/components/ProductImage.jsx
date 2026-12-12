import { useState } from 'react'

const FALLBACK = '/products/placeholder.svg'

export default function ProductImage({ src, alt, className = '', priority = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      src={failed || !src ? FALLBACK : src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
