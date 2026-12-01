// About page (/about) and the Team section it renders.
// Non-text fields (icons, colours, images, hrefs) stay in the components and
// are zipped with these arrays by index.

const en = {
  meta: {
    title: 'About Us',
    description:
      'Clin Corp Limited — a leading provider of high performance protective coatings and industrial solutions in East Africa. Authorised distributor of Hempel products.',
  },
  hero: {
    eyebrow: 'About Clin Corp · East Africa',
    line1: 'Protecting Assets.',
    line2Accent: 'Delivering',
    line2Rest: ' Excellence.',
    line3: 'Building the Future.',
    lead: 'Your trusted partner in protective coatings & solutions across East Africa.',
    imageAlt: 'Ship hull coating at dry dock',
  },
  whoWeAre: {
    eyebrow: 'WHO WE ARE',
    titleLine1: "East Africa's Leading",
    titleAccent: 'Coatings Partner.',
    body: 'Clin Corp Limited is a leading provider of high performance protective coatings and industrial solutions in East Africa. As the authorised distributor of HEMPEL products, we deliver world-class coatings, technical expertise and reliable service that protect assets, extend life and enhance performance.',
    statements: [
      { label: 'Our Mission', text: "To deliver innovative coating solutions and exceptional service that protect our clients' assets and create value." },
      { label: 'Our Vision', text: 'To be the most trusted partner in protective coatings and solutions in East Africa.' },
      { label: 'Our Purpose', text: 'Protecting today, improving tomorrow and building a better future.' },
    ],
  },
  /** Labels for the four stat tiles (values/colours live in the page). */
  stats: ['East Africa Market Share', 'Years Operating', 'Regional Coverage', 'Hempel Authorized'],
  /** Labels for the four pillars strip items (icons live in the page). */
  pillars: ['Quality Products', 'Technical Expertise', 'Reliable Delivery', 'Lasting Protection'],
  principal: {
    eyebrow: 'OUR PRINCIPAL',
    titleStart: 'Powered by ',
    titleAccent: 'Hempel.',
    body: "We proudly distribute the full range of HEMPEL high performance coatings and systems — trusted since 1915. Our authorization means every product is genuine, certified, and backed by Hempel's global technical support network.",
    ranges: [
      'Marine Coatings',
      'Protective Coatings',
      'Industrial Coatings',
      'Flooring Solutions',
      'Passive Fire Protection',
      'Yacht Coatings',
      'Thinners & Ancillaries',
    ],
    productsCta: 'Hempel Products',
    globalCta: 'Hempel Global',
    badgeAlt: 'Official Hempel Authorized Distributor',
    badgeCaption: 'Authorised Distributor · Trusted Since 1915',
  },
  whyUs: {
    eyebrow: 'WHY CHOOSE US',
    titleStart: 'The Clin Corp ',
    titleAccent: 'Promise.',
    body: 'Quality products. Technical expertise. Reliable delivery. Lasting protection. That is the Clin Corp promise.',
    items: [
      'Authorised HEMPEL Distributor',
      'World-class Quality Products',
      'Experienced & Certified Team',
      'Reliable Supply & Delivery',
      'Customer-Focused Service',
    ],
  },
  values: {
    eyebrow: 'OUR VALUES',
    titleStart: 'What We ',
    titleAccent: 'Stand For.',
    items: [
      { title: 'Integrity', body: 'We conduct our business with honesty, transparency and professionalism.' },
      { title: 'Quality', body: 'We are committed to delivering the highest quality in everything we do.' },
      { title: 'Safety', body: 'We promote a safety-first culture in all our operations.' },
      { title: 'Innovation', body: 'We embrace innovation to provide better solutions for our clients.' },
      { title: 'Teamwork', body: 'We believe in the power of partnership and working together for success.' },
    ],
  },
  partners: {
    eyebrow: 'TRUSTED BY',
    titleStart: 'Our Valued Customers ',
    titleAccent: '& Partners.',
  },
  contactStrip: {
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    authorized: 'Authorized',
    authorizedValue: 'Hempel Distributor · East Africa',
  },
  cta: {
    eyebrow: 'WORK WITH US',
    titleStart: 'Ready to Work ',
    titleAccent: 'With Us?',
    body: 'Talk to our team about your coating requirements and get a tailored solution for your project.',
    button: 'GET IN TOUCH',
  },
  team: {
    eyebrow: 'THE PEOPLE',
    titleStart: 'The Clin Corp ',
    titleAccent: 'Team.',
    lead: "Experienced leaders driving East Africa's coatings industry forward.",
    viewProfile: 'View Profile',
    /** `{name}` is replaced with the member's name. */
    linkedinLabel: '{name} on LinkedIn',
    /** Role + bio per member, in the same order as the team array in Team.tsx. */
    members: [
      {
        role: 'Founder & CEO',
        bio: 'Clin Corp Limited is led by Clinton Ochieng, an accomplished business leader with extensive experience in industrial and marine protective coatings, infrastructure projects, and strategic business development. Under his leadership, Clin Corp has become the authorized distributor of Hempel Industrial and Marine Coatings in Kenya while delivering world-class coating solutions across East Africa.',
      },
      {
        role: 'Social Media Manager',
        bio: "Robbins drives operational excellence across Clin Corp's distribution network, ensuring products reach clients on time and at the highest standard. His technical expertise in coatings applications and logistics management is the backbone behind every successful project delivery across East Africa.",
      },
    ],
  },
}

