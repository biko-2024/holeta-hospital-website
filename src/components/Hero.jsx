import { useState } from 'react'
import { Building2 } from 'lucide-react'

export default function Hero({ t }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section id="home" className="border-b border-line bg-gradient-to-b from-surface to-white">
      {/* Extra bottom padding leaves room for the Quick Services panel that overlaps this section. */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-40 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-44 lg:pt-16">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-text sm:text-sm">
            <span aria-hidden="true" className="inline-block h-0.5 w-8 shrink-0 bg-teal" />
            {t.eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl">
            {t.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {t.subtext}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              {t.ctaServices}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded border-2 border-navy px-6 py-3 font-semibold text-navy hover:bg-navy hover:text-white"
            >
              {t.ctaEmergency}
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-tint">
          {imageFailed ? (
            <div
              role="img"
              aria-label={t.imageAlt}
              className="flex h-full w-full flex-col items-center justify-center gap-3 text-muted"
            >
              <Building2 size={56} aria-hidden="true" strokeWidth={1.25} />
              <span className="text-sm">{t.imagePlaceholder}</span>
            </div>
          ) : (
            <img
              src="/images/hospital-gate.jpg"
              alt={t.imageAlt}
              width="1400"
              height="1090"
              loading="eager"
              fetchpriority="high"
              decoding="async"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  )
}
