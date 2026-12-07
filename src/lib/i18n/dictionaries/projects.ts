// Projects page (/projects): four service areas, each an anchored subsection.
// Section ids/anchors, icons and images live in the page component; text here.

export type ProjectSectionKey = 'tanks' | 'design' | 'specification' | 'supplyApply'

type Point = { title: string; body: string }
type Section = {
  navLabel: string
  eyebrow: string
  title: string
  intro: string
  points: Point[]
}

const en = {
  meta: {
    title: 'Projects',
    description:
      'Clin Corp projects across Kenya and East Africa: tank coatings, coating system design, specifications, and supply and application of Hempel protective and marine coatings.',
  },
  header: {
    eyebrow: 'WHAT WE DELIVER',
    titleLead: 'Our ',
    titleAccent: 'Projects.',
    intro:
      'From the first site survey to the final coat, Clin Corp supports asset owners, contractors and shipyards through every stage of a coating project, backed by Hempel systems and technical expertise.',
    jumpTo: 'Jump to',
  },
  sections: {
    tanks: {
      navLabel: 'Tanks',
      eyebrow: '01 · TANKS',
      title: 'Tank Coating Projects',
      intro:
        'Storage tanks face some of the harshest conditions a coating can meet: constant immersion, aggressive contents and difficult access. We help select and deliver tank linings that protect the steel and keep the stored product clean.',
      points: [
        { title: 'Water storage tanks', body: 'Linings for potable and process water tanks, chosen for long immersion life and the right approvals.' },
        { title: 'Fuel and oil tanks', body: 'Chemical-resistant epoxy and phenolic epoxy linings for fuel terminals, depots and industrial storage.' },
        { title: 'Marine tanks', body: 'Ballast, cargo and fresh-water tank systems for vessels, matched to what each tank holds.' },
        { title: 'External tank protection', body: 'Anti-corrosion and topcoat systems for tank shells and roofs exposed to sun, salt and humidity.' },
      ],
    },
    design: {
      navLabel: 'Design',
      eyebrow: '02 · DESIGN',
      title: 'Coating System Design',
      intro:
        'The right coating system starts with the environment, not the product list. We assess where the structure is and how long it must last, then design a system that balances protection, application time and life-cycle cost.',
      points: [
        { title: 'Environment assessment', body: 'Corrosivity category (ISO 12944, C2 to CX and immersion), temperature, chemicals and abrasion on site.' },
        { title: 'System selection', body: 'Primer, intermediate and topcoat chosen from the Hempel range for the target durability.' },
        { title: 'Life-cycle thinking', body: 'Options compared on maintenance intervals and total cost, not just the price per litre.' },
        { title: 'Quantity estimates', body: 'Coverage, litres and cost per coat worked out up front, using the same method as our Paint Calculator.' },
      ],
    },
    specification: {
      navLabel: 'Specification',
      eyebrow: '03 · SPECIFICATION',
      title: 'Coating Specifications',
      intro:
        'A clear specification is what turns a good system design into a good result on site. We prepare written specifications that contractors can price, apply and inspect against.',
      points: [
        { title: 'Surface preparation', body: 'Cleanliness and profile standards such as ISO 8501-1 Sa 2½, with the methods to reach them.' },
        { title: 'Products and film thickness', body: 'Each coat by product, colour, dry film thickness and overcoating interval.' },
        { title: 'Application conditions', body: 'Temperature, humidity and dew-point limits, mixing, thinning and application methods.' },
        { title: 'Inspection and test plan', body: 'Hold points, DFT readings, adhesion and holiday testing, and the records to keep.' },
      ],
    },
    supplyApply: {
      navLabel: 'Supply & Apply',
      eyebrow: '04 · SUPPLY & APPLY',
      title: 'Supply and Application',
      intro:
        'We supply genuine Hempel coatings and see them through to application, so the system that was specified is the system that goes on the steel.',
      points: [
        { title: 'Genuine Hempel supply', body: 'Authorized distribution from Nairobi, with product data and safety data sheets for every batch.' },
        { title: 'Surface preparation and application', body: 'Blasting and spray application carried out to the specification and the product data sheets.' },
        { title: 'Technical support on site', body: 'Our team on site to check conditions, mixing and film build as the work progresses.' },
        { title: 'Inspection and handover', body: 'Final inspection against the specification, with documented results at handover.' },
      ],
    },
  } satisfies Record<ProjectSectionKey, Section>,
  gallery: {
    imagesLabel: (title: string) => `${title} — project photos`,
  },
  cta: {
    eyebrow: 'START YOUR PROJECT',
    titleLead: 'Planning a coating ',
    titleAccent: 'project?',
    body: 'Tell us about your tanks, structures or vessels. We will help you design, specify and deliver the right Hempel system.',
    button: 'Talk to our team',
    secondary: 'Estimate paint quantities',
  },
}

