// Products pages (/products, /products/[slug], /products/hempalin-enamel-52140)
// plus FeaturedProduct, QuoteButton and ProductDownloads. Product data from the
// database (names, tags, descriptions) stays English; only the UI is translated.

const en = {
  meta: {
    title: 'Products',
    description:
      "Explore Clin Corp's range of Hempel Industrial & Marine Coatings — anti-corrosion, anti-fouling, hull protection, and infrastructure coatings available in Kenya and East Africa.",
  },
  hero: {
    eyebrow: 'HEMPEL COATINGS',
    titlePre: 'Our ',
    titleHighlight: 'Products.',
    body: "Authorized distributor of Hempel's complete range of marine and industrial coatings — engineered to protect assets across East Africa.",
  },
  marine: {
    eyebrow: 'HEMPEL MARINE',
    titlePre: 'Marine ',
    titleHighlight: 'Coatings.',
    body: 'High-performance coating systems for vessels, offshore structures, and marine infrastructure — protecting hulls and assets against biofouling and corrosion.',
    empty: 'Marine products coming soon.',
  },
  industrial: {
    eyebrow: 'HEMPEL INDUSTRIAL',
    titlePre: 'Industrial ',
    titleHighlight: 'Coatings.',
    body: 'Durable coating solutions for infrastructure, manufacturing, oil & gas, and energy sectors — engineered to withstand extreme conditions and extend asset life.',
    empty: 'Industrial products coming soon.',
  },
  cta: {
    eyebrow: 'PRODUCT ADVISORY',
    titlePre: 'Need help choosing the ',
    titleHighlight: 'right product?',
    body: 'Our technical team will advise on the best coating system for your specific application and environment.',
    button: 'TALK TO OUR TEAM',
  },
  card: {
    viewProduct: 'View Product',
    enquire: 'Enquire',
  },
  category: {
    marine: 'Marine',
    industrial: 'Industrial',
    marineCoatings: 'Marine Coatings',
    industrialCoatings: 'Industrial Coatings',
  },
  detail: {
    notFoundTitle: 'Product Not Found',
    metaTitle: (name: string, isMarine: boolean) =>
      `${name} | ${isMarine ? 'Marine' : 'Industrial'} Coating`,
    metaDescription: (name: string, desc: string) => `${name} — ${desc}. Available in Kenya via Clin Corp.`,
    breadcrumbProducts: 'Products',
    noImage: 'No image',
    genuineTitle: 'Genuine Hempel Product',
    genuineBody: 'Supplied by Authorized Distributor',
    description: 'Description',
    contactTitle: 'Contact Us',
    contactBody: (name: string) =>
      `Interested in ${name}? Our technical team is ready to advise on surface preparation, application methods, and the right coating system for your specific environment.`,
    getInTouch: 'Get in Touch',
    backTo: (section: string) => `Back to ${section}`,
  },
  hempalin: {
    metaTitle: 'Hempalin Enamel 52140 | Marine Topcoat',
    metaDescription:
      'Hempalin Enamel 52140 — a glossy, general purpose alkyd topcoat forming a weather resistant coating. Resistant to salt water and mineral oil. Available in Kenya via Clin Corp.',
    tag: 'Topcoats',
    requestDataSheet: 'REQUEST DATA SHEET',
    recommendedUse: 'Recommended Use',
    descriptionBody:
      'Hempalin Enamel 52140 is a glossy, general purpose, alkyd topcoat forming a weather resistant coating. The product is flexible and resistant to salt water and spillage of mineral oil and other aliphatic hydrocarbons. Complies with EU Directive 2004/42/EC, subcategory i.',
    recommendedBody:
      'Hempalin Enamel 52140 is recommended as finishing coat for alkyd systems on exterior and interior steel and woodwork in mildly to moderately corrosive environment e.g. engine rooms including tank tops, main engines and auxiliary machinery.',
  },
  featured: {
    eyebrow: 'Featured Product',
    viewProduct: 'View Product',
    getQuote: 'Get a Quote',
    noImage: 'No image',
  },
  downloads: {
    title: 'Product Downloads',
    pds: 'Product Data Sheet',
    sds: 'Safety Data Sheet',
    ai: 'Application Instructions',
  },
  quote: {
    buttonGold: 'GET A QUOTE',
    button: 'Get a Quote',
    close: 'Close',
    successTitle: 'Quote Request Sent!',
    successPre: "We'll get back to you shortly with pricing for ",
    successPost: '.',
    eyebrow: 'Request a Quote',
    fullName: 'Full Name *',
    email: 'Email *',
    company: 'Company *',
    companyPlaceholder: 'Your company',
    phone: 'Phone',
    product: 'Product:',
    requirements: 'Requirements *',
    requirementsPlaceholder:
      'Describe your application, quantity needed, surface area, or any specific requirements…',
    errorGeneric: 'Something went wrong — please try again.',
    sending: 'Sending…',
    submit: 'Send Quote Request',
    errors: {
      fullName: 'Full name is required',
      email: 'Valid email is required',
      company: 'Company name is required',
      message: 'Please describe your requirements (min 10 chars)',
    },
  },
}

