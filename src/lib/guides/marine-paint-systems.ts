import type { Locale } from '@/lib/i18n/config'

export interface CoatSystem {
  label: string
  spec: string
  products: string[]
}

export interface ShipArea {
  /** Stable id — also the image filename; identical in every language. */
  id: string
  title: string
  priorities: string
  systems: CoatSystem[]
  followUp?: string
}

export interface TankSpec {
  name: string
  products: string[]
  spec?: string
}

export interface CargoHoldSpec {
  vesselType: string
  driver: string
  products: string[]
  note?: string
}

export interface BiocideRow {
  type: string
  high: string[]
  medium: string[]
}

export interface AntifoulingTier {
  months: string
  products: { name: string; tech: string; featured?: boolean }[]
}

export interface MarineGuideData {
  shipAreas: ShipArea[]
  tanks: TankSpec[]
  cargoHolds: CargoHoldSpec[]
  biocideTable: BiocideRow[]
  antifoulingLadder: AntifoulingTier[]
}

// Product names, codes and µm specs stay as-is in every language. Product labels
// are matched to catalog pages by productSlug(), which strips a leading "or " and
// a trailing parenthetical, so keep translated notes inside trailing (…).

const en: MarineGuideData = {
  shipAreas: [
    {
      id: 'topside',
      title: 'Topside',
      priorities: 'Balance gloss and durability against price and ease of maintenance.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: '2 coats epoxy, 125µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820'],
        },
        {
          label: 'Topcoat',
          spec: '1 coat, 50µm',
          products: ['Hempathane Topcoat 55210', 'Hempatex Enamel 56360', 'Hempalin Enamel 52140'],
        },
      ],
    },
    {
      id: 'decks',
      title: 'Decks',
      priorities: 'Weigh mechanical resistance, antislip performance, ease of maintenance, and corporate colour matching.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: '2 coats epoxy, 125–150µm',
          products: [
            'Hempadur Quattro 17634',
            'Hempadur Easy 47700',
            'Hempadur Quattro XO 17820',
            'Hempadur Mastic 45880',
            "Hempel's Sprayguard 35490",
            "Hempel's Epoxy Filler 35250",
          ],
        },
        {
          label: 'Topcoat',
          spec: '1 coat, 50µm',
          products: ['Hempathane Topcoat 55210', 'Hempatex Enamel 56360 (needs a tie-coat)', 'Hempalin Enamel 52140 (needs a tie-coat)'],
        },
      ],
    },
    {
      id: 'underwater-area',
      title: 'Underwater Area',
      priorities: 'Choose between an antifouling system and a silicone fouling-release system.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: 'Anticorrosive: 2 coats epoxy, 150µm each · Tiecoat: 1 coat, 75µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820', 'Hempadur Tie Coat 49183'],
        },
        {
          label: 'Antifouling',
          spec: 'Thickness and product depend on navigation parameters — activity, speed, waters',
          products: ['Oceanic range', 'Globic range', 'Olympic range'],
        },
      ],
    },
    {
      id: 'boottop',
      title: 'Boottop',
      priorities: 'Decide between antifouling-style or topside-style protection, and how much extra mechanical resistance is needed.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: '1 coat, 200–300µm · Tiecoat: 1 coat, 75µm (if recoating with a monocomponent topcoat)',
          products: ['Hempadur', 'Hempadur Multi-Strength 45751 (200–300µm)', 'or Hempadur Multi-Strength GF 35870'],
        },
      ],
      followUp: 'Topcoated by whichever Antifouling or Topside system the vessel uses.',
    },
    {
      id: 'superstructure',
      title: 'Superstructure',
      priorities: 'Prioritise ease of maintenance and long-term durability.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: '1 or 2 coats, 75–100µm each · Tiecoat: 1 coat, 75µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820', 'Hempadur Tie Coat 49183'],
        },
      ],
      followUp: 'Topcoated with Hempalin, Hempatex, or Hempathane.',
    },
    {
      id: 'mast-powerblock-winch',
      title: 'Mast, Powerblock & Winch',
      priorities: 'Built for durability on exposed, high-wear fittings.',
      systems: [
        {
          label: 'Anticorrosive system',
          spec: '2 coats, 100µm each · Topcoated with 1 coat polyurethane, 50µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820'],
        },
      ],
    },
  ],
  tanks: [
    { name: 'Fresh Water Tanks', products: ['Hempadur 35560'], spec: '1 or 2 coats, 300µm total' },
    { name: 'Ballast Tanks', products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700'], spec: '2 coats, 160µm each' },
    { name: 'Grey Water Tanks', products: ['Hempadur 85671'] },
    { name: 'Engines & Engine Room', products: ['Hempalin Enamel 52140'] },
    { name: 'Fish Tanks', products: ['Hempadur 35560'], spec: '1 or 2 coats, 300µm total' },
  ],
  cargoHolds: [
    {
      vesselType: 'Chemical Tankers',
      driver: 'Resistance to chemical substances',
      products: ['Hempadur 15500', 'Hempadur 15400', 'Galvosil 15700', 'Hempadur 85671'],
    },
    {
      vesselType: 'Bulk Carriers',
      driver: 'Abrasion resistance',
      products: ['Hempadur Ultra Strength 47500', 'Hempadur Impact 47800'],
    },
    {
      vesselType: 'Tankers',
      driver: 'Corrosion on tank top and floor',
      products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur 4514'],
    },
    {
      vesselType: 'LNG Carriers',
      driver: 'Stainless-steel construction, high condensation and low temperatures',
      products: ['Hempadur 85671'],
      note: 'Double tank walls typically use a zinc silicate system.',
    },
  ],
  biocideTable: [
    { type: 'Hard Fouling', high: ['Cuprous oxide', 'Selektope', 'Econea'], medium: ['Copper Pyrithione', 'Sea Nine'] },
    { type: 'Algae', high: ['Copper Pyrithione', 'Sea Nine', 'Zineb'], medium: ['Cuprous oxide'] },
    { type: 'Slime', high: ['Antiadherent surface (FR)', 'Polishing surface (AF)'], medium: ['All biocides (concentrated Copper Pyrithione)'] },
  ],
  antifoulingLadder: [
    {
      months: 'Flagship — no fixed interval',
      products: [{ name: 'Hempaguard', tech: 'Silicone fouling-release' }],
    },
    {
      months: 'Up to 90 months',
      products: [
        { name: 'Globic 9500', tech: 'NAT' },
        { name: 'Globic 9000', tech: 'NAT', featured: true },
        { name: 'Dynamic 9000', tech: 'Silyl Acrylate' },
        { name: 'Globic 8000', tech: 'NAT/Rosin' },
      ],
    },
    {
      months: 'Up to 60 months',
      products: [
        { name: 'Globic 7000', tech: 'NAT/Rosin' },
        { name: 'Globic 6000 (EU)', tech: 'NAT/Rosin' },
        { name: 'Oceanic+', tech: 'Rosin' },
        { name: 'Atlantic+', tech: 'Rosin' },
      ],
    },
    {
      months: 'Up to 36 months',
      products: [
        { name: 'Olympic+', tech: 'Rosin' },
        { name: 'Basic', tech: 'Rosin' },
      ],
    },
  ],
}

