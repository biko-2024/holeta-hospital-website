// UI text for the three supported languages.
// Keys: `om` = Afaan Oromoo, `en` = English, `am` = አማርኛ.
// Amharic and Afaan Oromoo wording should be reviewed by hospital staff before launch.

export const LANGUAGES = [
  { code: 'om', label: 'Afaan Oromoo', htmlLang: 'om' },
  { code: 'en', label: 'English', htmlLang: 'en' },
  { code: 'am', label: 'አማርኛ', htmlLang: 'am' },
]

export const DEFAULT_LANGUAGE = 'en'

export const translations = {
  en: {
    skipToMain: 'Skip to main content',
    topBar: {
      location: 'Holeta, Oromia, Ethiopia (A4 Road)',
      emergencyLabel: 'Emergency:',
      openHours: 'Open 24 Hours',
      languageGroup: 'Language',
    },
    navbar: {
      brandPrimary: 'HOLETA HOSPITAL',
      brandSecondary: 'HOSPITAALA HOLATAA',
      subtitle: 'Government Primary Hospital • Oromia Health Bureau',
      links: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        maternal: 'Maternal & Child Care',
        community: 'Community Health',
        patients: 'Patients & Visitors',
        contact: 'Contact Us',
      },
      emergencyButton: 'Emergency Services 24/7',
      findDoctor: 'Find a Doctor',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNav: 'Main navigation',
    },
    hero: {
      eyebrow: 'HOSPITAALA HOLATAA • HOLETA HOSPITAL',
      headline: 'Compassionate & Accessible Healthcare for Holeta and West Shewa',
      subtext:
        'Tajaajila Fayyaa Qulqullina Qabu fi Amansiisaa — Serving our community with dedicated medical care, 24/7 emergency services, and comprehensive family health.',
      ctaServices: 'Explore Our Services',
      ctaEmergency: 'Emergency Contact & Location',
      imageAlt: 'Main entrance gate of Holeta Hospital',
      imagePlaceholder: 'Hospital entrance photo',
    },
    quickServices: {
      title: 'Quick Services & Urgent Care',
      cards: {
        emergency: {
          title: '24/7 Emergency Care',
          description: 'Rapid response, trauma & urgent treatment',
        },
        mch: {
          title: 'Maternal & Child Health (MCH)',
          description: 'Prenatal, delivery & pediatric services',
        },
        outpatient: {
          title: 'Outpatient & Specialty Clinics',
          description: 'General medicine, surgery, diabetes, pharmacy',
        },
        laboratory: {
          title: 'Laboratory & Diagnostics',
          description: 'Modern testing, imaging, and inpatient care',
        },
      },
    },

    about: {
      label: 'About Our Hospital',
      heading: 'Rooted in Holeta, Oromia',
      p1: 'Holeta Hospital (Hospitaala Holataa) is a government primary hospital run under the Oromia Regional Health Bureau. It serves Holeta Town, Sadamo and the surrounding communities of West Shewa along the A4 highway.',
      p2: 'Patients come to us directly or on referral from nearby health centers and health posts. We provide emergency, maternal and child health, outpatient, laboratory and pharmacy services, and we refer patients to a higher-level hospital when they need care we cannot provide here.',
      photoCare: { alt: 'Patient care at Holeta Hospital', placeholder: 'Patient care photo' },
      photoCampus: { alt: 'Holeta Hospital campus', placeholder: 'Hospital campus photo' },
      badges: {
        open: 'Open 24 Hours',
        wheelchair: 'Wheelchair Accessible Entrance',
        bureau: 'Oromia Regional Health Bureau Facility',
      },
      missionVision: [
        {
          title: 'Our Mission',
          text: 'Provide safe, respectful, and affordable primary hospital care to every resident of Holeta and West Shewa.',
        },
        {
          title: 'Our Vision',
          text: 'A healthy community where mothers, children, and families have timely access to reliable medical care close to home.',
        },
        {
          title: 'Catchment & Referrals',
          text: 'Receiving walk-in patients and referrals from Holeta Town, Sadamo, and neighboring West Shewa health centers.',
        },
      ],
    },

    departments: {
      label: 'Departments & Services',
      heading: 'Find the Right Unit',
      intro:
        'If it is an emergency, go straight to the Emergency unit. It is open day and night.',
      mch: {
        title: 'Maternal & Child Health (MCH)',
        items: [
          'Antenatal care (ANC)',
          'Safe delivery',
          'Postnatal care',
          'Neonatal support',
          'Childhood immunization',
        ],
      },
      community: {
        title: 'Community Health & Outreach',
        items: [
          'Vaccination campaigns',
          'Maternal health education',
          'TB/HIV counseling',
          'Local health post referrals',
        ],
      },
      unitsHeading: 'Core Hospital Units',
      units: {
        emergency: {
          name: 'Emergency & Trauma',
          tag: '24/7',
          description: 'Accidents, injuries and sudden serious illness, day and night.',
        },
        outpatient: {
          name: 'General Outpatient (OPD)',
          description: 'First consultations and follow-up for common illnesses.',
        },
        chronic: {
          name: 'Internal Medicine & Chronic Care',
          description: 'Diabetes, hypertension and other long-term conditions.',
        },
        surgery: {
          name: 'Minor & General Surgery',
          description: 'Minor procedures and general surgical care.',
        },
        laboratory: {
          name: 'Laboratory & Diagnostics',
          description: 'Blood, urine and other tests requested by your clinician.',
        },
        pharmacy: {
          name: 'Hospital Pharmacy',
          description: 'Dispensing of prescribed medicines.',
        },
      },
    },

    patients: {
      label: 'Patients & Visitors',
      heading: 'Before You Visit',
      intro: 'Hours, what to bring, and which clinics run on which days.',
      info: {
        title: 'Patient & Visitor Information',
        hoursTitle: 'Outpatient & Visiting Hours',
        columns: { service: 'Service', days: 'Days', time: 'Hours' },
        rows: {
          opd: 'Outpatient (OPD)',
          visiting: 'Visiting hours (admitted patients)',
          emergency: 'Emergency unit',
        },
        days: { monFri: 'Monday – Friday', sat: 'Saturday', daily: 'Every day' },
        allDay: '24 hours',
        emergencyNote: 'Emergency unit remains open 24/7.',
        holidayNote: 'Hours may change on public holidays. Call before you travel if you can.',
        bringTitle: 'What to Bring',
        bring: {
          kebele: 'Kebele ID',
          referral: 'Referral slip (if coming from a health center)',
          cbhi: 'CBHI (Community-Based Health Insurance) membership card',
        },
      },
      directory: {
        title: 'Clinic & Specialist Schedule',
        intro: 'Days each clinic runs. Type a service name to filter the list.',
        searchLabel: 'Search clinics',
        placeholder: 'e.g. antenatal, diabetes, laboratory',
        noResults: 'No clinic matches your search. Try another word, or call the hospital.',
        runsOn: 'Runs on:',
        callNote: 'Schedules can change. Call before you travel.',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        clinics: {
          emergency: { name: 'Emergency', description: 'Open every day, day and night' },
          opd: { name: 'General OPD', description: 'Consultation for common illnesses' },
          anc: { name: 'Maternal / ANC Clinic', description: 'Antenatal checkups and maternal care' },
          pediatrics: { name: 'Pediatrics', description: "Children's clinic" },
          chronic: { name: 'Chronic Follow-up', description: 'Diabetes and hypertension review' },
          lab: { name: 'Laboratory', description: 'Tests requested by your clinician' },
        },
      },
      cbhi: {
        title: 'Community-Based Health Insurance (CBHI)',
        intro:
          'If you are a CBHI member, bring your membership card every time you visit. Covered services are provided under the rules of the scheme.',
        points: [
          'Check that your membership is renewed for the current year before you come.',
          'For non-emergency care, a referral from your health center is usually required.',
          'Emergency patients are treated first. Do not wait for paperwork.',
        ],
        notMember:
          'Not a member yet? Ask at the registration desk, or at your kebele or woreda health office, about how to join.',
      },
    },

    contact: {
      label: 'Find Us',
      heading: 'Location & Contact',
      mapTitle: 'Map showing the location of Holeta Hospital',
      directionsButton: 'Open in Google Maps for Directions',
      cardTitle: 'Contact & Access',
      addressLabel: 'Address',
      addressValue: '3G9C+2QQ, Holeta, Oromia, Ethiopia',
      addressNote: 'Along the A4 Highway, near Sadamo',
      phoneLabel: '24/7 Emergency Phone',
      accessLabel: 'Accessibility',
      accessValue: 'Wheelchair-accessible entrance',
      landmarkLabel: 'Finding us',
      landmarkValue: 'Directly accessible off the main A4 road heading through Holeta.',
      copyCode: 'Copy Plus Code',
      copied: 'Copied',
    },

    emergencyGuide: {
      label: 'Emergency Triage Guide',
      heading: 'When to Come to Emergency (24/7)',
      intro:
        'Come straight to the Emergency Unit at any hour—day or night—if you or a family member has any of these warning signs.',
      arrivalNote:
        'Emergency patients are assessed and stabilized first, before registration paperwork or payment.',
      groups: {
        urgent: {
          title: 'Adults & Trauma',
          items: [
            'Road traffic injuries, falls, fractures, or heavy bleeding',
            'Sudden chest pain, severe shortness of breath, or fainting',
            'Severe abdominal pain, high fever with stiff neck, or sudden weakness',
            'Poisoning, animal bites, or severe burns',
          ],
        },
        maternalChild: {
          title: 'Mothers & Newborns',
          items: [
            'Active labor, water breaking, or vaginal bleeding during pregnancy',
            'Severe headache, blurred vision, or swelling in late pregnancy',
            'Newborn or infant not feeding, difficulty breathing, or convulsions',
            'High fever in an infant under 3 months old',
          ],
        },
      },
    },

    faq: {
      label: 'Common Questions',
      heading: 'Frequently Asked Questions',
      intro: 'Practical answers for patients and families visiting Holeta Hospital.',
      items: [
        {
          q: 'Do I need a referral slip from a health center before coming?',
          a: 'For emergency care, no referral is needed—come straight to the Emergency Unit. For non-emergency outpatient or CBHI-covered visits, a referral slip from your local health center is normally required.',
        },
        {
          q: 'Are maternal delivery and immunization services covered?',
          a: 'Under Ethiopian Ministry of Health policy, antenatal care, safe delivery, postnatal care, and childhood immunizations are exempted services. Confirm specific local requirements at the registration or CBHI desk.',
        },
        {
          q: 'What should an expectant mother bring for delivery?',
          a: 'Bring your ANC follow-up card, Kebele ID, CBHI card (if a member), clean clothes and blankets for mother and baby, and basic personal hygiene items.',
        },
        {
          q: 'How do I request a birth notification or medical certificate?',
          a: 'Ask at the registration or medical records desk after your delivery or consultation. Bring your Kebele ID and discharge or clinic card.',
        },
      ],
    },

    patientRights: {
      label: 'Patient Charter',
      heading: 'Patient Rights, Responsibilities & Feedback',
      intro:
        'As a public government hospital, we follow the Ethiopian Hospital Services Transformation standards for respectful care.',
      rightsTitle: 'Your Rights as a Patient',
      rights: [
        'Receive respectful, dignified care without discrimination.',
        'Have your condition, tests, and treatment explained clearly in a language you understand.',
        'Privacy during examinations and confidentiality of your medical records.',
        'Emergency stabilization before administrative or payment procedures.',
      ],
      respTitle: 'Your Responsibilities',
      responsibilities: [
        'Provide accurate health history and current medications to your clinician.',
        'Treat hospital staff, fellow patients, and facilities with respect.',
        'Follow prescribed treatment plans and bring your Kebele ID / CBHI card on follow-up visits.',
      ],
      feedbackTitle: 'Compliments & Complaints Desk',
      feedbackText:
        'If you have feedback, a concern about your care, or a suggestion, please speak with the Hospital Liaison / Feedback Officer at the main administration block or call our main line.',
    },

    mobileBar: {
      call: 'Call 24/7',
      directions: 'Directions',
    },

    footer: {
      location: 'Location: 3G9C+2QQ, Holeta, Oromia, Ethiopia (Along A4 Highway) • Open 24/7',
      urgent: 'Need Urgent Medical Care? Call',
      quickLinks: 'Quick Links',
      coreServices: 'Core Services',
      language: 'Language',
      copyright:
        'Holeta Hospital (Hospitaala Holataa). Government primary hospital under the Oromia Health Bureau.',
      preview:
        'Preview prototype — emergency numbers, clinic hours, and sample photos to be confirmed with Holeta Primary Hospital.',
    },
  },

  om: {
    skipToMain: 'Gara qabiyyee ijootti darbi',
    topBar: {
      location: 'Holeta, Oromiyaa, Itoophiyaa (Daandii A4)',
      emergencyLabel: 'Tajaajila Ariifachiisaa:',
      openHours: "Sa'aatii 24 Banaa",
      languageGroup: 'Afaan',
    },
    navbar: {
      brandPrimary: 'HOLETA HOSPITAL',
      brandSecondary: 'HOSPITAALA HOLATAA',
      subtitle: 'Hospitaala Jalqabaa Mootummaa • Biiroo Fayyaa Oromiyaa',
      links: {
        home: 'Jalqaba',
        about: "Waa'ee Keenya",
        services: 'Tajaajiloota',
        maternal: "Fayyaa Haadhaa fi Daa'immanii",
        community: 'Fayyaa Hawaasaa',
        patients: 'Dhukkubsattootaa fi Daawwattootaaf',
        contact: 'Nu Qunnamaa',
      },
      emergencyButton: 'Tajaajila Ariifachiisaa 24/7',
      findDoctor: 'Doktora Barbaadi',
      openMenu: 'Menyuu bani',
      closeMenu: 'Menyuu cufi',
      mainNav: 'Daandii ijoo',
    },
    hero: {
      eyebrow: 'HOSPITAALA HOLATAA • HOLETA HOSPITAL',
      headline: "Tajaajila Fayyaa Gara Laafina Qabuu fi Argachuuf Salphaa, Holeta fi Lixa Shawaatiif",
      subtext:
        "Tajaajila Fayyaa Qulqullina Qabu fi Amansiisaa — Hawaasa keenya yaala fayyaa, tajaajila ariifachiisaa sa'aatii 24 fi fayyaa maatii guutuutiin tajaajilla.",
      ctaServices: 'Tajaajiloota Keenya Ilaali',
      ctaEmergency: 'Lakkoofsa Ariifachiisaa fi Iddoo',
      imageAlt: 'Balbala fuulduraa Hospitaala Holataa',
      imagePlaceholder: 'Suuraa balbala hospitaalaa',
    },
    quickServices: {
      title: 'Tajaajila Ariifataa fi Yaala Ariifachiisaa',
      cards: {
        emergency: {
          title: 'Yaala Ariifachiisaa 24/7',
          description: 'Deebii saffisaa, miidhaa qaamaa fi yaala ariifachiisaa',
        },
        mch: {
          title: "Fayyaa Haadhaa fi Daa'immanii",
          description: "Tajaajila ulfaa, da'umsaa fi fayyaa daa'immanii",
        },
        outpatient: {
          title: 'Kiliniikoota Alaa fi Addaa',
          description: 'Yaala waliigalaa, baqaqsanii yaaluu, dhukkuba sukkaaraa fi faarmaasii',
        },
        laboratory: {
          title: 'Laabraatoorii fi Qorannoo',
          description: 'Qorannoo, suuraa fudhachuu fi yaala ciisanii',
        },
      },
    },

    about: {
      label: "Waa'ee Hospitaala Keenyaa",
      heading: "Holeta, Oromiyaa Keessatti Hundaa'e",
      p1: "Hospitaalli Holataa (Holeta Hospital) hospitaala jalqabaa mootummaa Biiroo Fayyaa Naannoo Oromiyaatiin bulfamudha. Magaalaa Holeta, Sadamoo fi hawaasa naannoo Lixa Shawaa daandii guddaa A4 irra jiru tajaajila.",
      p2: "Dhukkubsattoonni kallattiidhaan ykn buufata fayyaa fi posta fayyaa naannoo irraa ergamanii nu bira dhufu. Tajaajila ariifachiisaa, fayyaa haadhaa fi daa'immanii, yaala alaa, laabraatoorii fi faarmaasii kenna. Yaalii as keessatti kennuu hin dandeenye yoo barbaachise, hospitaala sadarkaa olaanootti ergina.",
      photoCare: { alt: 'Kunuunsa dhukkubsataa Hospitaala Holataa', placeholder: 'Suuraa kunuunsa dhukkubsataa' },
      photoCampus: { alt: 'Daandii hospitaala Holataa', placeholder: 'Suuraa daandii hospitaalaa' },
      badges: {
        open: "Sa'aatii 24 Banaa",
        wheelchair: 'Balbala Teessoo Wiilchaariin Itti Seenan',
        bureau: 'Dhaabbata Biiroo Fayyaa Naannoo Oromiyaa',
      },
      missionVision: [
        {
          title: 'Ergama Keenya',
          text: 'Jiraattota Holeta fi Lixa Shawaa hundaaf tajaajila yaala hospitaalaa jalqabaa nageenya qabu, kabaja qabuu fi gatii madaalawaa ta’e kennuu.',
        },
        {
          title: 'Mul’ata Keenya',
          text: 'Hawaasa fayyaa qabu kan haadholiin, daa’immanii fi maatiin mana isaaniitti dhihootti tajaajila fayyaa amansiisaa yeroo isaatti argatan.',
        },
        {
          title: 'Naannoo Tajaajilaa fi Ergaa',
          text: 'Dhukkubsattoota kallattiin dhufanii fi buufataalee fayyaa Magaalaa Holeta, Sadamoo fi Lixa Shawaa irraa ergaman simachuu.',
        },
      ],
    },

    departments: {
      label: 'Kutaalee fi Tajaajiloota',
      heading: 'Kutaa Sirrii Argadhu',
      intro: 'Yoo ariifachiisaa ta\'e, kallattiin Kutaa Ariifachiisaa deemaa. Halkanii fi guyyaa banaadha.',
      mch: {
        title: "Fayyaa Haadhaa fi Daa'immanii (FHD)",
        items: [
          'Hordoffii ulfaa (ANC)',
          "Da'umsa nageenya qabu",
          "Kunuunsa booda da'umsaa",
          "Deeggarsa daa'ima haaraa",
          "Talaalii daa'immanii",
        ],
      },
      community: {
        title: 'Fayyaa Hawaasaa fi Tajaajila Hawaasa Gidduu',
        items: [
          'Duula talaalii',
          'Barnoota fayyaa haadhaa',
          'Gorsa TB/HIV',
          'Ergaa gara Posta Fayyaa naannoo',
        ],
      },
      unitsHeading: 'Kutaalee Hospitaalaa Ijoo',
      units: {
        emergency: {
          name: 'Ariifachiisaa fi Miidhaa Qaamaa',
          tag: '24/7',
          description: 'Balaa, madaa fi dhukkuba jabaa tasaa irratti halkanii fi guyyaa.',
        },
        outpatient: {
          name: 'Yaala Alaa Waliigalaa (OPD)',
          description: 'Daawwannaa jalqabaa fi hordoffii dhukkuboota baratamoo.',
        },
        chronic: {
          name: 'Yaala Keessaa fi Dhukkuba Yeroo Dheeraa',
          description: 'Dhukkuba sukkaaraa, dhiibbaa dhiigaa fi dhukkuboota yeroo dheeraa.',
        },
        surgery: {
          name: 'Baqaqsanii Yaaluu Xiqqaa fi Waliigalaa',
          description: 'Gochaalee yaalaa xiqqaa fi kunuunsa baqaqsanii yaaluu waliigalaa.',
        },
        laboratory: {
          name: 'Laabraatoorii fi Qorannoo',
          description: 'Qorannoo dhiigaa, fincaanii fi kan biroo ogeessi fayyaa gaafatu.',
        },
        pharmacy: {
          name: 'Faarmaasii Hospitaalaa',
          description: 'Qoricha ogeessi fayyaa barreesse kennuu.',
        },
      },
    },

    patients: {
      label: 'Dhukkubsattootaa fi Daawwattootaa',
      heading: 'Osoo Hin Dhufin Dura',
      intro: "Sa'aatii tajaajilaa, waan fiduu qabdan fi kiliniikiin guyyoota kam akka hojjetu.",
      info: {
        title: 'Odeeffannoo Dhukkubsataa fi Daawwattootaa',
        hoursTitle: "Sa'aatii Yaala Alaa fi Daawwannaa",
        columns: { service: 'Tajaajila', days: 'Guyyoota', time: "Sa'aatii" },
        rows: {
          opd: 'Yaala Alaa (OPD)',
          visiting: "Sa'aatii daawwannaa (kan ciisan)",
          emergency: 'Kutaa Ariifachiisaa',
        },
        days: { monFri: 'Wiixata – Jimaata', sat: 'Sanbata', daily: 'Guyyaa hunda' },
        allDay: "Sa'aatii 24",
        emergencyNote: 'Kutaan Ariifachiisaa yeroo hunda (24/7) banaadha.',
        holidayNote: "Sa'aatiin ayyaana mootummaa irratti jijjiiramuu danda'a. Yoo danda'ame osoo hin deemin bilbilaa.",
        bringTitle: 'Waan Fiduu Qabdan',
        bring: {
          kebele: 'Waraqaa eenyummaa Ganda (Kebele ID)',
          referral: 'Waraqaa ergaa (referral) buufata fayyaa irraa, yoo as dhuftan',
          cbhi: 'Kaardii miseensummaa IFH (Inshuraansii Fayyaa Hawaasaa)',
        },
      },
      directory: {
        title: 'Sagantaa Kiliniikootaa fi Ogeessotaa',
        intro: 'Guyyoota kiliniikiin tokkoon tokkoon hojjetu. Tajaajila barbaaddan barreessaa.',
        searchLabel: 'Kiliniikii barbaadi',
        placeholder: 'fkn. ulfaa, sukkaaraa, laabraatoorii',
        noResults: 'Kiliniikiin barbaadame hin argamne. Jecha biraa yaalaa, ykn hospitaalatti bilbilaa.',
        runsOn: 'Guyyoota hojjetu:',
        callNote: 'Sagantaan jijjiiramuu danda\'a. Osoo hin deemin bilbilaa.',
        days: ['Wix', 'Kib', 'Rob', 'Kam', 'Jim', 'Sam', 'Dil'],
        clinics: {
          emergency: { name: 'Ariifachiisaa', description: 'Guyyaa hunda, halkanii fi guyyaa banaadha' },
          opd: { name: 'Yaala Alaa Waliigalaa', description: 'Mariin yaalaa dhukkuboota baratamoo' },
          anc: { name: 'Kiliniika Haadhaa / ANC', description: 'Hordoffii ulfaa fi kunuunsa haadhaa' },
          pediatrics: { name: "Daa'immanii", description: "Kiliniika daa'immanii" },
          chronic: { name: 'Hordoffii Dhukkuba Yeroo Dheeraa', description: 'Dhukkuba sukkaaraa fi dhiibbaa dhiigaa' },
          lab: { name: 'Laabraatoorii', description: 'Qorannoo ogeessi fayyaa gaafatu' },
        },
      },
      cbhi: {
        title: 'Inshuraansii Fayyaa Hawaasaa (IFH / CBHI)',
        intro:
          'Yoo miseensa IFH taatan, yeroo dhufan hundatti kaardii miseensummaa keessan fidaa. Tajaajilli uwwifame seera sagantichaatiin kennama.',
        points: [
          "Miseensummaan keessan waggaa kanaaf haaromfamuu isaa osoo hin dhufin dura mirkaneeffadhaa.",
          "Yaala ariifachiisaa hin taane argachuuf, yeroo baay'ee waraqaa ergaa buufata fayyaa keessanii barbaachisa.",
          'Dhukkubsattoonni ariifachiisaa dura yaalamu. Waraqaa eeguuf hin turinaa.',
        ],
        notMember:
          "Ammallee miseensa hin taane? Teessoo galmeessaa irratti, ykn waajjira fayyaa ganda ykn aanaa keessanitti akkamitti makamuu akka dandeessan gaafadhaa.",
      },
    },

    contact: {
      label: 'Nu Argadhaa',
      heading: 'Iddoo fi Qunnamtii',
      mapTitle: 'Kaartaa iddoo Hospitaala Holataa agarsiisu',
      directionsButton: 'Kaartaa Google irratti qajeelfama argachuuf bani',
      cardTitle: 'Qunnamtii fi Seensa',
      addressLabel: 'Teessoo',
      addressValue: '3G9C+2QQ, Holeta, Oromiyaa, Itoophiyaa',
      addressNote: 'Daandii guddaa A4 irra, Sadamoo bira',
      phoneLabel: 'Bilbila Ariifachiisaa 24/7',
      accessLabel: 'Argamuu',
      accessValue: 'Balbala teessoo wiilchaariin itti seenan',
      landmarkLabel: 'Akkamitti nu argattu',
      landmarkValue: "Daandii guddaa A4 Holeta keessa darbu irraa kallattiin ni ga'ama.",
      copyCode: 'Koodii Plus Koppii Godhi',
      copied: 'Koppii ta’eera',
    },

    emergencyGuide: {
      label: 'Qajeelfama Ariifachiisaa',
      heading: 'Yoom Kutaa Ariifachiisaa (24/7) Dhufuu Qabdu?',
      intro:
        'Yoo isin ykn maatiin keessan mallattoowwan akeekkachiisaa armaan gadii keessaa tokko qabaattan halkanis ta’e guyyaa kallattiin Kutaa Ariifachiisaa kottaa.',
      arrivalNote:
        'Dhukkubsattoonni ariifachiisaa waraqaa galmeessaa ykn kaffaltii dura ilaalamanii ni tasgabbeeffamu.',
      groups: {
        urgent: {
          title: 'Ga’eessotaa fi Miidhaa Qaamaa',
          items: [
            'Balaa tiraafikaa, kufaatii, caba lafee ykn dhiiguu cimaa',
            'Dhukkubbii laphee tasaa, hafuura baafachuu dadhabuu ykn of wallaaluu',
            'Dhukkubbii garaa cimaa, ho’a qaamaa cimaa morma jabaa wajjin ykn dadhabbii tasaa',
            'Summii, ciniinnaa bineensaa ykn gubaa cimaa',
          ],
        },
        maternalChild: {
          title: 'Haadholii fi Daa’imman Haaraa',
          items: [
            'Ciniinsuu da’umsaa, bishaan dhangala’uu ykn yeroo ulfaa dhiiguu',
            'Yeroo ulfaa gara boodaa mataa dhukkubbii cimaa, ijaan sirriitti arguu dadhabuu ykn dhiita’uu',
            'Daa’ima haaraa harma hodhuu dide, hafuura baafachuu dadhabe ykn hollatu',
            'Daa’ima ji’a 3 gadiitiif ho’a qaamaa cimaa',
          ],
        },
      },
    },

    faq: {
      label: 'Gaaffilee Baratamoo',
      heading: 'Gaaffilee Yeroo Baay’ee Gaafataman',
      intro: 'Deebiiwwan qabatamaa dhukkubsattootaa fi maatii Hospitaala Holataa daawwataniif.',
      items: [
        {
          q: 'Osoo hin dhufin dura waraqaa ergaa (referral) buufata fayyaa irraa nan barbaachisaa?',
          a: 'Tajaajila ariifachiisaaf waraqaa ergaa hin barbaachisu—kallattiin Kutaa Ariifachiisaa kottaa. Yaala alaa idilee ykn tajaajila IFH (CBHI) tiif garuu waraqaa ergaa buufata fayyaa naannoo keessanii ni barbaachisa.',
        },
        {
          q: 'Tajaajilli da’umsaa fi talaalliin ni uwwifamaa?',
          a: 'Imaammata Ministeera Fayyaa Itoophiyaatiin hordoffiin ulfaa, da’umsi nageenya qabu, kunuunsi da’umsa boodaa fi talaalliin daa’immanii kaffaltii irraa bilisa. Qajeelfama dabalataaf galmeessaa ykn teessoo IFH gaafadhaa.',
        },
        {
          q: 'Haati da’uuf dhuftu maal fiduu qabdi?',
          a: 'Kaardii hordoffii ulfaa (ANC), waraqaa eenyummaa gandaa, kaardii IFH (yoo miseensa taatan), uffata qulqulluu fi uffata qorraa haadhaa fi daa’imaaf, akkasumas meeshaalee qulqullina dhuunfaa fidaa.',
        },
        {
          q: 'Waraqaa beeksisa dhalootaa ykn ragaa yaalaa akkamitti argadha?',
          a: 'Erga da’umsaa ykn yaalaa booda teessoo galmeessaa ykn kuusaa galmee yaalaatti gaafadhaa. Waraqaa eenyummaa gandaa fi kaardii kiliniikaa keessan qabadhaa.',
        },
      ],
    },

    patientRights: {
      label: 'Chaartarii Dhukkubsataa',
      heading: 'Mirga, Dirqama Dhukkubsataa fi Yaada Kennuu',
      intro:
        'Akka hospitaala mootummaatti, kunuunsa kabaja qabuuf qajeelfama Fooyya’iinsa Tajaajila Hospitaala Itoophiyaa ni hordofna.',
      rightsTitle: 'Mirga Keessan Akka Dhukkubsataatti',
      rights: [
        'Loogii tokko malee kunuunsa kabaja qabu argachuu.',
        'Haala fayyaa keessan, qorannoo fi yaala afaan isiniif galuun sirriitti ibsamuu.',
        'Yeroo qorannoo qaamaa iccitiin keessan eegamuu fi galmeen yaalaa keessan dhoksaatti qabamuu.',
        'Gochaa galmeessaa ykn kaffaltii dura yaala ariifachiisaan tasgabbeeffamuu.',
      ],
      respTitle: 'Dirqama Keessan',
      responsibilities: [
        'Seenaa fayyaa dhugaa fi qoricha amma fudhachaa jirtan ogeessa fayyaatti himuu.',
        'Hojjettoota hospitaalaa, dhukkubsattoota biroo fi qabeenya hospitaalaa kabajuu.',
        'Qorichaa fi gorsa kenname hordofuu, yeroo hordoffii deebitanis waraqaa eenyummaa / kaardii IFH fiduu.',
      ],
      feedbackTitle: 'Teessoo Galateeffannaa fi Komii',
      feedbackText:
        'Yoo yaada, komii kunuunsaa ykn yaada fooyya’iinsaa qabaattan, Waajjira Walqunnamtii Dhukkubsattootaa / Yaada Kennuu kutaa bulchiinsa ijoo jiru haasofsiisaa ykn bilbila keenya irratti bilbilaa.',
    },

    mobileBar: {
      call: 'Bilbilaa 24/7',
      directions: 'Qajeelfama',
    },

    footer: {
      location: 'Iddoo: 3G9C+2QQ, Holeta, Oromiyaa, Itoophiyaa (Daandii Guddaa A4 irra) • 24/7 Banaa',
      urgent: 'Yaala ariifachiisaa feetu? Bilbilaa',
      quickLinks: 'Linkiiwwan Ariifataa',
      coreServices: 'Tajaajiloota Ijoo',
      language: 'Afaan',
      copyright:
        'Hospitaala Holataa (Holeta Hospital). Hospitaala jalqabaa mootummaa, Biiroo Fayyaa Oromiyaa jala jiru.',
      preview:
        "Fakkeenya jalqabaa — lakkoofsi ariifachiisaa, sa'aatiin kiliniikootaa fi suuraaleen fakkeenyaa Hospitaala Jalqabaa Holataa wajjin mirkaneeffamuu qabu.",
    },
  },

  am: {
    skipToMain: 'ወደ ዋናው ይዘት ይለፉ',
    topBar: {
      location: 'ሆለታ፣ ኦሮሚያ፣ ኢትዮጵያ (A4 መንገድ)',
      emergencyLabel: 'የአደጋ ጊዜ:',
      openHours: '24 ሰዓት ክፍት',
      languageGroup: 'ቋንቋ',
    },
    navbar: {
      brandPrimary: 'HOLETA HOSPITAL',
      brandSecondary: 'HOSPITAALA HOLATAA',
      subtitle: 'የመንግሥት የመጀመሪያ ደረጃ ሆስፒታል • የኦሮሚያ ጤና ቢሮ',
      links: {
        home: 'መነሻ',
        about: 'ስለ እኛ',
        services: 'አገልግሎቶች',
        maternal: 'የእናቶችና ሕፃናት ጤና',
        community: 'የማኅበረሰብ ጤና',
        patients: 'ለታካሚዎችና ጎብኚዎች',
        contact: 'አግኙን',
      },
      emergencyButton: 'የአደጋ ጊዜ አገልግሎት 24/7',
      findDoctor: 'ሐኪም ይፈልጉ',
      openMenu: 'ምናሌ ክፈት',
      closeMenu: 'ምናሌ ዝጋ',
      mainNav: 'ዋና ማውጫ',
    },
    hero: {
      eyebrow: 'HOSPITAALA HOLATAA • HOLETA HOSPITAL',
      headline: 'ለሆለታና ለምዕራብ ሸዋ ርኅራኄ የተሞላበት፣ ተደራሽ የጤና አገልግሎት',
      subtext:
        'ጥራት ያለውና አስተማማኝ የጤና አገልግሎት — ማኅበረሰባችንን በትጋት በሕክምና፣ በ24 ሰዓት የአደጋ ጊዜ አገልግሎትና በአጠቃላይ የቤተሰብ ጤና እናገለግላለን።',
      ctaServices: 'አገልግሎቶቻችንን ይመልከቱ',
      ctaEmergency: 'የአደጋ ጊዜ ስልክና አድራሻ',
      imageAlt: 'የሆለታ ሆስፒታል ዋና መግቢያ በር',
      imagePlaceholder: 'የሆስፒታሉ መግቢያ ፎቶ',
    },
    quickServices: {
      title: 'ፈጣን አገልግሎቶችና አስቸኳይ ሕክምና',
      cards: {
        emergency: {
          title: '24/7 የአደጋ ጊዜ ሕክምና',
          description: 'ፈጣን ምላሽ፣ የአደጋ ጉዳትና አስቸኳይ ሕክምና',
        },
        mch: {
          title: 'የእናቶችና ሕፃናት ጤና (MCH)',
          description: 'የቅድመ ወሊድ፣ የወሊድና የሕፃናት አገልግሎት',
        },
        outpatient: {
          title: 'የተመላላሽና ልዩ ክሊኒኮች',
          description: 'አጠቃላይ ሕክምና፣ ቀዶ ሕክምና፣ የስኳር ሕመምና ፋርማሲ',
        },
        laboratory: {
          title: 'ላቦራቶሪና ምርመራ',
          description: 'ዘመናዊ ምርመራ፣ ኢሜጂንግና የተኝቶ ሕክምና',
        },
      },
    },

    about: {
      label: 'ስለ ሆስፒታላችን',
      heading: 'ሥሩ በሆለታ፣ ኦሮሚያ የሆነ',
      p1: 'የሆለታ ሆስፒታል (ሆስፒታላ ሆላታ) በኦሮሚያ ክልል ጤና ቢሮ የሚተዳደር የመንግሥት የመጀመሪያ ደረጃ ሆስፒታል ነው። በA4 ሀይዌይ ዳር የሚገኙትን የሆለታ ከተማ፣ ሳዳሞንና አካባቢውን የምዕራብ ሸዋ ማኅበረሰቦች ያገለግላል።',
      p2: 'ታካሚዎች በቀጥታ ወይም ከአቅራቢያ ጤና ጣቢያዎችና ጤና ኬላዎች በሪፈራል ይመጣሉ። የአደጋ ጊዜ፣ የእናቶችና ሕፃናት ጤና፣ የተመላላሽ፣ የላቦራቶሪና የፋርማሲ አገልግሎት እንሰጣለን፤ እዚህ መስጠት የማንችለው ሕክምና ሲያስፈልግ ታካሚዎችን ወደ ከፍተኛ ደረጃ ሆስፒታል እናስተላልፋለን።',
      photoCare: { alt: 'በሆለታ ሆስፒታል የሚደረግ የታካሚ እንክብካቤ', placeholder: 'የታካሚ እንክብካቤ ፎቶ' },
      photoCampus: { alt: 'የሆለታ ሆስፒታል ግቢ', placeholder: 'የሆስፒታሉ ግቢ ፎቶ' },
      badges: {
        open: '24 ሰዓት ክፍት',
        wheelchair: 'ለተሽከርካሪ ወንበር ምቹ መግቢያ',
        bureau: 'የኦሮሚያ ክልል ጤና ቢሮ ተቋም',
      },
      missionVision: [
        {
          title: 'ተልዕኳችን',
          text: 'ለሁሉም የሆለታና የምዕራብ ሸዋ ነዋሪዎች ደኅንነቱ የተጠበቀ፣ አክብሮት የተሞላበትና ተመጣጣኝ የመጀመሪያ ደረጃ ሆስፒታል ሕክምና መስጠት።',
        },
        {
          title: 'ራዕያችን',
          text: 'እናቶች፣ ሕፃናትና ቤተሰቦች ከቤታቸው አቅራቢያ አስተማማኝ የሕክምና አገልግሎት በወቅቱ የሚያገኙበት ጤናማ ማኅበረሰብ።',
        },
        {
          title: 'የአገልግሎት ክልልና ሪፈራል',
          text: 'ከሆለታ ከተማ፣ ሳዳሞና አጎራባች የምዕራብ ሸዋ ጤና ጣቢያዎች በቀጥታና በሪፈራል የሚመጡ ታካሚዎችን መቀበል።',
        },
      ],
    },

    departments: {
      label: 'ክፍሎችና አገልግሎቶች',
      heading: 'ትክክለኛውን ክፍል ያግኙ',
      intro: 'የአደጋ ጊዜ ከሆነ በቀጥታ ወደ አስቸኳይ ክፍል ይሂዱ። ቀንና ሌሊት ክፍት ነው።',
      mch: {
        title: 'የእናቶችና ሕፃናት ጤና (MCH)',
        items: [
          'የቅድመ ወሊድ ክትትል (ANC)',
          'ደኅንነቱ የተጠበቀ ወሊድ',
          'የድኅረ ወሊድ እንክብካቤ',
          'የአራስ ሕፃናት ድጋፍ',
          'የሕፃናት ክትባት',
        ],
      },
      community: {
        title: 'የማኅበረሰብ ጤናና የውጭ ተደራሽ አገልግሎት',
        items: [
          'የክትባት ዘመቻዎች',
          'የእናቶች ጤና ትምህርት',
          'የቲቢ/ኤችአይቪ ምክር',
          'ወደ አካባቢ ጤና ኬላዎች ሪፈራል',
        ],
      },
      unitsHeading: 'ዋና ዋና የሆስፒታል ክፍሎች',
      units: {
        emergency: {
          name: 'አስቸኳይና የአደጋ ጉዳት',
          tag: '24/7',
          description: 'ለአደጋ፣ ጉዳትና ድንገተኛ ከባድ ሕመም ቀንና ሌሊት።',
        },
        outpatient: {
          name: 'አጠቃላይ የተመላላሽ (OPD)',
          description: 'የመጀመሪያ ምርመራና ለተለመዱ ሕመሞች ክትትል።',
        },
        chronic: {
          name: 'የውስጥ ደዌና ሥር የሰደዱ በሽታዎች',
          description: 'የስኳር ሕመም፣ የደም ግፊትና ሌሎች የረጅም ጊዜ ሕመሞች።',
        },
        surgery: {
          name: 'አነስተኛና አጠቃላይ ቀዶ ሕክምና',
          description: 'አነስተኛ ሕክምና ሂደቶችና አጠቃላይ የቀዶ ሕክምና እንክብካቤ።',
        },
        laboratory: {
          name: 'ላቦራቶሪና ምርመራ',
          description: 'ሐኪምዎ የሚያዛቸው የደም፣ የሽንትና ሌሎች ምርመራዎች።',
        },
        pharmacy: {
          name: 'የሆስፒታል ፋርማሲ',
          description: 'በሐኪም የታዘዙ መድኃኒቶችን ማደል።',
        },
      },
    },

    patients: {
      label: 'ታካሚዎችና ጎብኚዎች',
      heading: 'ከመምጣትዎ በፊት',
      intro: 'የአገልግሎት ሰዓት፣ ይዘው የሚመጡት ነገር፣ እና የትኛው ክሊኒክ በየትኞቹ ቀናት እንደሚሠራ።',
      info: {
        title: 'የታካሚና የጎብኚ መረጃ',
        hoursTitle: 'የተመላላሽና የጉብኝት ሰዓት',
        columns: { service: 'አገልግሎት', days: 'ቀናት', time: 'ሰዓት' },
        rows: {
          opd: 'የተመላላሽ (OPD)',
          visiting: 'የጉብኝት ሰዓት (ተኝተው ለሚታከሙ)',
          emergency: 'የአስቸኳይ ክፍል',
        },
        days: { monFri: 'ሰኞ – አርብ', sat: 'ቅዳሜ', daily: 'በየቀኑ' },
        allDay: '24 ሰዓት',
        emergencyNote: 'የአስቸኳይ ክፍል 24/7 ክፍት ነው።',
        holidayNote: 'በበዓላት ቀናት ሰዓቱ ሊለወጥ ይችላል። ከመጓዝዎ በፊት ቢችሉ ይደውሉ።',
        bringTitle: 'ይዘው የሚመጡት',
        bring: {
          kebele: 'የቀበሌ መታወቂያ',
          referral: 'የሪፈራል ደብዳቤ (ከጤና ጣቢያ የሚመጡ ከሆነ)',
          cbhi: 'የCBHI (የማኅበረሰብ አቀፍ ጤና መድን) አባልነት ካርድ',
        },
      },
      directory: {
        title: 'የክሊኒክና የልዩ ሐኪም መርሐ ግብር',
        intro: 'እያንዳንዱ ክሊኒክ የሚሠራባቸው ቀናት። ዝርዝሩን ለማጣራት የአገልግሎቱን ስም ይጻፉ።',
        searchLabel: 'ክሊኒክ ፈልግ',
        placeholder: 'ለምሳሌ፦ ቅድመ ወሊድ፣ ስኳር፣ ላቦራቶሪ',
        noResults: 'ከፍለጋዎ ጋር የሚመሳሰል ክሊኒክ አልተገኘም። ሌላ ቃል ይሞክሩ ወይም ሆስፒታሉን ይደውሉ።',
        runsOn: 'የሚሠራባቸው ቀናት፦',
        callNote: 'መርሐ ግብሩ ሊለወጥ ይችላል። ከመጓዝዎ በፊት ይደውሉ።',
        days: ['ሰኞ', 'ማክ', 'ረቡ', 'ሐሙ', 'አርብ', 'ቅዳ', 'እሁ'],
        clinics: {
          emergency: { name: 'አስቸኳይ', description: 'በየቀኑ ቀንና ሌሊት ክፍት' },
          opd: { name: 'አጠቃላይ የተመላላሽ', description: 'ለተለመዱ ሕመሞች ምርመራ' },
          anc: { name: 'የእናቶች / ANC ክሊኒክ', description: 'የቅድመ ወሊድ ምርመራና የእናቶች እንክብካቤ' },
          pediatrics: { name: 'የሕፃናት ሕክምና', description: 'የሕፃናት ክሊኒክ' },
          chronic: { name: 'የሥር የሰደደ በሽታ ክትትል', description: 'የስኳርና የደም ግፊት ክትትል' },
          lab: { name: 'ላቦራቶሪ', description: 'ሐኪም የሚያዛቸው ምርመራዎች' },
        },
      },
      cbhi: {
        title: 'የማህበረሰብ አቀፍ የጤና መድህን (CBHI)',
        intro:
          'የCBHI አባል ከሆኑ በሚመጡ ቁጥር የአባልነት ካርድዎን ይያዙ። የተሸፈኑ አገልግሎቶች በመድኅኑ ደንብ መሠረት ይሰጣሉ።',
        points: [
          'ከመምጣትዎ በፊት አባልነትዎ ለአሁኑ ዓመት መታደሱን ያረጋግጡ።',
          'አስቸኳይ ላልሆነ ሕክምና በአብዛኛው ከጤና ጣቢያ የሪፈራል ደብዳቤ ያስፈልጋል።',
          'የአደጋ ጊዜ ታካሚዎች በቅድሚያ ይታከማሉ። ወረቀት ለማሟላት አይጠብቁ።',
        ],
        notMember:
          'ገና አባል አይደሉም? እንዴት መመዝገብ እንደሚችሉ በምዝገባ ጠረጴዛ ወይም በቀበሌ ወይም በወረዳ ጤና ጽሕፈት ቤት ይጠይቁ።',
      },
    },

    contact: {
      label: 'ያግኙን',
      heading: 'አድራሻና ግንኙነት',
      mapTitle: 'የሆለታ ሆስፒታልን አካባቢ የሚያሳይ ካርታ',
      directionsButton: 'በጉግል ካርታ አቅጣጫ ለማግኘት ክፈት',
      cardTitle: 'የግንኙነትና የመድረሻ መረጃ',
      addressLabel: 'አድራሻ',
      addressValue: '3G9C+2QQ፣ ሆለታ፣ ኦሮሚያ፣ ኢትዮጵያ',
      addressNote: 'በA4 ሀይዌይ ዳር፣ ሳዳሞ አቅራቢያ',
      phoneLabel: '24/7 የአደጋ ጊዜ ስልክ',
      accessLabel: 'ተደራሽነት',
      accessValue: 'ለተሽከርካሪ ወንበር ምቹ መግቢያ',
      landmarkLabel: 'እንዴት እንደሚያገኙን',
      landmarkValue: 'በሆለታ በሚያልፈው ዋና የA4 መንገድ ላይ በቀጥታ ይደረሳል።',
      copyCode: 'ፕላስ ኮዱን ቅዳ',
      copied: 'ተቀድቷል',
    },

    emergencyGuide: {
      label: 'የአስቸኳይ ሕክምና መመሪያ',
      heading: 'ወደ አስቸኳይ ክፍል (24/7) መምጣት ያለብዎት መቼ ነው?',
      intro:
        'እርስዎ ወይም የቤተሰብዎ አባል ከሚከተሉት የአደጋ ምልክቶች አንዱ ካለበት በማንኛውም ሰዓት—ቀንም ሆነ ሌሊት—በቀጥታ ወደ አስቸኳይ ክፍል ይምጡ።',
      arrivalNote:
        'የአደጋ ጊዜ ታካሚዎች ከምዝገባ ወረቀት ወይም ከክፍያ በፊት ቅድሚያ ተመርምረው ይረጋጋሉ።',
      groups: {
        urgent: {
          title: 'አዋቂዎችና የአደጋ ጉዳት',
          items: [
            'የትራፊክ አደጋ፣ መውደቅ፣ የአጥንት ስብራት ወይም ከባድ ደም መፍሰስ',
            'ድንገተኛ የደረት ሕመም፣ ከባድ የትንፋሽ እጥረት ወይም ራስን መሳት',
            'ከባድ የሆድ ሕመም፣ የአንገት መገተር ጋር የተያያዘ ከፍተኛ ትኩሳት ወይም ድንገተኛ ድካም',
            'መመረዝ፣ የእንስሳት ንክሻ ወይም ከባድ ቃጠሎ',
          ],
        },
        maternalChild: {
          title: 'እናቶችና አራስ ሕፃናት',
          items: [
            'ምጥ መጀመር፣ የእንሽርት ውኃ መፍሰስ ወይም በእርግዝና ወቅት ደም መፍሰስ',
            'በእርግዝና መጨረሻ ላይ ከባድ የራስ ምታት፣ የእይታ ብዥታ ወይም እብጠት',
            'ጡት መጥባት ያቆመ፣ መተንፈስ የተቸገረ ወይም የሚንቀጠቀጥ አራስ ሕፃን',
            'ከ3 ወር በታች በሆነ ሕፃን ላይ ከፍተኛ ትኩሳት',
          ],
        },
      },
    },

    faq: {
      label: 'የተለመዱ ጥያቄዎች',
      heading: 'በተደጋጋሚ የሚጠየቁ ጥያቄዎች',
      intro: 'ሆለታ ሆስፒታልን ለሚጎበኙ ታካሚዎችና ቤተሰቦች ተግባራዊ መልሶች።',
      items: [
        {
          q: 'ከመምጣቴ በፊት ከጤና ጣቢያ የሪፈራል ደብዳቤ ያስፈልገኛል?',
          a: 'ለአደጋ ጊዜ ሕክምና ሪፈራል አያስፈልግም—በቀጥታ ወደ አስቸኳይ ክፍል ይምጡ። አስቸኳይ ላልሆነ የተመላላሽ ሕክምና ወይም በCBHI ለሚሸፈን አገልግሎት ግን ከአካባቢዎ ጤና ጣቢያ የሪፈራል ደብዳቤ በአብዛኛው ያስፈልጋል።',
        },
        {
          q: 'የወሊድና የክትባት አገልግሎቶች ነፃ ናቸው?',
          a: 'በኢትዮጵያ ጤና ሚኒስቴር ፖሊሲ መሠረት የቅድመ ወሊድ ክትትል፣ ደኅንነቱ የተጠበቀ ወሊድ፣ የድኅረ ወሊድ እንክብካቤና የሕፃናት ክትባት ከክፍያ ነፃ ናቸው። ዝርዝር መመሪያዎችን በምዝገባ ወይም በCBHI ጠረጴዛ ያረጋግጡ።',
        },
        {
          q: 'ለወሊድ የምትመጣ ነፍሰ ጡር እናት ምን ይዛ መምጣት አለባት?',
          a: 'የቅድመ ወሊድ ክትትል (ANC) ካርድ፣ የቀበሌ መታወቂያ፣ የCBHI ካርድ (አባል ከሆኑ)፣ ለእናትና ለሕፃኑ ንጹሕ ልብሶችና ብርድ ልብስ፣ እንዲሁም የግል ንጽሕና መጠበቂያዎችን ይዘው ይምጡ።',
        },
        {
          q: 'የልደት ማሳወቂያ ወይም የሕክምና ማስረጃ እንዴት አገኛለሁ?',
          a: 'ከወሊድ ወይም ከምርመራ በኋላ በምዝገባ ወይም በሕክምና መዝገብ ክፍል ይጠይቁ። የቀበሌ መታወቂያዎንና የክሊኒክ ወይም የመውጫ ካርድዎን ይዘው ይቅረቡ።',
        },
      ],
    },

    patientRights: {
      label: 'የታካሚዎች ቻርተር',
      heading: 'የታካሚ መብቶች፣ ግዴታዎችና አስተያየት መስጫ',
      intro:
        'እንደ የመንግሥት ሆስፒታል አክብሮት የተሞላበት እንክብካቤ ለመስጠት የኢትዮጵያ ሆስፒታል አገልግሎት ማሻሻያ መመሪያዎችን እንከተላለን።',
      rightsTitle: 'እንደ ታካሚ ያለዎት መብቶች',
      rights: [
        'ያለ ምንም አድልዎ አክብሮትና ክብር የተሞላበት ሕክምና ማግኘት።',
        'ስለ ጤና ሁኔታዎ፣ ምርመራዎና ሕክምናዎ በሚገባዎት ቋንቋ በግልጽ መረዳት።',
        'በምርመራ ወቅት ግላዊነትዎ መጠበቅና የሕክምና መዝገብዎ በሚስጥር መያዝ።',
        'ከምዝገባ ወይም ከክፍያ ሂደቶች በፊት የአደጋ ጊዜ ሕክምና ማግኘት።',
      ],
      respTitle: 'የእርስዎ ግዴታዎች',
      responsibilities: [
        'ትክክለኛ የጤና ታሪክዎንና አሁን የሚወስዱትን መድኃኒት ለሐኪምዎ መናገር።',
        'የሆስፒታሉን ሠራተኞች፣ ሌሎች ታካሚዎችንና ንብረቱን ማክበር።',
        'የታዘዙ መድኃኒቶችንና ምክሮችን መከተል፣ ለቀጠሮ ሲመለሱም መታወቂያ / CBHI ካርድ መያዝ።',
      ],
      feedbackTitle: 'የምስጋናና የቅሬታ መቀበያ ክፍል',
      feedbackText:
        'አስተያየት፣ ስለ ሕክምናዎ ቅሬታ ወይም የማሻሻያ ሐሳብ ካለዎት በዋናው የአስተዳደር ሕንፃ የሚገኘውን የሆስፒታል ግንኙነት / አስተያየት መቀበያ ባለሙያ ያነጋግሩ ወይም በስልክ ይደውሉ።',
    },

    mobileBar: {
      call: 'ይደውሉ 24/7',
      directions: 'አቅጣጫ',
    },

    footer: {
      location: 'አድራሻ: 3G9C+2QQ፣ ሆለታ፣ ኦሮሚያ፣ ኢትዮጵያ (በA4 ሀይዌይ ዳር) • 24/7 ክፍት',
      urgent: 'አስቸኳይ ሕክምና ይፈልጋሉ? ይደውሉ',
      quickLinks: 'ፈጣን አገናኞች',
      coreServices: 'ዋና አገልግሎቶች',
      language: 'ቋንቋ',
      copyright:
        'ሆለታ ሆስፒታል (ሆስፒታላ ሆላታ)። በኦሮሚያ ጤና ቢሮ ሥር የሚተዳደር የመንግሥት የመጀመሪያ ደረጃ ሆስፒታል።',
      preview:
        'የሙከራ ቅድመ እይታ — የአደጋ ጊዜ ስልክ ቁጥሮች፣ የክሊኒክ ሰዓቶችና የናምና ፎቶዎች ከሆለታ የመጀመሪያ ደረጃ ሆስፒታል ጋር መረጋገጥ አለባሻው።',
    },
  },
}
