// Strings for /guides and the guide pages. Guide data (areas, tanks, products)
// lives in src/lib/guides/*, also keyed by language.

const en = {
  index: {
    meta: {
      title: 'Guides',
      description: "Technical guides on protective and marine coatings from Clin Corp, Kenya's authorised Hempel distributor.",
    },
    eyebrow: 'Technical Guides',
    title: 'Guides',
    intro:
      "Reference material on Hempel coating systems, specification, and application — built from Clin Corp's technical documentation.",
    readGuide: 'Read Guide',
    insights: 'Insights',
    blogHeading: 'Blogs & Articles',
    viewAll: 'View all',
    noPosts: 'Practical advice on coatings, corrosion protection and application — first posts coming soon.',
  },
  marine: {
    meta: {
      title: 'Marine Paint Systems Guide',
      description:
        "Recommended Hempel coating systems for every area of a vessel — topside to cargo holds — plus a look at Hempel's antifouling technology.",
    },
    allGuides: 'All Guides',
    eyebrow: 'Guide · Marine',
    title: 'Marine Paint Systems',
    intro:
      "A vessel takes a different coating system in every zone. Here's Clin Corp's recommended Hempel system for each area — anticorrosive, tiecoat, and topcoat — plus what drives the choice between them.",
    areas: {
      eyebrow: 'Area by Area',
      heading: 'Choosing a System for Each Zone',
      imageAlt: (area: string) => `Ship diagram highlighting the ${area} zone`,
    },
    tanks: {
      eyebrow: 'Tanks & Compartments',
      heading: 'Tank Systems at a Glance',
      imageAlt: 'Ship diagram showing fresh water, ballast, grey water, engine room, and fish tank locations',
    },
    cargo: {
      eyebrow: 'By Vessel Type',
      heading: 'Cargo Hold Systems',
      intro:
        'The right cargo hold system depends on what the vessel carries as much as the hull itself — chemical resistance, abrasion resistance, and low-temperature performance all point to different products.',
      imageAlt: 'Cutaway diagram showing cargo hold locations by vessel type',
      footnote: 'Also account for drying time, curing time, and time to first cargo when specifying a cargo hold system.',
    },
    antifouling: {
      eyebrow: 'Deep Dive',
      heading: 'Inside Antifouling Technology',
      intro:
        'Not every biocide fights the same kind of fouling equally well. A well-designed antifouling combines biocides to lower the concentration needed at the surface to stay clean.',
      foulingType: 'Fouling Type',
      highEffect: 'High Effect',
      mediumEffect: 'Medium Effect',
      natTitle: 'NAT — Nano Acrylate Technology',
      natBody:
        'Nanocapsules built from two acrylic polymers — a hydrophobic shell that controls water penetration, and a hydrophilic core that hydrolyses on contact with seawater, releasing biocide in a controlled way.',
      natImageAlt: 'Diagram illustrating NAT nanocapsule hydrolysis — shell breaks down to release biocide',
      rosinTitle: 'Rosin',
      rosinBody:
        'Seawater dissolves the rosin binder, releasing biocide as it leaches out. The leached layer is a weakened, insoluble polymer; zinc carboxylate keeps that layer thin and controls the biocide release rate.',
      rosinImageAlt: 'Diagram illustrating the rosin leach layer forming between seawater and the coating',
      featured: 'Featured Product',
      globicTitle: "Hempel's Globic 9000",
      globicPoints: [
        "One of Hempel's premium SPC antifoulings",
        'Hydrolysing nano acrylate technology',
        'Rated up to 90 months',
        'Microfibre-reinforced coating',
        'Flexible trading pattern',
        'Fewer areas needing full blasting at drydock',
      ],
      globicNote:
        "The microfibres reinforce the coating's mechanical strength, which reduces cracking and peeling — and in turn reduces drydocking costs over the coating's life.",
      globicImageAlt: "Applicator spraying Hempel's Globic 9000 antifouling onto a ship hull",
      withFibresAlt: 'Close-up of a coating surface reinforced with microfibres',
      withoutFibresAlt: 'Close-up of a cracked and peeling coating surface without microfibres',
      ladderHeading: 'Antifouling Range, by Service Life',
    },
    cta: {
      headingLead: 'Ready to Spec Your ',
      headingAccent: 'System?',
      body: 'Talk to our team about your vessel, or run the numbers yourself with the Paint Calculator.',
      contact: 'GET IN TOUCH',
      calculator: 'Paint Calculator',
    },
  },
}

