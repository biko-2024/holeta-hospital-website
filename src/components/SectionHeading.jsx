export default function SectionHeading({ id, label, title, intro }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-text">{label}</p>
      <h2 id={id} className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  )
}
