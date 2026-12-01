// Home page strings: hero, carousel, pillars strip, about teaser, managing
// director teaser, expertise (also used by other pages), solutions.

const en = {
  hero: {
    eyebrow: 'Authorized Hempel Distributor · East Africa',
    subtextLine1: "Kenya's leading distributor of Hempel Industrial & Marine Coatings.",
    subtextLine2: 'Protecting infrastructure, vessels, and assets across East Africa since 2024.',
    ourProducts: 'OUR PRODUCTS',
    getQuote: 'GET A QUOTE',
    marketShare: 'Market Share',
    projectsDone: 'Projects Done',
    official: 'Official',
    hempelPartner: 'Hempel Partner',
    badgeAlt: 'Hempel — Authorised Distributor, trusted since 1915',
    scroll: 'Scroll',
  },
  carousel: {
    playNext: (n: number, total: number) => `Play next clip, ${n} of ${total}`,
    goTo: (n: number) => `Go to clip ${n}`,
    next: 'Next',
  },
  pillars: [
    { title: 'Premium Quality', body: 'World-class coating solutions you can trust.' },
    { title: 'Expert Team', body: 'Experienced professionals delivering the right solution.' },
    { title: 'Reliable Delivery', body: 'On time, every time, across East Africa.' },
    { title: 'Sustainable Future', body: 'Committing to safety, quality & the environment.' },
    { title: 'Based in Nairobi', body: 'Proudly serving Kenya and East Africa.' },
  ],
  about: {
    overline: 'WHO WE ARE',
    headingLine1: 'Built on Expertise.',
    headingLine2: 'Driven by Results.',
    bodyBefore:
      "Clin Corp is Kenya's Authorized Distributor for Hempel Industrial and Marine Coatings, proudly serving East Africa from Nairobi since 2024. In under two years, we have captured ",
    bodyStrong: '37% market share',
    bodyAfter:
      ' across the region — built on a foundation of uncompromising quality, deep technical knowledge, and client-first service.',
    badges: ['Authorized Hempel Distributor', '37% Market Share', 'East Africa Coverage'],
    learnMore: 'Learn About Us',
    imageAlt: 'Clin Corp — Authorised Hempel Distributor',
  },
  director: {
    imageAlt: 'Clinton Ochieng, Managing Director of Clin Corp Limited, beside a Hempel paint pail',
    overline: 'Leadership',
    headingBefore: 'Meet Our ',
    headingHighlight: 'Managing Director.',
    body:
      'Clin Corp Limited is led by Clinton Ochieng, an accomplished business leader with extensive experience in industrial and marine protective coatings, infrastructure projects, and strategic business development. Under his leadership, Clin Corp has become the authorized distributor of Hempel Industrial and Marine Coatings in Kenya while delivering world-class coating solutions across East Africa.',
    readProfile: 'Read His Profile',
  },
  expertise: {
    overline: 'WHAT WE DO',
    headingLine1: 'Expertise Built',
    headingLine2: 'on Results.',
    cards: [
      {
        heading: 'Marine Coatings',
        body: 'Specialising in anti-fouling, hull protection, and topside finishes, our marine coatings expertise keeps vessels performing at their peak in East African waters. We supply and support shipyards, vessel operators, and port facilities across the region.',
        label: 'View Marine Products',
      },
      {
        heading: 'Industrial Coatings',
        body: "From protective coatings for heavy machinery to anti-corrosion solutions for critical infrastructure, we deliver Hempel's world-class industrial product range across Kenya and East Africa. Our expert team ensures every application meets global performance standards.",
        label: 'View Industrial Products',
      },
    ],
    missionOverline: 'OUR MISSION',
    missionBefore: "To be East Africa's most trusted coatings partner — delivering superior ",
    missionBlue: 'Hempel products',
    missionMiddle: ', technical expertise, and ',
    missionGold: 'unmatched client service',
    missionAfter: ', every time.',
  },
  solutions: {
    overline: 'WHAT WE OFFER',
    headingBefore: 'Our ',
    headingHighlight: 'Solutions.',
    intro: 'A complete range of high performance coatings and tailored solutions for every industry.',
    items: [
      { title: 'Marine Coatings', body: 'Advanced coating systems for hull, deck, cargo, ballast tanks and marine structures.' },
      { title: 'Industrial Coatings', body: 'Protective solutions for steel structures, tanks, pipelines, equipment and machinery.' },
      { title: 'Protective Solutions', body: 'High performance coatings for long term protection in the most demanding environments.' },
      {
        title: 'Technical Support',
        body: 'Expert technical advisory, specification support, site visits and after-sales service you can rely on.',
      },
    ],
    aboutUs: 'ABOUT US',
    viewProducts: 'View Products',
  },
}

