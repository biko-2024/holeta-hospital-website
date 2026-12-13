import { useState } from 'react'

// Photo with a flat, quiet placeholder if the file is missing or fails to load.
export default function PhotoFrame({ src, alt, placeholder, Icon, className = '' }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-line bg-surface ${className}`}
    >
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-muted"
        >
          {Icon && <Icon size={40} strokeWidth={1.25} aria-hidden="true" />}
          <span className="text-sm">{placeholder}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  )
}