const sw: MarineGuideData = {
  shipAreas: [
    {
      id: 'topside',
      title: 'Ubavu wa Juu (Topside)',
      priorities: 'Sawazisha mng’ao na uimara dhidi ya bei na urahisi wa matengenezo.',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Tabaka 2 za epoksi, 125µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820'],
        },
        {
          label: 'Rangi ya juu (topcoat)',
          spec: 'Tabaka 1, 50µm',
          products: ['Hempathane Topcoat 55210', 'Hempatex Enamel 56360', 'Hempalin Enamel 52140'],
        },
      ],
    },
    {
      id: 'decks',
      title: 'Sitaha (Decks)',
      priorities: 'Pima ustahimilivu wa mikwaruzo na mishtuko, uwezo wa kuzuia kuteleza, urahisi wa matengenezo, na ulinganifu wa rangi za kampuni.',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Tabaka 2 za epoksi, 125–150µm',
          products: [
            'Hempadur Quattro 17634',
            'Hempadur Easy 47700',
            'Hempadur Quattro XO 17820',
            'Hempadur Mastic 45880',
            "Hempel's Sprayguard 35490",
            "Hempel's Epoxy Filler 35250",
          ],
        },
        {
          label: 'Rangi ya juu (topcoat)',
          spec: 'Tabaka 1, 50µm',
          products: ['Hempathane Topcoat 55210', 'Hempatex Enamel 56360 (inahitaji tiecoat)', 'Hempalin Enamel 52140 (inahitaji tiecoat)'],
        },
      ],
    },
    {
      id: 'underwater-area',
      title: 'Sehemu ya Chini ya Maji',
      priorities: 'Chagua kati ya mfumo wa kuzuia viumbe vya baharini (antifouling) na mfumo wa silikoni unaoachilia uchafu (fouling-release).',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Kuzuia kutu: tabaka 2 za epoksi, 150µm kila moja · Tiecoat: tabaka 1, 75µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820', 'Hempadur Tie Coat 49183'],
        },
        {
          label: 'Rangi ya kuzuia viumbe vya baharini (antifouling)',
          spec: 'Unene na bidhaa hutegemea vigezo vya safari — shughuli, kasi na maji ambamo meli husafiri',
          products: ['Mfululizo wa Oceanic', 'Mfululizo wa Globic', 'Mfululizo wa Olympic'],
        },
      ],
    },
    {
      id: 'boottop',
      title: 'Mstari wa Maji (Boottop)',
      priorities: 'Amua kati ya ulinzi wa aina ya antifouling au wa aina ya ubavu wa juu, na kiasi cha ziada cha ustahimilivu wa mikwaruzo kinachohitajika.',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Tabaka 1, 200–300µm · Tiecoat: tabaka 1, 75µm (ikiwa utapaka tena kwa rangi ya juu ya kijenzi kimoja)',
          products: ['Hempadur', 'Hempadur Multi-Strength 45751 (200–300µm)', 'au Hempadur Multi-Strength GF 35870'],
        },
      ],
      followUp: 'Hufunikwa kwa mfumo wowote wa Antifouling au wa Ubavu wa Juu unaotumika kwenye meli husika.',
    },
    {
      id: 'superstructure',
      title: 'Muundo wa Juu (Superstructure)',
      priorities: 'Weka kipaumbele kwenye urahisi wa matengenezo na uimara wa muda mrefu.',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Tabaka 1 au 2, 75–100µm kila moja · Tiecoat: tabaka 1, 75µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820', 'Hempadur Tie Coat 49183'],
        },
      ],
      followUp: 'Hufunikwa kwa Hempalin, Hempatex au Hempathane.',
    },
    {
      id: 'mast-powerblock-winch',
      title: 'Mlingoti, Powerblock na Winchi',
      priorities: 'Imeundwa kwa uimara kwenye vifaa vilivyo wazi na vinavyochakaa haraka.',
      systems: [
        {
          label: 'Mfumo wa kuzuia kutu',
          spec: 'Tabaka 2, 100µm kila moja · Hufunikwa kwa tabaka 1 la polyurethane, 50µm',
          products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur Quattro XO 17820'],
        },
      ],
    },
  ],
  tanks: [
    { name: 'Matangi ya Maji Safi', products: ['Hempadur 35560'], spec: 'Tabaka 1 au 2, jumla 300µm' },
    { name: 'Matangi ya Maji ya Kusawazisha (Ballast)', products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700'], spec: 'Tabaka 2, 160µm kila moja' },
    { name: 'Matangi ya Maji Taka Mepesi (Grey Water)', products: ['Hempadur 85671'] },
    { name: 'Injini na Chumba cha Injini', products: ['Hempalin Enamel 52140'] },
    { name: 'Matangi ya Samaki', products: ['Hempadur 35560'], spec: 'Tabaka 1 au 2, jumla 300µm' },
  ],
  cargoHolds: [
    {
      vesselType: 'Meli za Kubeba Kemikali',
      driver: 'Ustahimilivu dhidi ya kemikali',
      products: ['Hempadur 15500', 'Hempadur 15400', 'Galvosil 15700', 'Hempadur 85671'],
    },
    {
      vesselType: 'Meli za Mizigo ya Jumla (Bulk Carriers)',
      driver: 'Ustahimilivu dhidi ya mikwaruzo',
      products: ['Hempadur Ultra Strength 47500', 'Hempadur Impact 47800'],
    },
    {
      vesselType: 'Meli za Mafuta (Tankers)',
      driver: 'Kutu juu ya matangi na sakafuni',
      products: ['Hempadur Quattro 17634', 'Hempadur Easy 47700', 'Hempadur 4514'],
    },
    {
      vesselType: 'Meli za Kubeba LNG',
      driver: 'Muundo wa chuma cha pua, unyevu mwingi unaoganda na halijoto ya chini',
      products: ['Hempadur 85671'],
      note: 'Kuta za matangi yenye tabaka mbili kwa kawaida hutumia mfumo wa zinc silicate.',
    },
  ],
  biocideTable: [
    { type: 'Viumbe Vigumu (Hard Fouling)', high: ['Cuprous oxide', 'Selektope', 'Econea'], medium: ['Copper Pyrithione', 'Sea Nine'] },
    { type: 'Mwani', high: ['Copper Pyrithione', 'Sea Nine', 'Zineb'], medium: ['Cuprous oxide'] },
    { type: 'Ute (Slime)', high: ['Uso usioshikika (FR)', 'Uso unaojisafisha (AF)'], medium: ['Viuatilifu vyote (Copper Pyrithione iliyokolea)'] },
  ],
  antifoulingLadder: [
    {
      months: 'Bidhaa kuu — bila muda maalum',
      products: [{ name: 'Hempaguard', tech: 'Silikoni ya kuachilia uchafu' }],
    },
    {
      months: 'Hadi miezi 90',
      products: [
        { name: 'Globic 9500', tech: 'NAT' },
        { name: 'Globic 9000', tech: 'NAT', featured: true },
        { name: 'Dynamic 9000', tech: 'Silyl Acrylate' },
        { name: 'Globic 8000', tech: 'NAT/Rosin' },
      ],
    },
    {
      months: 'Hadi miezi 60',
      products: [
        { name: 'Globic 7000', tech: 'NAT/Rosin' },
        { name: 'Globic 6000 (EU)', tech: 'NAT/Rosin' },
        { name: 'Oceanic+', tech: 'Rosin' },
        { name: 'Atlantic+', tech: 'Rosin' },
      ],
    },
    {
      months: 'Hadi miezi 36',
      products: [
        { name: 'Olympic+', tech: 'Rosin' },
        { name: 'Basic', tech: 'Rosin' },
      ],
    },
  ],
}

/** Marine guide data per language. */
export const marinePaintSystems: Record<Locale, MarineGuideData> = { en, sw }

export function getMarineGuide(lang: Locale): MarineGuideData {
  return marinePaintSystems[lang]
}

// English named exports, kept for backward compatibility.
export const SHIP_AREAS = en.shipAreas
export const TANKS = en.tanks
export const CARGO_HOLDS = en.cargoHolds
export const BIOCIDE_TABLE = en.biocideTable
export const ANTIFOULING_LADDER = en.antifoulingLadder
