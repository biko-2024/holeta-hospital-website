import { AlertCircle, Baby, Siren } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function EmergencyGuideSection({ t }) {
  const cards = [
    { key: 'urgent', Icon: Siren, urgent: true },
    { key: 'maternalChild', Icon: Baby, urgent: false },
  ]

  return (
    <section
      id="emergency-guide"
      aria-labelledby="emergency-guide-title"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="emergency-guide-title"
          label={t.label}
          title={t.heading}
          intro={t.intro}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {cards.map(({ key, Icon, urgent }) => {
            const group = t.groups[key]
            return (
              <div
                key={key}
                className={`rounded border p-6 ${
                  urgent
                    ? 'border-emergency/40 border-l-4 border-l-emergency bg-emergency-tint'
                    : 'border-line border-l-4 border-l-teal bg-surface'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded ${
                      urgent ? 'bg-emergency text-white' : 'bg-tint text-teal-text'
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-navy">{group.title}</h3>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-body">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded border border-emergency/30 bg-emergency-tint p-4 text-sm font-medium text-navy">
          <AlertCircle size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-emergency" />
          <p>{t.arrivalNote}</p>
        </div>
      </div>
    </section>
  )
}
