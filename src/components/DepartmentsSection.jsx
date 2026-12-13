import { Baby, Check, FlaskConical, HeartPulse, Pill, Scissors, Siren, Stethoscope, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'

const UNITS = [
  { key: 'emergency', id: 'emergency', Icon: Siren, urgent: true },
  { key: 'outpatient', id: 'outpatient', Icon: Stethoscope },
  { key: 'chronic', id: 'chronic-care', Icon: HeartPulse },
  { key: 'surgery', id: 'surgery', Icon: Scissors },
  { key: 'laboratory', id: 'laboratory', Icon: FlaskConical },
  { key: 'pharmacy', id: 'pharmacy', Icon: Pill },
]

function PriorityCard({ id, Icon, title, items }) {
  return (
    <article
      id={id}
      className="rounded border border-line border-l-4 border-l-teal bg-white p-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-tint text-teal-text">
          <Icon size={24} aria-hidden="true" />
        </span>
        <h3 className="text-lg font-bold text-navy">{title}</h3>
      </div>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-body">
            <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-text" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function DepartmentsSection({ t }) {
  return (
    <section id="services" aria-labelledby="departments-title" className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="departments-title" label={t.label} title={t.heading} intro={t.intro} />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <PriorityCard id="maternal-child" Icon={Baby} title={t.mch.title} items={t.mch.items} />
          <PriorityCard
            id="community-health"
            Icon={Users}
            title={t.community.title}
            items={t.community.items}
          />
        </div>

        <h3 className="mt-12 text-lg font-bold text-navy">{t.unitsHeading}</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {UNITS.map(({ key, id, Icon, urgent }) => {
            const unit = t.units[key]
            return (
              <li
                key={key}
                id={id}
                className={`rounded border p-5 ${
                  urgent ? 'border-emergency/40 bg-emergency-tint' : 'border-line bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded ${
                      urgent ? 'bg-emergency text-white' : 'bg-tint text-brand'
                    }`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  {unit.tag && (
                    <span className="rounded border border-emergency px-2 py-0.5 text-xs font-bold text-emergency">
                      {unit.tag}
                    </span>
                  )}
                </div>
                <h4 className="mt-3 font-semibold text-navy">{unit.name}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">{unit.description}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