const sw: typeof en = {
  meta: {
    title: 'Miradi',
    description:
      'Miradi ya Clin Corp kote Kenya na Afrika Mashariki: rangi za matangi, usanifu wa mifumo ya rangi, uainishaji (specifications), pamoja na usambazaji na upakaji wa rangi za kinga na za baharini za Hempel.',
  },
  header: {
    eyebrow: 'TUNACHOTEKELEZA',
    titleLead: 'Miradi ',
    titleAccent: 'Yetu.',
    intro:
      'Kuanzia ukaguzi wa kwanza wa eneo hadi tabaka la mwisho, Clin Corp huwasaidia wamiliki wa mali, wakandarasi na karakana za meli katika kila hatua ya mradi wa rangi, kwa mifumo ya Hempel na utaalamu wa kiufundi.',
    jumpTo: 'Nenda kwa',
  },
  sections: {
    tanks: {
      navLabel: 'Matangi',
      eyebrow: '01 · MATANGI',
      title: 'Miradi ya Rangi za Matangi',
      intro:
        'Matangi ya kuhifadhia hukabiliwa na mazingira magumu zaidi kwa rangi: kuzama ndani ya kimiminika muda wote, vitu vikali vilivyohifadhiwa na ugumu wa kufikia sehemu zote. Tunasaidia kuchagua na kutekeleza rangi za ndani ya matangi zinazolinda chuma na kuweka bidhaa iliyohifadhiwa safi.',
      points: [
        { title: 'Matangi ya maji', body: 'Rangi za ndani ya matangi ya maji ya kunywa na ya matumizi ya viwandani, zilizochaguliwa kwa kudumu muda mrefu na kuwa na idhini zinazofaa.' },
        { title: 'Matangi ya mafuta', body: 'Rangi za epoxy na phenolic epoxy zinazostahimili kemikali kwa vituo vya mafuta, maghala na hifadhi za viwandani.' },
        { title: 'Matangi ya meli', body: 'Mifumo ya rangi kwa matangi ya ballast, ya mizigo na ya maji safi ya meli, kulingana na kinachohifadhiwa katika kila tangi.' },
        { title: 'Ulinzi wa nje wa matangi', body: 'Mifumo ya kuzuia kutu na rangi za juu kwa kuta na paa za matangi zilizo wazi kwa jua, chumvi na unyevu.' },
      ],
    },
    design: {
      navLabel: 'Usanifu',
      eyebrow: '02 · USANIFU',
      title: 'Usanifu wa Mfumo wa Rangi',
      intro:
        'Mfumo sahihi wa rangi huanza na mazingira, si orodha ya bidhaa. Tunatathmini mahali muundo ulipo na muda unaopaswa kudumu, kisha tunasanifu mfumo unaosawazisha ulinzi, muda wa upakaji na gharama ya maisha yote ya mali.',
      points: [
        { title: 'Tathmini ya mazingira', body: 'Kiwango cha ukali wa kutu (ISO 12944, C2 hadi CX na kuzama majini), joto, kemikali na msuguano katika eneo husika.' },
        { title: 'Uchaguzi wa mfumo', body: 'Rangi ya msingi (primer), ya kati na ya juu huchaguliwa kutoka bidhaa za Hempel kulingana na muda wa kudumu unaolengwa.' },
        { title: 'Gharama ya muda mrefu', body: 'Njia mbadala hulinganishwa kwa vipindi vya matengenezo na gharama jumla, si bei ya lita pekee.' },
        { title: 'Makadirio ya kiasi', body: 'Ufunikaji, lita na gharama kwa kila tabaka hukokotolewa mapema, kwa njia ileile ya Kikokotoo chetu cha Rangi.' },
      ],
    },
    specification: {
      navLabel: 'Uainishaji',
      eyebrow: '03 · UAINISHAJI',
      title: 'Uainishaji wa Rangi (Specifications)',
      intro:
        'Uainishaji ulio wazi ndio hugeuza usanifu mzuri wa mfumo kuwa matokeo mazuri kazini. Tunaandaa maelezo ya maandishi ambayo wakandarasi wanaweza kuyatumia kutoa bei, kupaka na kukagua kazi.',
      points: [
        { title: 'Maandalizi ya uso', body: 'Viwango vya usafi na ukwaru wa uso kama ISO 8501-1 Sa 2½, pamoja na njia za kuvifikia.' },
        { title: 'Bidhaa na unene wa rangi', body: 'Kila tabaka kwa bidhaa, rangi, unene wa rangi kavu (DFT) na muda kati ya tabaka.' },
        { title: 'Masharti ya upakaji', body: 'Viwango vya joto, unyevu na kiwango cha umande, uchanganyaji, upunguzaji na njia za kupaka.' },
        { title: 'Mpango wa ukaguzi na majaribio', body: 'Hatua za ukaguzi, vipimo vya DFT, majaribio ya kushikamana na ya mianya (holiday testing), na kumbukumbu za kuhifadhi.' },
      ],
    },
    supplyApply: {
      navLabel: 'Usambazaji na Upakaji',
      eyebrow: '04 · USAMBAZAJI NA UPAKAJI',
      title: 'Usambazaji na Upakaji',
      intro:
        'Tunasambaza rangi halisi za Hempel na kufuatilia hadi zinapakwa, ili mfumo uliopangwa ndio uwe mfumo unaopakwa kwenye chuma.',
      points: [
        { title: 'Rangi halisi za Hempel', body: 'Usambazaji rasmi kutoka Nairobi, pamoja na karatasi za data za bidhaa na za usalama kwa kila shehena.' },
        { title: 'Maandalizi ya uso na upakaji', body: 'Usafishaji kwa mchanga (blasting) na upakaji kwa mashine ya kunyunyizia kulingana na uainishaji na karatasi za data za bidhaa.' },
        { title: 'Msaada wa kiufundi kazini', body: 'Timu yetu huwa eneo la kazi kukagua mazingira, uchanganyaji na unene wa rangi kazi inapoendelea.' },
        { title: 'Ukaguzi na makabidhiano', body: 'Ukaguzi wa mwisho dhidi ya uainishaji, na matokeo yaliyorekodiwa wakati wa kukabidhi kazi.' },
      ],
    },
  },
  gallery: {
    imagesLabel: (title: string) => `${title} — picha za mradi`,
  },
  cta: {
    eyebrow: 'ANZA MRADI WAKO',
    titleLead: 'Unapanga mradi wa ',
    titleAccent: 'rangi?',
    body: 'Tueleze kuhusu matangi, miundo au vyombo vyako. Tutakusaidia kusanifu, kuainisha na kutekeleza mfumo sahihi wa Hempel.',
    button: 'Zungumza na timu yetu',
    secondary: 'Kadiria kiasi cha rangi',
  },
}

export const projectsPage = { en, sw }
