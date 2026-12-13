import { useEffect, useState } from 'react'
import { DEFAULT_LANGUAGE, LANGUAGES, translations } from './data/translations'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuickServices from './components/QuickServices'
import AboutSection from './components/AboutSection'
import DepartmentsSection from './components/DepartmentsSection'
import PatientsVisitorsSection from './components/PatientsVisitorsSection'
import LocationContactSection from './components/LocationContactSection'
import Footer from './components/Footer'

const STORAGE_KEY = 'holeta-lang'

function initialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (LANGUAGES.some((l) => l.code === saved)) return saved
  } catch {
    // localStorage can be unavailable (private mode); fall back to default.
  }
  return DEFAULT_LANGUAGE
}

export default function App() {
  const [language, setLanguage] = useState(initialLanguage)
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find((l) => l.code === language).htmlLang
    try {
      localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // ignore
    }
  }, [language])

  return (
    <>
      <TopBar t={t.topBar} language={language} onLanguageChange={setLanguage} />
      <Navbar t={t.navbar} />
      <main>
        <Hero t={t.hero} />
        <QuickServices t={t.quickServices} />
        <AboutSection t={t.about} />
        <DepartmentsSection t={t.departments} />
        <PatientsVisitorsSection t={t.patients} />
        <LocationContactSection t={t.contact} />
      </main>
      <Footer
        t={t.footer}
        navLabels={t.navbar.links}
        brand={{ primary: t.navbar.brandPrimary, secondary: t.navbar.brandSecondary }}
        units={t.departments.units}
        language={language}
        onLanguageChange={setLanguage}
      />
    </>
  )
}
