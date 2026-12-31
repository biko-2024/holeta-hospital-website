import { useEffect, useState } from 'react'
import { DEFAULT_LANGUAGE, LANGUAGES, translations } from './data/translations'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuickServices from './components/QuickServices'
import AboutSection from './components/AboutSection'
import DepartmentsSection from './components/DepartmentsSection'
import EmergencyGuideSection from './components/EmergencyGuideSection'
import PatientsVisitorsSection from './components/PatientsVisitorsSection'
import FaqSection from './components/FaqSection'
import PatientRightsSection from './components/PatientRightsSection'
import LocationContactSection from './components/LocationContactSection'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'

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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.skipToMain}
      </a>
      <TopBar t={t.topBar} language={language} onLanguageChange={setLanguage} />
      <Navbar t={t.navbar} />
      <main id="main-content">
        <Hero t={t.hero} />
        <QuickServices t={t.quickServices} />
        <AboutSection t={t.about} />
        <DepartmentsSection t={t.departments} />
        <EmergencyGuideSection t={t.emergencyGuide} />
        <PatientsVisitorsSection t={t.patients} />
        <FaqSection t={t.faq} />
        <PatientRightsSection t={t.patientRights} />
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
      <MobileActionBar t={t.mobileBar} />
    </>
  )
}
