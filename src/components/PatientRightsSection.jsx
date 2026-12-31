import { Check, MessageSquare, Shield } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function PatientRightsSection({ t }) {
  return (
    <section
      id="patient-rights"
      aria-labelledby="patient-rights-title"
      className="bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="patient-rights-title"
          label={t.label}
          title={t.heading}
          intro={t.intro}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded border border-line bg-white p-6">
            <div className="flex items-center gap-2.5">
              <Shield size={22} aria-hidden="true" className="text-brand" />
              <h3 className="text-lg font-bold text-navy">{t.rightsTitle}</h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {t.rights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-body">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-text" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded border border-line bg-white p-6">
            <h3 className="text-lg font-bold text-navy">{t.respTitle}</h3>
            <ul className="mt-4 space-y-2.5">
              {t.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-body">
                  <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* [VERIFY WITH HOSPITAL] confirm exact room/office name and hours for Liaison / Feedback Officer */}
        <div className="mt-6 flex items-start gap-3 rounded border border-line border-l-4 border-l-brand bg-white p-5">
          <MessageSquare size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
          <div>
            <h3 className="font-bold text-navy">{t.feedbackTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-body">{t.feedbackText}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
