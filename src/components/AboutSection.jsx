import { Accessibility, Building2, Clock, Landmark, Stethoscope } from 'lucide-react'
import PhotoFrame from './PhotoFrame'

export default function AboutSection({ t }) {
  const badges = [
    { Icon: Clock, text: t.badges.open },
    { Icon: Accessibility, text: t.badges.wheelchair },
    { Icon: Landmark, text: t.badges.bureau },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8">
        <div className="grid grid-cols-2 gap-4">
          <PhotoFrame
            src="/images/patient-care.jpg"
            alt={t.photoCare.alt}
            placeholder={t.photoCare.placeholder}
            Icon={Stethoscope}
            className="aspect-[3/4]"
          />
          <PhotoFrame
            src="/images/hospital-campus.jpg"
            alt={t.photoCampus.alt}
            placeholder={t.photoCampus.placeholder}
            Icon={Building2}
            className="mt-8 aspect-[3/4]"
          />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-text">{t.label}</p>
          <h2 id="about-title" className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-body">{t.p1}</p>
          <p className="mt-3 leading-relaxed text-body">{t.p2}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {badges.map(({ Icon, text }) => (
              <li
                key={text}
                className="flex items-start gap-2.5 rounded border border-line bg-white p-3 text-sm font-medium text-navy"
              >
                <Icon size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {t.missionVision.map(({ title, text }) => (
            <div key={title} className="rounded border border-line bg-surface p-5">
              <h3 className="text-base font-bold text-navy">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
