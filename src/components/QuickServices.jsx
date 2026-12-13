import { Siren, Baby, Stethoscope, FlaskConical } from 'lucide-react'

const CARDS = [
  { key: 'emergency', Icon: Siren, href: '#emergency', urgent: true },
  { key: 'mch', Icon: Baby, href: '#maternal-child' },
  { key: 'outpatient', Icon: Stethoscope, href: '#outpatient' },
  { key: 'laboratory', Icon: FlaskConical, href: '#laboratory' },
]

export default function QuickServices({ t }) {
  return (
    <section aria-labelledby="quick-services-title" className="relative z-10">
      <div className="mx-auto -mt-28 max-w-7xl px-4 sm:px-6 lg:-mt-32 lg:px-8">
        <div className="rounded border border-line bg-white p-5 shadow-sm sm:p-8">
          <h2 id="quick-services-title" className="text-xl font-bold text-navy sm:text-2xl">
            {t.title}
          </h2>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map(({ key, Icon, href, urgent }) => (
              <li key={key} className="flex">
                <a
                  href={href}
                  className={`flex w-full flex-col rounded border p-5 transition-colors hover:border-brand ${
                    urgent ? 'border-emergency/40 bg-emergency-tint' : 'border-line bg-white'
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded ${
                      urgent ? 'bg-emergency text-white' : 'bg-tint text-brand'
                    }`}
                  >
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-base font-semibold text-navy">
                    {t.cards[key].title}
                  </span>
                  <span className="mt-1.5 text-sm leading-relaxed text-muted">
                    {t.cards[key].description}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
