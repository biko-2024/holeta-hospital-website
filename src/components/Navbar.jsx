import { useEffect, useState } from 'react'
import { Menu, X, Siren } from 'lucide-react'
import { EMERGENCY_TEL } from '../data/contact'
import { NAV_ITEMS } from '../data/nav'

function CrossLogo() {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      role="img"
      aria-label="Holeta Hospital"
      className="shrink-0"
    >
      <rect width="44" height="44" rx="8" fill="#005EB8" />
      <path d="M18 8h8v10h10v8H26v10h-8V26H8v-8h10z" fill="#FFFFFF" />
    </svg>
  )
}

export default function Navbar({ t }) {
  const [open, setOpen] = useState(false)

  // Close drawer on Escape and lock background scroll while it is open.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex min-w-0 flex-1 items-center gap-3 xl:flex-none">
          <CrossLogo />
          <span className="min-w-0 leading-tight">
            <span className="block text-lg font-bold tracking-wide text-navy">
              {t.brandPrimary}
            </span>
            <span className="block text-sm font-semibold tracking-wide text-teal-text">
              {t.brandSecondary}
            </span>
            <span className="hidden text-xs text-muted sm:block">{t.subtitle}</span>
          </span>
        </a>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href={`tel:${EMERGENCY_TEL}`}
            className="inline-flex items-center gap-2 rounded bg-emergency px-4 py-2.5 text-sm font-semibold text-white hover:bg-emergency-dark"
          >
            <Siren size={16} aria-hidden="true" />
            {t.emergencyButton}
          </a>
          <a
            href="#find-a-doctor"
            className="rounded border-2 border-brand px-4 py-2 text-sm font-semibold text-brand hover:bg-brand hover:text-white"
          >
            {t.findDoctor}
          </a>
        </div>

        <button
          type="button"
          className="rounded border border-line p-2 text-navy xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Desktop links sit on their own row so long Afaan Oromoo / Amharic labels never crowd the brand. */}
      <nav aria-label={t.mainNav} className="hidden border-t border-line xl:block">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-7 gap-y-1 px-4 text-sm font-medium text-body sm:px-6 lg:px-8">
          {NAV_ITEMS.map(({ key, href }) => (
            <li key={key}>
              <a
                href={href}
                className="block border-b-2 border-transparent py-3 hover:border-brand hover:text-brand"
              >
                {t.links[key]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div id="mobile-drawer" className="border-t border-line bg-white xl:hidden">
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto px-4 pb-5 sm:px-6">
            <nav aria-label={t.mainNav}>
              <ul className="divide-y divide-line">
                {NAV_ITEMS.map(({ key, href }) => (
                  <li key={key}>
                    <a
                      href={href}
                      onClick={close}
                      className="block py-3 text-base font-medium text-body hover:text-brand"
                    >
                      {t.links[key]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={`tel:${EMERGENCY_TEL}`}
                className="inline-flex items-center justify-center gap-2 rounded bg-emergency px-4 py-3 font-semibold text-white hover:bg-emergency-dark"
              >
                <Siren size={18} aria-hidden="true" />
                {t.emergencyButton}
              </a>
              <a
                href="#find-a-doctor"
                onClick={close}
                className="rounded border-2 border-brand px-4 py-3 text-center font-semibold text-brand"
              >
                {t.findDoctor}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
