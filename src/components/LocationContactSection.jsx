import { useState } from 'react'
import { Accessibility, Check, Copy, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react'
import {
  EMERGENCY_DISPLAY,
  EMERGENCY_TEL,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  PLUS_CODE,
} from '../data/contact'
import SectionHeading from './SectionHeading'

function Row({ Icon, label, children }) {
  return (
    <div className="flex gap-3 border-b border-line py-4 last:border-b-0">
      <Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
      <div>
        <dt className="text-sm font-semibold text-muted">{label}</dt>
        <dd className="mt-0.5 text-navy">{children}</dd>
      </div>
    </div>
  )
}

export default function LocationContactSection({ t }) {
  const [copied, setCopied] = useState(false)

  const copyPlusCode = async () => {
    try {
      await navigator.clipboard.writeText(PLUS_CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API can be blocked on non-HTTPS or restricted browsers; fail quietly.
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="contact-title" label={t.label} title={t.heading} />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4 print:hidden">
            <div className="overflow-hidden rounded border border-line bg-surface">
              {/* Lazy-loaded so the map never blocks the first paint. */}
              <iframe
                title={t.mapTitle}
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-80 w-full border-0 sm:h-96"
              />
            </div>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 self-start rounded bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark"
            >
              <Navigation size={18} aria-hidden="true" />
              {t.directionsButton}
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="rounded border border-line bg-surface p-6">
            <h3 className="text-xl font-bold text-navy">{t.cardTitle}</h3>
            <dl className="mt-2">
              <Row Icon={MapPin} label={t.addressLabel}>
                <span className="font-medium">{t.addressValue}</span>
                <span className="block text-sm text-muted">{t.addressNote}</span>
                <button
                  type="button"
                  onClick={copyPlusCode}
                  className="mt-2 inline-flex items-center gap-1.5 rounded border border-line bg-white px-2.5 py-1 text-xs font-semibold text-brand hover:border-brand print:hidden"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      {t.copyCode}: {PLUS_CODE}
                    </>
                  )}
                </button>
              </Row>

              <Row Icon={Phone} label={t.phoneLabel}>
                {/* [VERIFY WITH HOSPITAL] — number lives in src/data/contact.js */}
                <a
                  href={`tel:${EMERGENCY_TEL}`}
                  className="text-lg font-bold text-brand hover:underline"
                >
                  {EMERGENCY_DISPLAY}
                </a>
              </Row>

              <Row Icon={Accessibility} label={t.accessLabel}>
                {t.accessValue}
              </Row>

              <Row Icon={Navigation} label={t.landmarkLabel}>
                {t.landmarkValue}
              </Row>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
