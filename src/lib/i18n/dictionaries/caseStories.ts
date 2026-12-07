// Case Stories page (/case-stories) and the ProjectImageGallery component.
// Project text is keyed by project number; images stay in the page component.

type Spec = { label: string; value: string }
export type ProjectKey =
  | '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08'
  | '09' | '10' | '11' | '12' | '13' | '14' | '15'

type Project = {
  title: string
  date: string
  location: string
  tag: string
  description: string
  specs: Spec[]
}

const en = {
  meta: {
    title: 'Case Stories',
    description:
      'Real-world marine and industrial coating projects delivered by Clin Corp across East Africa — hull restorations, infrastructure protection, and tank linings using Hempel systems.',
  },
  header: {
    eyebrow: 'REAL PROJECTS · REAL RESULTS',
    titleLead: 'Case ',
    titleAccent: 'Stories.',
    intro:
      "From Mombasa Shipyard to Uganda's fuel terminals — how Clin Corp has protected East Africa's most critical marine and industrial assets using Hempel coating systems.",
    stats: {
      documented: 'Documented Projects',
      marine: 'Marine Vessels',
      industrial: 'Industrial Projects',
      countries: 'Countries',
    },
  },
  sections: {
    marineEyebrow: 'SECTION 01',
    marineTitle: 'Marine Vessel Projects',
    industrialEyebrow: 'SECTION 02',
    industrialTitle: 'Infrastructure & Industrial',
    technologyEyebrow: 'SECTION 03',
    technologyTitle: 'Technology & Performance',
  },
  projects: {
    '01': {
      title: 'Ferry Hull Recoating & Inland Vessel Preparation',
      date: 'March 2025',
      location: 'Lake Victoria, Uganda',
      tag: 'Vessel Coating',
      description:
        "Below-waterline and hull-area coating on a passenger/cargo ferry applying a full Hempel system directly at the vessel's berth, alongside surface preparation and priming of a red-hulled tug/barge vessel at an inland waterway site.",
      specs: [],
    },
    '02': {
      title: 'Hull Blasting & Epoxy Priming Programme',
      date: '28–30 April 2025',
      location: 'Shipyard',
      tag: 'SA 2.5 Blast + Hempadur',
      description:
        'A three-day surface-preparation and priming cycle: abrasive blasting to SA 2.5 near-white metal standard followed by Hempadur Quattro 17634 epoxy primer application, delivering a hull ready for full topcoat.',
      specs: [
        { label: 'Surface Prep', value: 'Abrasive blasting to SA 2.5 standard' },
        { label: 'Primer', value: 'Hempadur Quattro 17634 epoxy primer' },
        { label: 'Duration', value: '3-day documented sequence' },
      ],
    },
    '03': {
      title: 'Pre-Repair Hull Inspection Protocol',
      date: '25 July 2025',
      location: 'Mombasa Shipyard',
      tag: 'Inspection',
      description:
        "Professional hull inspection ahead of every repair job to determine the correct antifouling specification — ensuring blasting grade, primer selection, and antifouling type are matched to each vessel's actual condition.",
      specs: [],
    },
    '04': {
      title: 'Kivu Spear 1 — Hull Restoration',
      date: 'July 2025',
      location: 'Mombasa Shipyard',
      tag: 'Full Hull Coating',
      description:
        'Full hull restoration of MV Kivu Spear 1, documented from initial slipway positioning through active hot-work and repainting. The job covered the complete underwater hull area with the vessel supported on shipway trolleys.',
      specs: [],
    },
    '05': {
      title: 'Kilimanjaro Ferry — Full Hull Restoration',
      date: '28 July – 4 August 2025',
      location: 'Mombasa Shipyard',
      tag: 'Passenger Ferry',
      description:
        'Complete repaint of the high-speed passenger ferry Kilimanjaro, beginning with a meticulous Hempel Paints inspection before full surface preparation and recoating of the hull and superstructure, finishing with the restored red hull and re-lettered livery.',
      specs: [],
    },
    '06': {
      title: 'Shipyard Vessel Hull Treatment',
      date: '7 August 2025',
      location: 'Mombasa Shipyard',
      tag: 'Corrosion Protection',
      description:
        "Complete hull treatment using Hempel's corrosion protection and antifouling systems to restore operational performance and extend service life ahead of return to service.",
      specs: [],
    },
    '07': {
      title: 'MV Nyangumi — Full Hull Restoration',
      date: '26 February 2026',
      location: 'Mombasa Shipyard',
      tag: 'Tug / Workboat',
      description:
        'Comprehensive hull restoration for tug MV Nyangumi: precision docking via vertical lift and shiplift transfer, abrasive blasting to SA 2.5, and a multi-stage Hempel coating system delivering a smooth, hydrodynamic hull finish to reduce drag and maximise fuel efficiency.',
      specs: [
        { label: 'Partner Yard', value: 'Mombasa Shipyard' },
        { label: 'Blast Standard', value: 'SA 2.5 (near-white metal)' },
        { label: 'Coating System', value: 'High-build epoxy primer + premium antifouling topcoat' },
      ],
    },
    '08': {
      title: 'Ferry & Tug Boat New-Build Coating',
      date: '29 January 2026',
      location: 'Mombasa, Coast Kenya',
      tag: 'New-Build, Full System',
      description:
        'Full surface preparation and end-to-end Hempel coating on a new-build ferry and tug boat — high-performance priming, intermediate, and topcoat layers above the waterline for weather resistance, and a specialised antifouling kit below for long-term hull efficiency.',
      specs: [],
    },
    '09': {
      title: 'Vessel Hull Grinding & Spray Finishing',
      date: '26 May 2026',
      location: 'Mombasa Shipyard',
      tag: 'Hull Grinding & Spray',
      description:
        "End-to-end hull-protection process — from hull grinding through to flawless spray application of Hempel's heavy-duty red marine antifouling — delivering a high-gloss finish that extends fleet life and keeps vessel performance at its peak.",
      specs: [],
    },
    '10': {
      title: 'Malkia — Mombasa Pilots Vessel',
      date: 'Mombasa Shipyard',
      location: 'Mombasa Shipyard',
      tag: 'Pilot Boat',
      description:
        'Full hull restoration of pilot vessel Malkia, operated under the Mombasa Pilots service — from initial slipway lift and hull assessment through to the finished orange-and-black pilot livery ready for return to active harbour duty.',
      specs: [],
    },
    '11': {
      title: 'KRA 002 — Kenya Revenue Authority Patrol Vessel',
      date: 'Mombasa Shipyard',
      location: 'Mombasa',
      tag: 'Patrol Vessel',
      description:
        "The Kenya Revenue Authority patrol vessel KRA 002 was lifted and positioned at the shipyard for scheduled hull maintenance work, supporting KRA's marine enforcement and customs patrol operations along the Kenyan coast.",
      specs: [],
    },
    '12': {
      title: 'KeNHA Bridge Project — Steel Protection',
      date: '17 January 2026',
      location: 'Kenya',
      tag: 'Hempaprime Multi 500',
      description:
        'Supply and delivery of Hempaprime Multi 500 industrial primer for a major Kenya National Highway Authority (KeNHA) bridge project, protecting the steel superstructure of a national road infrastructure asset from corrosion.',
      specs: [
        { label: 'Client', value: 'Kenya National Highway Authority (KeNHA)' },
        { label: 'Product', value: 'Hempaprime Multi 500' },
        { label: 'Scope', value: 'Steel structure corrosion protection for a national bridge project' },
      ],
    },
    '13': {
      title: 'Total Energy Uganda — Storage Tank Coating',
      date: '10 September 2025',
      location: 'Uganda',
      tag: 'Fuel Storage Tank',
      description:
        "Complete three-coat Hempel system on a fuel storage tank for Total Energy Uganda — demonstrating Clin Corp's project reach into the wider East African region.",
      specs: [
        { label: 'Primer', value: 'Hempadur Avanguard 500 1734G' },
        { label: 'Intermediate', value: 'Hempadur Multi 500 45950' },
        { label: 'Topcoat', value: 'Hempathane Topcoat 55610 HG' },
      ],
    },
    '14': {
      title: 'Oil & Gas Storage Tank Lining',
      date: '20 February 2026',
      location: 'Nairobi, Kenya',
      tag: 'Hempadur 85671',
      description:
        "Supply of Hempadur 85671 — an amine-adduct-cured phenolic epoxy internal tank lining — for refinery and industrial storage applications across Kenya's oil and gas sector, engineered to withstand sustained heat and aggressive chemical exposure.",
      specs: [
        { label: 'Product', value: 'Hempadur 85671' },
        { label: 'Application', value: 'Internal tank lining for oil, gas & fuel storage' },
      ],
    },
    '15': {
      title: 'Structural Steel Protection',
      date: 'Ongoing',
      location: 'Nairobi, Kenya',
      tag: 'Hempathane Topcoat 55210',
      description:
        'Hempathane Topcoat 55210 — a glossy polyurethane topcoat cured with aliphatic isocyanate — delivering strong gloss and colour retention with resistance to severely corrosive atmospheric environments, curing at temperatures as low as -10°C.',
      specs: [
        { label: 'Product', value: 'Hempathane Topcoat 55210' },
        { label: 'Type', value: 'Glossy polyurethane topcoat' },
        { label: 'Feature', value: 'Cures at temperatures as low as -10°C' },
      ],
    },
  } as Record<ProjectKey, Project>,
  technology: {
    tag: 'Fouling Release Silicone Antifouling',
    title: 'Hempaguard X7 — Fouling Release & Fuel Efficiency',
    body:
      "Clin Corp promotes Hempaguard X7, Hempel's fusion fouling-release technology combining a hydrogel binder with biocide. In side-by-side comparison against a competitor premium silicone system after 180 days idle, Hempaguard X7 vessels showed a cleaner hull and smoother movement through the water.",
    stats: [
      { value: '6%', label: 'Average fuel savings' },
      { value: '1.4%', label: 'Speed-loss reduction' },
      { value: '90mo', label: 'Service intervals' },
      { value: '120d', label: 'Max idle period' },
    ],
  },
  capability: {
    eyebrow: 'OUR CAPABILITY',
    titleLead: 'Full Scope. ',
    titleAccent: 'Proven Delivery.',
    cards: [
      { label: 'Marine', detail: 'Hull blasting, priming, antifouling & topcoat systems for ferries, tugs, patrol & pilot vessels' },
      { label: 'Infrastructure', detail: 'Structural steel priming & topcoats for bridges and industrial steelwork' },
      { label: 'Industrial', detail: 'Phenolic epoxy tank linings for oil, gas & fuel storage' },
      { label: 'Regional Reach', detail: 'Kenya (Nairobi, Mombasa) and Uganda, with capacity across East Africa' },
    ],
  },
  cta: {
    eyebrow: 'YOUR NEXT PROJECT',
    titleLead: 'Have a project in ',
    titleAccent: 'mind?',
    body: 'Talk to our team about your marine or industrial coating requirements — we deliver the right Hempel system for your asset.',
    button: 'DISCUSS YOUR PROJECT',
  },
  gallery: {
    imageAlt: (title: string, n: number) => `${title} — image ${n}`,
    previous: 'Previous image',
    next: 'Next image',
    goTo: (n: number) => `Go to image ${n}`,
  },
}