const sw: typeof en = {
  hero: {
    eyebrow: 'Msambazaji Rasmi wa Hempel · Afrika Mashariki',
    subtextLine1: 'Msambazaji mkuu nchini Kenya wa rangi za Hempel za viwandani na za baharini.',
    subtextLine2: 'Tukilinda miundombinu, meli na mali kote Afrika Mashariki tangu 2024.',
    ourProducts: 'BIDHAA ZETU',
    getQuote: 'PATA NUKUU YA BEI',
    marketShare: 'Sehemu ya Soko',
    projectsDone: 'Miradi Iliyokamilika',
    official: 'Rasmi',
    hempelPartner: 'Mshirika wa Hempel',
    badgeAlt: 'Hempel — Msambazaji Rasmi, inayoaminika tangu 1915',
    scroll: 'Sogeza',
  },
  carousel: {
    playNext: (n: number, total: number) => `Cheza video inayofuata, ${n} kati ya ${total}`,
    goTo: (n: number) => `Nenda kwenye video ya ${n}`,
    next: 'Ifuatayo',
  },
  pillars: [
    { title: 'Ubora wa Hali ya Juu', body: 'Suluhisho za rangi za kiwango cha kimataifa unazoweza kuamini.' },
    { title: 'Timu ya Wataalamu', body: 'Wataalamu wenye uzoefu wanaotoa suluhisho sahihi.' },
    { title: 'Usambazaji wa Uhakika', body: 'Kwa wakati, kila wakati, kote Afrika Mashariki.' },
    { title: 'Mustakabali Endelevu', body: 'Tumejitolea kwa usalama, ubora na mazingira.' },
    { title: 'Tuko Nairobi', body: 'Tunajivunia kuhudumia Kenya na Afrika Mashariki.' },
  ],
  about: {
    overline: 'SISI NI NANI',
    headingLine1: 'Tumejengwa kwa Utaalamu.',
    headingLine2: 'Tunaongozwa na Matokeo.',
    bodyBefore:
      'Clin Corp ni Msambazaji Rasmi nchini Kenya wa rangi za Hempel za viwandani na za baharini, tukihudumia Afrika Mashariki kwa fahari kutoka Nairobi tangu 2024. Ndani ya chini ya miaka miwili, tumepata ',
    bodyStrong: 'asilimia 37 ya soko',
    bodyAfter:
      ' katika kanda hii — kwa msingi wa ubora usio na maafikiano, ujuzi wa kina wa kiufundi, na huduma inayomtanguliza mteja.',
    badges: ['Msambazaji Rasmi wa Hempel', '37% ya Soko', 'Huduma Afrika Mashariki'],
    learnMore: 'Fahamu Zaidi Kutuhusu',
    imageAlt: 'Clin Corp — Msambazaji Rasmi wa Hempel',
  },
  director: {
    imageAlt: 'Clinton Ochieng, Mkurugenzi Mtendaji wa Clin Corp Limited, kando ya ndoo ya rangi ya Hempel',
    overline: 'Uongozi',
    headingBefore: 'Mfahamu ',
    headingHighlight: 'Mkurugenzi Mtendaji Wetu.',
    body:
      'Clin Corp Limited inaongozwa na Clinton Ochieng, kiongozi mahiri wa biashara mwenye uzoefu mpana katika rangi za kinga za viwandani na za baharini, miradi ya miundombinu, na ukuzaji wa biashara kimkakati. Chini ya uongozi wake, Clin Corp imekuwa msambazaji rasmi wa rangi za Hempel za viwandani na za baharini nchini Kenya, huku ikitoa suluhisho za rangi za kiwango cha kimataifa kote Afrika Mashariki.',
    readProfile: 'Soma Wasifu Wake',
  },
  expertise: {
    overline: 'TUNACHOFANYA',
    headingLine1: 'Utaalamu Uliojengwa',
    headingLine2: 'kwa Matokeo.',
    cards: [
      {
        heading: 'Rangi za Baharini',
        body: 'Tukibobea katika rangi ya kuzuia viumbe vya baharini (antifouling), kinga ya sehemu ya chini ya meli (hull), na rangi za sehemu za juu za meli, utaalamu wetu huziwezesha meli kufanya kazi kwa ubora wa juu kabisa katika maji ya Afrika Mashariki. Tunasambaza na kusaidia viwanja vya kujenga meli, waendeshaji wa meli na bandari kote kanda hii.',
        label: 'Tazama Bidhaa za Baharini',
      },
      {
        heading: 'Rangi za Viwandani',
        body: 'Kuanzia rangi za kinga kwa mashine nzito hadi rangi ya kuzuia kutu kwa miundombinu muhimu, tunasambaza bidhaa za viwandani za Hempel za kiwango cha kimataifa kote Kenya na Afrika Mashariki. Timu yetu ya wataalamu huhakikisha kila upakaji unafikia viwango vya kimataifa vya utendaji.',
        label: 'Tazama Bidhaa za Viwandani',
      },
    ],
    missionOverline: 'DHAMIRA YETU',
    missionBefore: 'Kuwa mshirika wa rangi anayeaminika zaidi Afrika Mashariki — tukitoa ',
    missionBlue: 'bidhaa bora za Hempel',
    missionMiddle: ', utaalamu wa kiufundi, na ',
    missionGold: 'huduma kwa wateja isiyo na kifani',
    missionAfter: ', kila wakati.',
  },
  solutions: {
    overline: 'TUNACHOTOA',
    headingBefore: 'Suluhisho ',
    headingHighlight: 'Zetu.',
    intro: 'Aina kamili ya rangi za utendaji wa hali ya juu na suluhisho zilizoandaliwa kwa kila sekta.',
    items: [
      {
        title: 'Rangi za Baharini',
        body: 'Mifumo ya kisasa ya rangi kwa sehemu ya chini ya meli, sitaha, shehena, matangi ya ballast na miundo ya baharini.',
      },
      {
        title: 'Rangi za Viwandani',
        body: 'Suluhisho za kinga kwa miundo ya chuma, matangi, mabomba, vifaa na mashine.',
      },
      {
        title: 'Suluhisho za Kinga',
        body: 'Rangi za utendaji wa hali ya juu kwa kinga ya muda mrefu katika mazingira magumu zaidi.',
      },
      {
        title: 'Msaada wa Kiufundi',
        body: 'Ushauri wa kitaalamu wa kiufundi, msaada wa vipimo (specification), kutembelea maeneo ya kazi na huduma ya baada ya mauzo unayoweza kutegemea.',
      },
    ],
    aboutUs: 'KUHUSU SISI',
    viewProducts: 'Tazama Bidhaa',
  },
}

export const home = { en, sw }
