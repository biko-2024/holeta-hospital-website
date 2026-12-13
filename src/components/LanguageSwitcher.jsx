import { LANGUAGES } from '../data/translations'

// Styled for navy backgrounds (top bar and footer).
export default function LanguageSwitcher({ label, language, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-1">
      {LANGUAGES.map(({ code, label: name, htmlLang }) => {
        const active = code === language
        return (
          <button
            key={code}
            type="button"
            lang={htmlLang}
            onClick={() => onChange(code)}
            aria-pressed={active}
            className={`rounded px-2.5 py-1 text-sm transition-colors ${
              active
                ? 'bg-brand font-semibold text-white ring-1 ring-white/50'
                : 'text-white/85 hover:bg-white/10 hover:text-white'
            }`}
          >
            {name}
          </button>
        )
      })}
    </div>
  )
}