const sw: typeof en = {
  meta: {
    title: 'Bidhaa',
    description:
      'Gundua aina mbalimbali za rangi za Hempel za viwandani na baharini kutoka Clin Corp — rangi za kuzuia kutu, rangi za kuzuia viumbe vya baharini (antifouling), kinga ya sehemu ya chini ya meli, na rangi za miundombinu zinazopatikana Kenya na Afrika Mashariki.',
  },
  hero: {
    eyebrow: 'RANGI ZA HEMPEL',
    titlePre: 'Bidhaa ',
    titleHighlight: 'Zetu.',
    body: 'Msambazaji rasmi wa aina kamili za rangi za Hempel za baharini na viwandani — zilizobuniwa kulinda mali kote Afrika Mashariki.',
  },
  marine: {
    eyebrow: 'HEMPEL BAHARINI',
    titlePre: 'Rangi za ',
    titleHighlight: 'Baharini.',
    body: 'Mifumo ya rangi yenye utendaji wa hali ya juu kwa meli, miundo ya baharini (offshore) na miundombinu ya baharini — inayolinda sehemu za chini za meli na mali dhidi ya viumbe vya baharini na kutu.',
    empty: 'Bidhaa za baharini zinakuja hivi karibuni.',
  },
  industrial: {
    eyebrow: 'HEMPEL VIWANDANI',
    titlePre: 'Rangi za ',
    titleHighlight: 'Viwandani.',
    body: 'Suluhisho za rangi za kudumu kwa sekta za miundombinu, viwanda, mafuta na gesi, na nishati — zilizobuniwa kustahimili mazingira magumu na kurefusha maisha ya mali.',
    empty: 'Bidhaa za viwandani zinakuja hivi karibuni.',
  },
  cta: {
    eyebrow: 'USHAURI WA BIDHAA',
    titlePre: 'Unahitaji msaada kuchagua ',
    titleHighlight: 'bidhaa sahihi?',
    body: 'Timu yetu ya kiufundi itakushauri kuhusu mfumo bora wa rangi kwa matumizi na mazingira yako mahususi.',
    button: 'ZUNGUMZA NA TIMU YETU',
  },
  card: {
    viewProduct: 'Tazama Bidhaa',
    enquire: 'Uliza',
  },
  category: {
    marine: 'Baharini',
    industrial: 'Viwandani',
    marineCoatings: 'Rangi za Baharini',
    industrialCoatings: 'Rangi za Viwandani',
  },
  detail: {
    notFoundTitle: 'Bidhaa Haikupatikana',
    metaTitle: (name: string, isMarine: boolean) =>
      `${name} | Rangi ya ${isMarine ? 'Baharini' : 'Viwandani'}`,
    metaDescription: (name: string, desc: string) => `${name} — ${desc}. Inapatikana Kenya kupitia Clin Corp.`,
    breadcrumbProducts: 'Bidhaa',
    noImage: 'Hakuna picha',
    genuineTitle: 'Bidhaa Halisi ya Hempel',
    genuineBody: 'Inasambazwa na Msambazaji Rasmi',
    description: 'Maelezo',
    contactTitle: 'Wasiliana Nasi',
    contactBody: (name: string) =>
      `Unavutiwa na ${name}? Timu yetu ya kiufundi iko tayari kukushauri kuhusu maandalizi ya uso, njia za upakaji, na mfumo sahihi wa rangi kwa mazingira yako mahususi.`,
    getInTouch: 'Tuwasiliane',
    backTo: (section: string) => `Rudi kwenye ${section}`,
  },
  hempalin: {
    metaTitle: 'Hempalin Enamel 52140 | Rangi ya Juu ya Baharini',
    metaDescription:
      "Hempalin Enamel 52140 — rangi ya juu (topcoat) ya alkyd inayong'aa, ya matumizi ya jumla, inayostahimili hali ya hewa. Inastahimili maji ya chumvi na mafuta ya madini. Inapatikana Kenya kupitia Clin Corp.",
    tag: 'Rangi za Juu',
    requestDataSheet: 'OMBA KARATASI YA DATA',
    recommendedUse: 'Matumizi Yanayopendekezwa',
    descriptionBody:
      "Hempalin Enamel 52140 ni rangi ya juu (topcoat) ya alkyd inayong'aa, ya matumizi ya jumla, inayounda tabaka linalostahimili hali ya hewa. Bidhaa hii inanyumbulika na inastahimili maji ya chumvi pamoja na kumwagikiwa na mafuta ya madini na hidrokaboni nyingine za alifatiki. Inatii Maagizo ya EU 2004/42/EC, kategoria ndogo i.",
    recommendedBody:
      'Hempalin Enamel 52140 inapendekezwa kama tabaka la mwisho kwa mifumo ya alkyd kwenye chuma na mbao za nje na za ndani katika mazingira yenye kutu ya kiwango cha chini hadi cha wastani, k.m. vyumba vya injini ikiwemo sehemu za juu za matangi, injini kuu na mitambo saidizi.',
  },
  featured: {
    eyebrow: 'Bidhaa Maalum',
    viewProduct: 'Tazama Bidhaa',
    getQuote: 'Pata Nukuu ya Bei',
    noImage: 'Hakuna picha',
  },
  downloads: {
    title: 'Nyaraka za Bidhaa',
    pds: 'Karatasi ya Data ya Bidhaa',
    sds: 'Karatasi ya Data ya Usalama',
    ai: 'Maelekezo ya Upakaji',
  },
  quote: {
    buttonGold: 'PATA NUKUU YA BEI',
    button: 'Pata Nukuu ya Bei',
    close: 'Funga',
    successTitle: 'Ombi la Nukuu Limetumwa!',
    successPre: 'Tutawasiliana nawe hivi karibuni na bei ya ',
    successPost: '.',
    eyebrow: 'Omba Nukuu ya Bei',
    fullName: 'Jina Kamili *',
    email: 'Barua Pepe *',
    company: 'Kampuni *',
    companyPlaceholder: 'Kampuni yako',
    phone: 'Simu',
    product: 'Bidhaa:',
    requirements: 'Mahitaji *',
    requirementsPlaceholder:
      'Eleza matumizi yako, kiasi unachohitaji, eneo la kupaka, au mahitaji mengine yoyote mahususi…',
    errorGeneric: 'Hitilafu imetokea — tafadhali jaribu tena.',
    sending: 'Inatuma…',
    submit: 'Tuma Ombi la Nukuu',
    errors: {
      fullName: 'Jina kamili linahitajika',
      email: 'Barua pepe sahihi inahitajika',
      company: 'Jina la kampuni linahitajika',
      message: 'Tafadhali eleza mahitaji yako (angalau herufi 10)',
    },
  },
}

export const productsPage = { en, sw }
