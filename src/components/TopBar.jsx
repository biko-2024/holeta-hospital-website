import { MapPin, Phone } from 'lucide-react'
import { EMERGENCY_DISPLAY, EMERGENCY_TEL } from '../data/contact'
import LanguageSwitcher from './LanguageSwitcher'

export default function TopBar({ t, language, onLanguageChange }) {
  return (
    <div className="on-navy bg-navy text-white text-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="flex items-center gap-1.5">
            <MapPin size={15} aria-hidden="true" className="shrink-0 text-white/80" />
            {t.location}
          </span>

          {/* [VERIFY NUMBER] [VERIFY WITH HOSPITAL] — number lives in src/data/contact.js */}
          <a
            href={`tel:${EMERGENCY_TEL}`}
            className="flex items-center gap-1.5 font-semibold hover:underline"
          >
            <Phone size={15} aria-hidden="true" className="shrink-0" />
            <span>
              {t.emergencyLabel} {EMERGENCY_DISPLAY}
            </span>
          </a>

          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-green-500" />
            {t.openHours}
          </span>
        </div>

        <LanguageSwitcher
          label={t.languageGroup}
          language={language}
          onChange={onLanguageChange}
        />
      </div>
    </div>
  )
}
