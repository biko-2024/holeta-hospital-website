import { MapPin, Phone } from 'lucide-react'
import { EMERGENCY_DISPLAY, EMERGENCY_TEL } from '../data/contact'
import { NAV_ITEMS } from '../data/nav'
import LanguageSwitcher from './LanguageSwitcher'

const SERVICE_LINKS = [
  { key: 'emergency', href: '#emergency' },
  { key: 'outpatient', href: '#outpatient' },
  { key: 'chronic', href: '#chronic-care' },
  { key: 'surgery', href: '#surgery' },
  { key: 'laboratory', href: '#laboratory' },
  { key: 'pharmacy', href: '#pharmacy' },
]

export default function Footer({ t, navLabels, brand, units, language, onLanguageChange }) {
  return (
    <footer className="pb-16 md:pb-0">
      {/* Accent strip */}
      <div className="on-navy bg-brand text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 text-sm sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="flex items-start gap-2">
            <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
            <span>{t.location}</span>
          </p>
          {/* [VERIFY WITH HOSPITAL] — number lives in src/data/contact.js */}
          <p className="flex items-center gap-2 font-semibold">
            <Phone size={18} aria-hidden="true" className="shrink-0" />
            <span>
              {t.urgent}{' '}
              <a href={`tel:${EMERGENCY_TEL}`} className="underline underline-offset-2">
                {EMERGENCY_DISPLAY}
              </a>
            </span>
          </p>
        </div>
      </div>

      <div className="on-navy bg-navy text-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-lg font-bold tracking-wide text-white">{brand.primary}</p>
          <p className="text-sm font-semibold tracking-wide text-sky-200">{brand.secondary}</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <nav aria-label={t.quickLinks}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
                {t.quickLinks}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {NAV_ITEMS.map(({ key, href }) => (
                  <li key={key}>
                    <a href={href} className="hover:text-white hover:underline">
                      {navLabels[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.coreServices}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
                {t.coreServices}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {SERVICE_LINKS.map(({ key, href }) => (
                  <li key={key}>
                    <a href={href} className="hover:text-white hover:underline">
                      {units[key].name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-white">
                {t.language}
              </h2>
              <div className="mt-3">
                <LanguageSwitcher label={t.language} language={language} onChange={onLanguageChange} />
              </div>
            </div>
          </div>

          <p className="mt-10 border-t border-white/15 pt-5 text-sm text-slate-300">
            &copy; {new Date().getFullYear()} {t.copyright}
          </p>
          <p className="mt-2 text-sm italic text-slate-300">{t.preview}</p>
        </div>
      </div>
    </footer>
  )
}