const sw: typeof en = {
  meta: {
    title: 'Kuhusu Sisi',
    description:
      'Clin Corp Limited — mtoaji mkuu wa rangi za kinga zenye utendaji wa hali ya juu na suluhisho za viwandani katika Afrika Mashariki. Msambazaji rasmi wa bidhaa za Hempel.',
  },
  hero: {
    eyebrow: 'Kuhusu Clin Corp · Afrika Mashariki',
    line1: 'Tunalinda Mali.',
    line2Accent: 'Tunatoa',
    line2Rest: ' Ubora.',
    line3: 'Tunajenga Mustakabali.',
    lead: 'Mshirika wako unayemwamini katika rangi za kinga na suluhisho kote Afrika Mashariki.',
    imageAlt: 'Upakaji rangi wa sehemu ya chini ya meli kwenye gati kavu',
  },
  whoWeAre: {
    eyebrow: 'SISI NI NANI',
    titleLine1: 'Mshirika Mkuu wa Rangi',
    titleAccent: 'Afrika Mashariki.',
    body: 'Clin Corp Limited ni mtoaji mkuu wa rangi za kinga zenye utendaji wa hali ya juu na suluhisho za viwandani katika Afrika Mashariki. Kama msambazaji rasmi wa bidhaa za HEMPEL, tunatoa rangi za kiwango cha kimataifa, utaalamu wa kiufundi na huduma ya kuaminika inayolinda mali, kurefusha maisha yake na kuboresha utendaji.',
    statements: [
      { label: 'Dhamira Yetu', text: 'Kutoa suluhisho bunifu za rangi na huduma bora kabisa zinazolinda mali za wateja wetu na kuongeza thamani.' },
      { label: 'Maono Yetu', text: 'Kuwa mshirika anayeaminika zaidi katika rangi za kinga na suluhisho Afrika Mashariki.' },
      { label: 'Lengo Letu', text: 'Kulinda leo, kuboresha kesho na kujenga mustakabali bora.' },
    ],
  },
  stats: ['Sehemu ya Soko Afrika Mashariki', 'Miaka ya Huduma', 'Huduma Kikanda', 'Idhini Kamili ya Hempel'],
  pillars: ['Bidhaa Bora', 'Utaalamu wa Kiufundi', 'Usambazaji wa Kuaminika', 'Kinga ya Kudumu'],
  principal: {
    eyebrow: 'MSHIRIKA WETU MKUU',
    titleStart: 'Tunaendeshwa na ',
    titleAccent: 'Hempel.',
    body: 'Tunajivunia kusambaza aina zote za rangi na mifumo ya HEMPEL yenye utendaji wa hali ya juu — inayoaminika tangu 1915. Idhini yetu inamaanisha kila bidhaa ni halisi, imethibitishwa, na inaungwa mkono na mtandao wa kimataifa wa msaada wa kiufundi wa Hempel.',
    ranges: [
      'Rangi za Meli',
      'Rangi za Kinga',
      'Rangi za Viwandani',
      'Suluhisho za Sakafu',
      'Kinga dhidi ya Moto (Passive Fire Protection)',
      'Rangi za Boti za Starehe (Yacht)',
      'Thinner na Bidhaa Saidizi',
    ],
    productsCta: 'Bidhaa za Hempel',
    globalCta: 'Hempel Kimataifa',
    badgeAlt: 'Msambazaji Rasmi Aliyeidhinishwa na Hempel',
    badgeCaption: 'Msambazaji Rasmi · Inaaminika Tangu 1915',
  },
  whyUs: {
    eyebrow: 'KWA NINI UTUCHAGUE',
    titleStart: 'Ahadi ya ',
    titleAccent: 'Clin Corp.',
    body: 'Bidhaa bora. Utaalamu wa kiufundi. Usambazaji wa kuaminika. Kinga ya kudumu. Hiyo ndiyo ahadi ya Clin Corp.',
    items: [
      'Msambazaji Rasmi wa HEMPEL',
      'Bidhaa za Ubora wa Kimataifa',
      'Timu yenye Uzoefu na Vyeti',
      'Ugavi na Usambazaji wa Kuaminika',
      'Huduma Inayomlenga Mteja',
    ],
  },
  values: {
    eyebrow: 'MAADILI YETU',
    titleStart: 'Kile ',
    titleAccent: 'Tunachosimamia.',
    items: [
      { title: 'Uadilifu', body: 'Tunaendesha biashara yetu kwa uaminifu, uwazi na weledi.' },
      { title: 'Ubora', body: 'Tumejitolea kutoa ubora wa hali ya juu katika kila tunachofanya.' },
      { title: 'Usalama', body: 'Tunakuza utamaduni wa kutanguliza usalama katika shughuli zetu zote.' },
      { title: 'Ubunifu', body: 'Tunakumbatia ubunifu ili kuwapa wateja wetu suluhisho bora zaidi.' },
      { title: 'Ushirikiano', body: 'Tunaamini katika nguvu ya ushirikiano na kufanya kazi pamoja ili kufanikiwa.' },
    ],
  },
  partners: {
    eyebrow: 'WANAOTUAMINI',
    titleStart: 'Wateja Wetu Tunaowathamini ',
    titleAccent: 'na Washirika.',
  },
  contactStrip: {
    address: 'Anwani',
    phone: 'Simu',
    email: 'Barua pepe',
    authorized: 'Aliyeidhinishwa',
    authorizedValue: 'Msambazaji wa Hempel · Afrika Mashariki',
  },
  cta: {
    eyebrow: 'FANYA KAZI NASI',
    titleStart: 'Uko Tayari Kufanya ',
    titleAccent: 'Kazi Nasi?',
    body: 'Zungumza na timu yetu kuhusu mahitaji yako ya rangi na upate suluhisho linalofaa mradi wako.',
    button: 'WASILIANA NASI',
  },
  team: {
    eyebrow: 'WATU WETU',
    titleStart: 'Timu ya ',
    titleAccent: 'Clin Corp.',
    lead: 'Viongozi wenye uzoefu wanaoendeleza sekta ya rangi Afrika Mashariki.',
    viewProfile: 'Tazama Wasifu',
    linkedinLabel: '{name} kwenye LinkedIn',
    members: [
      {
        role: 'Mwanzilishi na Afisa Mkuu Mtendaji',
        bio: 'Clin Corp Limited inaongozwa na Clinton Ochieng, kiongozi wa biashara aliyebobea mwenye uzoefu mpana katika rangi za kinga za viwandani na za meli, miradi ya miundombinu, na ukuzaji wa kimkakati wa biashara. Chini ya uongozi wake, Clin Corp imekuwa msambazaji rasmi wa Hempel Industrial and Marine Coatings nchini Kenya huku ikitoa suluhisho za rangi za kiwango cha kimataifa kote Afrika Mashariki.',
      },
      {
        role: 'Meneja wa Mitandao ya Kijamii',
        bio: 'Robbins anaongoza ubora wa utendaji katika mtandao wa usambazaji wa Clin Corp, akihakikisha bidhaa zinawafikia wateja kwa wakati na kwa kiwango cha juu kabisa. Utaalamu wake wa kiufundi katika upakaji rangi na usimamizi wa usafirishaji ndio nguzo ya kila mradi unaofanikiwa kote Afrika Mashariki.',
      },
    ],
  },
}

export const aboutPage = { en, sw }
