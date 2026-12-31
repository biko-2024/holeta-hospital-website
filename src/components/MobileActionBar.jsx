import { Navigation, Phone } from 'lucide-react'
import { EMERGENCY_TEL, MAPS_DIRECTIONS_URL } from '../data/contact'

export default function MobileActionBar({ t }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white p-2.5 md:hidden print:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        {/* [VERIFY WITH HOSPITAL] — number lives in src/data/contact.js */}
        <a
          href={`tel:${EMERGENCY_TEL}`}
          className="inline-flex items-center justify-center gap-2 rounded bg-emergency px-3 py-2.5 text-sm font-semibold text-white hover:bg-emergency-dark"
        >
          <Phone size={16} aria-hidden="true" />
          <span>{t.call}</span>
        </a>
        <a
          href={MAPS_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded bg-brand px-3 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          <Navigation size={16} aria-hidden="true" />
          <span>{t.directions}</span>
        </a>
      </div>
    </div>
  )
}
