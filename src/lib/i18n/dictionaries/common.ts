// Site-wide strings: metadata defaults, navigation, language switcher, 404.
// Each dictionary exports { en, sw }; `sw` is typed against `en` so a missing
// Swahili key is a type error.

const en = {
  meta: {
    defaultTitle: 'Clin Corp | Authorized Hempel Distributor — Industrial & Marine Coatings Kenya',
    titleTemplate: '%s | Clin Corp Kenya',
    description:
      "Clin Corp is Kenya's Authorized Distributor for Hempel Industrial and Marine Coatings. Serving East Africa from Nairobi since 2024 with 37% market share. Anti-corrosion, anti-fouling, hull protection & infrastructure coatings.",
    ogTitle: 'Clin Corp — Future Today | Authorized Hempel Distributor, Kenya',
    ogDescription:
      "Kenya's Authorized Distributor for Hempel Industrial & Marine Coatings. 37% East Africa market share. Nairobi, Kenya — Est. 2024.",
    ogImageAlt: 'Clin Corp — Authorized Hempel Distributor Kenya',
    twitterTitle: 'Clin Corp | Hempel Coatings Distributor — Kenya',
    twitterDescription:
      'Authorized Hempel Industrial & Marine Coatings distributor in Kenya. 37% East Africa market share since 2024.',
  },
  nav: {
    products: 'Products',
    allProducts: 'All Products',
    paintCalculator: 'Paint Calculator',
    about: 'About',
    aboutUs: 'About Us',
    leadership: 'Leadership',
    projects: 'Projects',
    projectsTanks: 'Tanks',
    projectsDesign: 'Design',
    projectsSpecification: 'Specification',
    projectsSupplyApply: 'Supply & Apply',
    caseStories: 'Case Stories',
    guides: 'Guides',
    allGuides: 'All Guides',
    blog: 'Blogs & Articles',
    contact: 'Contact',
    getQuote: 'GET A QUOTE',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  switcher: {
    label: 'Language',
  },
  footer: {
    ctaTitle: 'Ready to protect your assets?',
    ctaBody: 'Talk to our team about the right Hempel coating system for your project.',
    ctaButton: 'GET IN TOUCH',
    tagline:
      'Authorized Distributor for Hempel Industrial and Marine Coatings across Kenya and East Africa. Quality coatings, trusted service.',
    location: 'Nairobi, Kenya · Est. 2024',
    productsHeading: 'Products',
    companyHeading: 'Company',
    contactHeading: 'Contact',
    marineCoatings: 'Marine Coatings',
    industrialCoatings: 'Industrial Coatings',
    viewAllProducts: 'View All Products',
    rights: 'All rights reserved.',
    bottomLine: 'Authorized Hempel Distributor · East Africa',
  },
  notFound: {
    title: 'Page not found',
    body: "The page you're looking for doesn't exist or has moved.",
    home: 'Back to home',
  },
}

const sw: typeof en = {
  meta: {
    defaultTitle: 'Clin Corp | Msambazaji Rasmi wa Hempel — Rangi za Viwandani na za Baharini Kenya',
    titleTemplate: '%s | Clin Corp Kenya',
    description:
      'Clin Corp ni Msambazaji Rasmi wa Kenya wa Rangi za Viwandani na za Baharini za Hempel. Tunahudumia Afrika Mashariki kutoka Nairobi tangu 2024 tukiwa na asilimia 37 ya soko. Rangi za kuzuia kutu, za kuzuia viumbe vya baharini kushikamana, za kulinda sehemu ya chini ya meli na za miundombinu.',
    ogTitle: 'Clin Corp — Future Today | Msambazaji Rasmi wa Hempel, Kenya',
    ogDescription:
      'Msambazaji Rasmi wa Kenya wa Rangi za Viwandani na za Baharini za Hempel. Asilimia 37 ya soko la Afrika Mashariki. Nairobi, Kenya — Ilianzishwa 2024.',
    ogImageAlt: 'Clin Corp — Msambazaji Rasmi wa Hempel Kenya',
    twitterTitle: 'Clin Corp | Msambazaji wa Rangi za Hempel — Kenya',
    twitterDescription:
      'Msambazaji rasmi wa rangi za viwandani na za baharini za Hempel nchini Kenya. Asilimia 37 ya soko la Afrika Mashariki tangu 2024.',
  },
  nav: {
    products: 'Bidhaa',
    allProducts: 'Bidhaa Zote',
    paintCalculator: 'Kikokotoo cha Rangi',
    about: 'Kuhusu',
    aboutUs: 'Kuhusu Sisi',
    leadership: 'Uongozi',
    projects: 'Miradi',
    projectsTanks: 'Matangi',
    projectsDesign: 'Usanifu',
    projectsSpecification: 'Uainishaji',
    projectsSupplyApply: 'Usambazaji na Upakaji',
    caseStories: 'Kazi Tulizofanya',
    guides: 'Miongozo',
    allGuides: 'Miongozo Yote',
    blog: 'Blogu na Makala',
    contact: 'Wasiliana',
    getQuote: 'OMBA BEI',
    openMenu: 'Fungua menyu',
    closeMenu: 'Funga menyu',
  },
  switcher: {
    label: 'Lugha',
  },
  footer: {
    ctaTitle: 'Uko tayari kulinda mali yako?',
    ctaBody: 'Zungumza na timu yetu kuhusu mfumo sahihi wa rangi za Hempel kwa mradi wako.',
    ctaButton: 'WASILIANA NASI',
    tagline:
      'Msambazaji Rasmi wa Rangi za Viwandani na za Baharini za Hempel kote Kenya na Afrika Mashariki. Rangi bora, huduma ya kuaminika.',
    location: 'Nairobi, Kenya · Ilianzishwa 2024',
    productsHeading: 'Bidhaa',
    companyHeading: 'Kampuni',
    contactHeading: 'Mawasiliano',
    marineCoatings: 'Rangi za Baharini',
    industrialCoatings: 'Rangi za Viwandani',
    viewAllProducts: 'Tazama Bidhaa Zote',
    rights: 'Haki zote zimehifadhiwa.',
    bottomLine: 'Msambazaji Rasmi wa Hempel · Afrika Mashariki',
  },
  notFound: {
    title: 'Ukurasa haupatikani',
    body: 'Ukurasa unaoutafuta haupo au umehamishwa.',
    home: 'Rudi mwanzo',
  },
}

export const common = { en, sw }