const sw: typeof en = {
  index: {
    meta: {
      title: 'Miongozo',
      description:
        'Miongozo ya kitaalamu kuhusu rangi za kinga na za baharini kutoka Clin Corp, msambazaji rasmi wa Hempel nchini Kenya.',
    },
    eyebrow: 'Miongozo ya Kitaalamu',
    title: 'Miongozo',
    intro:
      'Marejeo kuhusu mifumo ya rangi za Hempel, uteuzi wa vipimo na upakaji — yaliyotokana na nyaraka za kitaalamu za Clin Corp.',
    readGuide: 'Soma Mwongozo',
    insights: 'Maarifa',
    blogHeading: 'Blogu na Makala',
    viewAll: 'Tazama zote',
    noPosts: 'Ushauri wa vitendo kuhusu rangi, kuzuia kutu na upakaji — machapisho ya kwanza yanakuja hivi karibuni.',
  },
  marine: {
    meta: {
      title: 'Mwongozo wa Mifumo ya Rangi za Baharini',
      description:
        'Mifumo ya rangi za Hempel inayopendekezwa kwa kila sehemu ya meli — kuanzia ubavu wa juu hadi vyumba vya mizigo — pamoja na teknolojia ya Hempel ya rangi ya kuzuia viumbe vya baharini (antifouling).',
    },
    allGuides: 'Miongozo Yote',
    eyebrow: 'Mwongozo · Baharini',
    title: 'Mifumo ya Rangi za Baharini',
    intro:
      'Kila sehemu ya meli huhitaji mfumo wake wa rangi. Huu ndio mfumo wa Hempel unaopendekezwa na Clin Corp kwa kila eneo — rangi ya kuzuia kutu, rangi ya kuunganisha (tiecoat) na rangi ya juu (topcoat) — pamoja na mambo yanayoamua uchaguzi kati yake.',
    areas: {
      eyebrow: 'Eneo kwa Eneo',
      heading: 'Kuchagua Mfumo kwa Kila Sehemu',
      imageAlt: (area: string) => `Mchoro wa meli unaoonyesha sehemu ya ${area}`,
    },
    tanks: {
      eyebrow: 'Matangi na Vyumba',
      heading: 'Mifumo ya Matangi kwa Muhtasari',
      imageAlt:
        'Mchoro wa meli unaoonyesha mahali yalipo matangi ya maji safi, ya ballast, ya grey water, chumba cha injini na matangi ya samaki',
    },
    cargo: {
      eyebrow: 'Kwa Aina ya Meli',
      heading: 'Mifumo ya Vyumba vya Mizigo',
      intro:
        'Mfumo sahihi wa chumba cha mizigo hutegemea kile meli inachobeba sawa na muundo wa meli yenyewe — ustahimilivu dhidi ya kemikali, dhidi ya mikwaruzo na utendaji katika halijoto ya chini vyote huelekeza kwenye bidhaa tofauti.',
      imageAlt: 'Mchoro wa ndani unaoonyesha mahali vilipo vyumba vya mizigo kwa kila aina ya meli',
      footnote:
        'Pia zingatia muda wa kukauka, muda wa kukomaa (curing) na muda hadi mzigo wa kwanza unapobainisha mfumo wa chumba cha mizigo.',
    },
    antifouling: {
      eyebrow: 'Kwa Kina',
      heading: 'Ndani ya Teknolojia ya Antifouling',
      intro:
        'Si kila kiuatilifu (biocide) hupambana na aina zote za viumbe vya baharini kwa ufanisi sawa. Rangi bora ya antifouling huchanganya viuatilifu ili kupunguza kiwango kinachohitajika juu ya uso ili ubaki safi.',
      foulingType: 'Aina ya Viumbe',
      highEffect: 'Athari Kubwa',
      mediumEffect: 'Athari ya Wastani',
      natTitle: 'NAT — Teknolojia ya Nano Acrylate',
      natBody:
        'Vidonge vidogo sana (nanocapsules) vilivyoundwa kwa polima mbili za akriliki — ganda linalofukuza maji linalodhibiti upenyaji wa maji, na kiini kinachovuta maji kinachoyeyuka kinapogusana na maji ya bahari, na hivyo kuachilia kiuatilifu kwa njia iliyodhibitiwa.',
      natImageAlt: 'Mchoro unaoonyesha jinsi kidonge cha NAT kinavyoyeyuka — ganda huvunjika na kuachilia kiuatilifu',
      rosinTitle: 'Rosin',
      rosinBody:
        'Maji ya bahari huyeyusha kiunganishi cha rosin, na kuachilia kiuatilifu kinapovuja. Tabaka lililovuja ni polima dhaifu isiyoyeyuka; zinc carboxylate hulifanya tabaka hilo libaki jembamba na hudhibiti kasi ya kuachilia kiuatilifu.',
      rosinImageAlt: 'Mchoro unaoonyesha tabaka lililovuja la rosin likijitokeza kati ya maji ya bahari na rangi',
      featured: 'Bidhaa Maalum',
      globicTitle: "Hempel's Globic 9000",
      globicPoints: [
        'Mojawapo ya rangi bora za Hempel za antifouling za aina ya SPC',
        'Teknolojia ya nano acrylate inayoyeyuka kwa maji',
        'Inadumu hadi miezi 90',
        'Rangi iliyoimarishwa kwa nyuzi ndogo (microfibre)',
        'Inafaa ratiba mbalimbali za safari',
        'Maeneo machache yanahitaji kusafishwa kikamilifu kwa blasting kwenye gati kavu',
      ],
      globicNote:
        'Nyuzi ndogo huimarisha nguvu ya rangi, hivyo kupunguza kupasuka na kubanduka — na kwa hiyo kupunguza gharama za kupeleka meli kwenye gati kavu (drydock) katika maisha ya rangi.',
      globicImageAlt: "Mpakaji akinyunyiza rangi ya antifouling ya Hempel's Globic 9000 kwenye sehemu ya chini ya meli",
      withFibresAlt: 'Picha ya karibu ya uso wa rangi ulioimarishwa kwa nyuzi ndogo',
      withoutFibresAlt: 'Picha ya karibu ya uso wa rangi uliopasuka na kubanduka bila nyuzi ndogo',
      ladderHeading: 'Bidhaa za Antifouling, kwa Muda wa Huduma',
    },
    cta: {
      headingLead: 'Uko Tayari Kubainisha ',
      headingAccent: 'Mfumo Wako?',
      body: 'Zungumza na timu yetu kuhusu meli yako, au jipigie hesabu mwenyewe kwa Kikokotoo cha Rangi.',
      contact: 'WASILIANA NASI',
      calculator: 'Kikokotoo cha Rangi',
    },
  },
}

export const guidesPage = { en, sw }