const sw: typeof en = {
  meta: {
    title: 'Kazi Tulizofanya',
    description:
      'Miradi halisi ya rangi za baharini na za viwandani iliyotekelezwa na Clin Corp kote Afrika Mashariki — ukarabati wa sehemu ya chini ya meli, ulinzi wa miundombinu na rangi za ndani ya matangi kwa kutumia mifumo ya Hempel.',
  },
  header: {
    eyebrow: 'MIRADI HALISI · MATOKEO HALISI',
    titleLead: 'Kazi ',
    titleAccent: 'Tulizofanya.',
    intro:
      'Kuanzia Mombasa Shipyard hadi vituo vya mafuta vya Uganda — jinsi Clin Corp imelinda rasilimali muhimu zaidi za baharini na za viwandani Afrika Mashariki kwa kutumia mifumo ya rangi ya Hempel.',
    stats: {
      documented: 'Miradi Iliyorekodiwa',
      marine: 'Vyombo vya Baharini',
      industrial: 'Miradi ya Viwandani',
      countries: 'Nchi',
    },
  },
  sections: {
    marineEyebrow: 'SEHEMU YA 01',
    marineTitle: 'Miradi ya Vyombo vya Baharini',
    industrialEyebrow: 'SEHEMU YA 02',
    industrialTitle: 'Miundombinu na Viwanda',
    technologyEyebrow: 'SEHEMU YA 03',
    technologyTitle: 'Teknolojia na Utendaji',
  },
  projects: {
    '01': {
      title: 'Kupaka Upya Sehemu ya Chini ya Feri na Maandalizi ya Chombo cha Majini ya Ndani',
      date: 'Machi 2025',
      location: 'Lake Victoria, Uganda',
      tag: 'Rangi ya Chombo',
      description:
        'Upakaji rangi chini ya mstari wa maji na kwenye sehemu ya chini ya feri ya abiria na mizigo kwa mfumo kamili wa Hempel moja kwa moja gatini, pamoja na maandalizi ya uso na upakaji wa rangi ya msingi (primer) kwenye boti ya kuvuta/tishali yenye sehemu ya chini nyekundu katika eneo la njia ya maji ya ndani.',
      specs: [],
    },
    '02': {
      title: 'Mpango wa Kusafisha kwa Mchanga na Rangi ya Msingi ya Epoxy kwenye Sehemu ya Chini ya Meli',
      date: '28–30 Aprili 2025',
      location: 'Karakana ya meli',
      tag: 'SA 2.5 Blast + Hempadur',
      description:
        'Mzunguko wa siku tatu wa maandalizi ya uso na rangi ya msingi: usafishaji kwa mchanga (abrasive blasting) hadi kiwango cha SA 2.5 (chuma karibu cheupe), ukifuatiwa na upakaji wa rangi ya msingi ya epoxy Hempadur Quattro 17634, na kuacha sehemu ya chini ya meli tayari kwa rangi ya juu kamili.',
      specs: [
        { label: 'Maandalizi ya Uso', value: 'Usafishaji kwa mchanga hadi kiwango cha SA 2.5' },
        { label: 'Rangi ya Msingi', value: 'Rangi ya msingi ya epoxy Hempadur Quattro 17634' },
        { label: 'Muda', value: 'Mfuatano wa siku 3 uliorekodiwa' },
      ],
    },
    '03': {
      title: 'Utaratibu wa Ukaguzi wa Sehemu ya Chini ya Meli Kabla ya Ukarabati',
      date: '25 Julai 2025',
      location: 'Mombasa Shipyard',
      tag: 'Ukaguzi',
      description:
        'Ukaguzi wa kitaalamu wa sehemu ya chini ya meli kabla ya kila kazi ya ukarabati ili kubaini vipimo sahihi vya rangi ya kuzuia viumbe vya baharini (antifouling) — kuhakikisha kiwango cha usafishaji, uchaguzi wa rangi ya msingi na aina ya antifouling vinalingana na hali halisi ya kila chombo.',
      specs: [],
    },
    '04': {
      title: 'Kivu Spear 1 — Ukarabati wa Sehemu ya Chini ya Meli',
      date: 'Julai 2025',
      location: 'Mombasa Shipyard',
      tag: 'Rangi Kamili ya Sehemu ya Chini',
      description:
        'Ukarabati kamili wa sehemu ya chini ya MV Kivu Spear 1, uliorekodiwa tangu kuwekwa kwenye njia ya kupandishia meli (slipway) hadi kazi za kuchomelea na kupaka rangi upya. Kazi ilihusisha eneo lote la sehemu ya chini ya maji huku chombo kikiwa juu ya toroli za njia ya meli.',
      specs: [],
    },
    '05': {
      title: 'Feri Kilimanjaro — Ukarabati Kamili wa Sehemu ya Chini',
      date: '28 Julai – 4 Agosti 2025',
      location: 'Mombasa Shipyard',
      tag: 'Feri ya Abiria',
      description:
        'Upakaji rangi upya kamili wa feri ya abiria ya mwendo kasi Kilimanjaro, ukianza na ukaguzi wa kina wa Hempel Paints kabla ya maandalizi kamili ya uso na kupaka upya sehemu ya chini na sehemu ya juu ya meli, na kumalizia kwa sehemu ya chini nyekundu iliyorejeshwa na maandishi mapya ya utambulisho.',
      specs: [],
    },
    '06': {
      title: 'Matibabu ya Sehemu ya Chini ya Chombo Kwenye Karakana ya Meli',
      date: '7 Agosti 2025',
      location: 'Mombasa Shipyard',
      tag: 'Kinga Dhidi ya Kutu',
      description:
        'Matibabu kamili ya sehemu ya chini ya meli kwa kutumia mifumo ya Hempel ya kuzuia kutu na kuzuia viumbe vya baharini (antifouling) ili kurejesha utendaji na kurefusha maisha ya huduma kabla ya chombo kurudi kazini.',
      specs: [],
    },
    '07': {
      title: 'MV Nyangumi — Ukarabati Kamili wa Sehemu ya Chini',
      date: '26 Februari 2026',
      location: 'Mombasa Shipyard',
      tag: 'Boti ya Kuvuta / Kazi',
      description:
        'Ukarabati wa kina wa sehemu ya chini ya boti ya kuvuta MV Nyangumi: kuegeshwa kwa usahihi kupitia lifti ya wima na uhamisho wa shiplift, usafishaji kwa mchanga hadi SA 2.5, na mfumo wa Hempel wa tabaka kadhaa unaotoa uso laini unaopita majini kwa urahisi ili kupunguza msuguano na kuongeza ufanisi wa mafuta.',
      specs: [
        { label: 'Karakana Mshirika', value: 'Mombasa Shipyard' },
        { label: 'Kiwango cha Usafishaji', value: 'SA 2.5 (chuma karibu cheupe)' },
        { label: 'Mfumo wa Rangi', value: 'Rangi ya msingi ya epoxy yenye unene mkubwa + rangi ya juu ya antifouling ya hali ya juu' },
      ],
    },
    '08': {
      title: 'Rangi ya Feri na Boti ya Kuvuta Mpya',
      date: '29 Januari 2026',
      location: 'Mombasa, Pwani ya Kenya',
      tag: 'Chombo Kipya, Mfumo Kamili',
      description:
        'Maandalizi kamili ya uso na mfumo kamili wa rangi ya Hempel kwenye feri na boti ya kuvuta mpya — tabaka za rangi ya msingi, ya kati na ya juu zenye utendaji wa hali ya juu juu ya mstari wa maji kwa kustahimili hali ya hewa, na rangi maalum ya antifouling chini yake kwa ufanisi wa muda mrefu wa sehemu ya chini.',
      specs: [],
    },
    '09': {
      title: 'Kusaga na Kupuliza Rangi Sehemu ya Chini ya Chombo',
      date: '26 Mei 2026',
      location: 'Mombasa Shipyard',
      tag: 'Kusaga na Kupuliza Rangi',
      description:
        'Mchakato kamili wa kulinda sehemu ya chini ya meli — kuanzia kusaga hadi upulizaji kamilifu wa rangi nyekundu ya Hempel ya antifouling ya baharini inayostahimili kazi nzito — ukitoa umaliziaji unaong’aa unaorefusha maisha ya vyombo na kudumisha utendaji wake katika kiwango cha juu.',
      specs: [],
    },
    '10': {
      title: 'Malkia — Chombo cha Mombasa Pilots',
      date: 'Mombasa Shipyard',
      location: 'Mombasa Shipyard',
      tag: 'Boti ya Rubani',
      description:
        'Ukarabati kamili wa sehemu ya chini ya chombo cha rubani Malkia, kinachoendeshwa chini ya huduma ya Mombasa Pilots — kuanzia kupandishwa kwenye slipway na tathmini ya sehemu ya chini hadi rangi kamili za utambulisho za machungwa na nyeusi, tayari kurudi kazini bandarini.',
      specs: [],
    },
    '11': {
      title: 'KRA 002 — Chombo cha Doria cha Kenya Revenue Authority',
      date: 'Mombasa Shipyard',
      location: 'Mombasa',
      tag: 'Chombo cha Doria',
      description:
        'Chombo cha doria cha Kenya Revenue Authority, KRA 002, kilipandishwa na kuwekwa kwenye karakana ya meli kwa kazi iliyopangwa ya matengenezo ya sehemu ya chini, kusaidia shughuli za KRA za utekelezaji wa sheria baharini na doria za forodha kando ya pwani ya Kenya.',
      specs: [],
    },
    '12': {
      title: 'Mradi wa Daraja wa KeNHA — Ulinzi wa Chuma',
      date: '17 Januari 2026',
      location: 'Kenya',
      tag: 'Hempaprime Multi 500',
      description:
        'Usambazaji na uwasilishaji wa rangi ya msingi ya viwandani Hempaprime Multi 500 kwa mradi mkubwa wa daraja wa Kenya National Highway Authority (KeNHA), kulinda muundo wa chuma wa miundombinu ya barabara ya kitaifa dhidi ya kutu.',
      specs: [
        { label: 'Mteja', value: 'Kenya National Highway Authority (KeNHA)' },
        { label: 'Bidhaa', value: 'Hempaprime Multi 500' },
        { label: 'Wigo', value: 'Kinga dhidi ya kutu kwa muundo wa chuma wa mradi wa daraja la kitaifa' },
      ],
    },
    '13': {
      title: 'Total Energy Uganda — Rangi ya Tangi la Kuhifadhi',
      date: '10 Septemba 2025',
      location: 'Uganda',
      tag: 'Tangi la Kuhifadhi Mafuta',
      description:
        'Mfumo kamili wa Hempel wa tabaka tatu kwenye tangi la kuhifadhi mafuta la Total Energy Uganda — ukionyesha ufikiaji wa miradi ya Clin Corp katika eneo pana la Afrika Mashariki.',
      specs: [
        { label: 'Rangi ya Msingi', value: 'Hempadur Avanguard 500 1734G' },
        { label: 'Tabaka la Kati', value: 'Hempadur Multi 500 45950' },
        { label: 'Rangi ya Juu', value: 'Hempathane Topcoat 55610 HG' },
      ],
    },
    '14': {
      title: 'Rangi ya Ndani ya Matangi ya Mafuta na Gesi',
      date: '20 Februari 2026',
      location: 'Nairobi, Kenya',
      tag: 'Hempadur 85671',
      description:
        'Usambazaji wa Hempadur 85671 — rangi ya ndani ya tangi ya phenolic epoxy iliyokaushwa kwa amine adduct — kwa matumizi ya viwanda vya kusafisha mafuta na hifadhi za viwandani katika sekta ya mafuta na gesi ya Kenya, iliyoundwa kustahimili joto la muda mrefu na kemikali kali.',
      specs: [
        { label: 'Bidhaa', value: 'Hempadur 85671' },
        { label: 'Matumizi', value: 'Rangi ya ndani ya matangi ya mafuta, gesi na mafuta ya magari' },
      ],
    },
    '15': {
      title: 'Ulinzi wa Chuma cha Ujenzi',
      date: 'Unaendelea',
      location: 'Nairobi, Kenya',
      tag: 'Hempathane Topcoat 55210',
      description:
        'Hempathane Topcoat 55210 — rangi ya juu ya polyurethane inayong’aa iliyokaushwa kwa aliphatic isocyanate — inayodumisha mng’ao na rangi kwa nguvu huku ikistahimili mazingira ya hewa yenye kutu kali, na hukauka hata kwenye joto la chini hadi -10°C.',
      specs: [
        { label: 'Bidhaa', value: 'Hempathane Topcoat 55210' },
        { label: 'Aina', value: 'Rangi ya juu ya polyurethane inayong’aa' },
        { label: 'Sifa', value: 'Hukauka kwenye joto la chini hadi -10°C' },
      ],
    },
  },
  technology: {
    tag: 'Antifouling ya Silikoni (Fouling Release)',
    title: 'Hempaguard X7 — Kuzuia Uchafu wa Baharini na Kuokoa Mafuta',
    body:
      'Clin Corp inatangaza Hempaguard X7, teknolojia ya Hempel ya fusion fouling-release inayounganisha kiunganishi cha hydrogel na kiuatilifu (biocide). Katika ulinganisho wa moja kwa moja na mfumo wa silikoni wa hali ya juu wa mshindani baada ya siku 180 za kusimama bila kazi, vyombo vyenye Hempaguard X7 vilionyesha sehemu ya chini safi zaidi na mwendo laini zaidi majini.',
    stats: [
      { value: '6%', label: 'Wastani wa akiba ya mafuta' },
      { value: '1.4%', label: 'Kupungua kwa upotevu wa kasi' },
      { value: 'Miezi 90', label: 'Vipindi vya huduma' },
      { value: 'Siku 120', label: 'Muda wa juu wa kusimama' },
    ],
  },
  capability: {
    eyebrow: 'UWEZO WETU',
    titleLead: 'Huduma Kamili. ',
    titleAccent: 'Matokeo Yaliyothibitishwa.',
    cards: [
      { label: 'Baharini', detail: 'Usafishaji kwa mchanga, rangi ya msingi, antifouling na rangi ya juu kwa feri, boti za kuvuta, vyombo vya doria na vya rubani' },
      { label: 'Miundombinu', detail: 'Rangi ya msingi na ya juu kwa chuma cha ujenzi wa madaraja na miundo ya chuma ya viwandani' },
      { label: 'Viwanda', detail: 'Rangi ya ndani ya matangi ya phenolic epoxy kwa hifadhi ya mafuta, gesi na mafuta ya magari' },
      { label: 'Ufikiaji wa Kikanda', detail: 'Kenya (Nairobi, Mombasa) na Uganda, na uwezo wa kuhudumia Afrika Mashariki yote' },
    ],
  },
  cta: {
    eyebrow: 'MRADI WAKO UJAO',
    titleLead: 'Una mradi ',
    titleAccent: 'akilini?',
    body: 'Zungumza na timu yetu kuhusu mahitaji yako ya rangi za baharini au za viwandani — tunakuletea mfumo sahihi wa Hempel kwa rasilimali yako.',
    button: 'JADILI MRADI WAKO',
  },
  gallery: {
    imageAlt: (title: string, n: number) => `${title} — picha ${n}`,
    previous: 'Picha iliyotangulia',
    next: 'Picha inayofuata',
    goTo: (n: number) => `Nenda kwenye picha ${n}`,
  },
}

export const caseStoriesPage = { en, sw }
