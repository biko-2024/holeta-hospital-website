import { useMemo, useState } from 'react'
import { CheckSquare, Info, Search, ShieldCheck } from 'lucide-react'
import { translations } from '../data/translations'
import SectionHeading from './SectionHeading'

// [VERIFY WITH HOSPITAL] — every time below is a placeholder until the hospital confirms its
// real outpatient and visiting hours. Times are 24-hour clock so they read the same in all languages.
const HOURS = [
  { row: 'opd', days: 'monFri', time: '08:00 \u2013 17:00' },
  { row: 'opd', days: 'sat', time: '08:00 \u2013 12:00' },
  { row: 'visiting', days: 'daily', time: '14:00 \u2013 16:00' },
  { row: 'emergency', days: 'daily', time: null }, // shown as "24 hours"
]

// [VERIFY WITH HOSPITAL] — clinic days are placeholders. Day indexes: 0 = Monday ... 6 = Sunday.
const CLINICS = [
  { key: 'emergency', days: [0, 1, 2, 3, 4, 5, 6] },
  { key: 'opd', days: [0, 1, 2, 3, 4, 5] },
  { key: 'anc', days: [0, 2, 4] },
  { key: 'pediatrics', days: [0, 1, 2, 3, 4] },
  { key: 'chronic', days: [1, 3] },
  { key: 'lab', days: [0, 1, 2, 3, 4, 5] },
]

const BRING_KEYS = ['kebele', 'referral', 'cbhi']
const englishClinics = translations.en.patients.directory.clinics

export default function PatientsVisitorsSection({ t }) {
  const { info, directory, cbhi } = t
  const [query, setQuery] = useState('')

  const visibleClinics = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return CLINICS
    return CLINICS.filter(({ key }) => {
      const local = directory.clinics[key]
      const en = englishClinics[key]
      // Match in the selected language and in English, so either spelling finds the clinic.
      return `${local.name} ${local.description} ${en.name} ${en.description}`
        .toLowerCase()
        .includes(q)
    })
  }, [query, directory])

  return (
    <section aria-labelledby="patients-title" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="patients-title" label={t.label} title={t.heading} intro={t.intro} />

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
          {/* Left card: hours + what to bring */}
          <div id="patients-visitors" className="rounded border border-line bg-white p-6">
            <h3 className="text-xl font-bold text-navy">{info.title}</h3>

            <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-teal-text">
              {info.hoursTitle}
            </h4>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{info.hoursTitle}</caption>
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th scope="col" className="py-2 pr-3 font-semibold">{info.columns.service}</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">{info.columns.days}</th>
                    <th scope="col" className="py-2 font-semibold">{info.columns.time}</th>
                  </tr>
                </thead>
                <tbody>
                  {HOURS.map(({ row, days, time }) => (
                    <tr key={`${row}-${days}`} className="border-b border-line last:border-b-0">
                      <th scope="row" className="py-2.5 pr-3 font-medium text-navy">
                        {info.rows[row]}
                      </th>
                      <td className="py-2.5 pr-3 text-body">{info.days[days]}</td>
                      <td className="py-2.5 whitespace-nowrap text-body">
                        {time ?? info.allDay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded bg-surface p-3 text-sm text-body">
              <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              <p>
                <strong className="font-semibold text-navy">{info.emergencyNote}</strong>{' '}
                {info.holidayNote}
              </p>
            </div>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-teal-text">
              {info.bringTitle}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {BRING_KEYS.map((key) => (
                <li key={key} className="flex items-start gap-2.5 text-body">
                  <CheckSquare size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                  <span>{info.bring[key]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right card: clinic duty directory */}
          <div id="find-a-doctor" className="rounded border border-line bg-white p-6">
            <h3 className="text-xl font-bold text-navy">{directory.title}</h3>
            <p className="mt-2 text-sm text-muted">{directory.intro}</p>

            <div className="relative mt-4">
              <label htmlFor="clinic-search" className="sr-only">
                {directory.searchLabel}
              </label>
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                id="clinic-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={directory.placeholder}
                autoComplete="off"
                className="w-full rounded border border-slate-400 py-2.5 pl-10 pr-3 text-base text-body placeholder:text-muted"
              />
            </div>

            <ul className="mt-4 space-y-3" aria-live="polite">
              {visibleClinics.map(({ key, days }) => {
                const clinic = directory.clinics[key]
                const runDays = days.map((d) => directory.days[d]).join(', ')
                return (
                  <li
                    key={key}
                    className="rounded border border-line p-3"
                  >
                    <p className="font-semibold text-navy">{clinic.name}</p>
                    <p className="text-sm text-muted">{clinic.description}</p>
                    <p className="sr-only">
                      {directory.runsOn} {runDays}
                    </p>
                    <ul aria-hidden="true" className="mt-2 grid grid-cols-7 gap-1">
                      {directory.days.map((label, index) => (
                        <li
                          key={label}
                          className={`rounded py-1 text-center text-[11px] font-semibold ${
                            days.includes(index)
                              ? 'bg-brand text-white'
                              : 'bg-surface text-muted'
                          }`}
                        >
                          {label}
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              })}
              {visibleClinics.length === 0 && (
                <li className="rounded bg-surface p-3 text-sm text-body">
                  {directory.noResults}
                </li>
              )}
            </ul>

            <p className="mt-4 text-xs text-muted">{directory.callNote}</p>
          </div>
        </div>

        {/* CBHI — [VERIFY WITH HOSPITAL] confirm referral and renewal rules with the CBHI desk. */}
        <div className="mt-6 rounded border border-line border-l-4 border-l-teal bg-surface p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck size={26} aria-hidden="true" className="mt-0.5 shrink-0 text-teal-text" />
            <div>
              <h3 className="text-xl font-bold text-navy">{cbhi.title}</h3>
              <p className="mt-2 text-body">{cbhi.intro}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body">
                {cbhi.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">{cbhi.notMember}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
