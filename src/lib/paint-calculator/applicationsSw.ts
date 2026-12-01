/**
 * Swahili versions of the per-product `application` notes in products.ts,
 * keyed by product `code`. Products with an empty English note are omitted.
 * Missing entries fall back to the English note.
 */
export const APPLICATIONS_SW: Record<string, string> = {
  '13140': 'Matengenezo',
  '13770': 'Ubora wa kawaida — nafuu kwa mazingira ya kutu ya wastani na ya chini',
  '18032':
    'Ndani na nje katika mazingira ya kutu ya chini/wastani, chuma cha mabati, alumini na chuma cha pua',
  '15570': 'Kawaida, matengenezo katika mazingira yenye kutu kali',
  '15590': 'Rangi ya msingi kwa mazingira yenye kutu kali yanayokabiliwa na mikwaruzo mikubwa',
  '15553':
    'Chuma cha mabati (kimataifa), alumini na chuma cha pua, mazingira ya kutu ya wastani/kali',
  '15410': 'Kwa chuma cha mabati (Uhispania). Pia inaweza kutumika kwenye chuma na nyuso nyingine',
  '17410': 'Rangi ya msingi ya jumla inayokauka haraka yenye fosfeti ya zinki.',
  '17500':
    'Ujenzi mpya wa nchi kavu wenye vipindi vifupi vya kupaka upya, viwanda vya kemikali, viwanja vya michezo, maonyesho',
  '17650': 'Vipindi vifupi vya kupaka upya na uso usioandaliwa vizuri, maalum kwa ACQPA C4',
  '56940': 'Mabomba yenye joto kali (hadi 400°C, rangi ya alumini)',
  '56914': 'Mabomba yenye joto kali sana (hadi 600°C)',
  '17530': 'CUI — mifumo iliyo chini ya kizuizi joto (insulation) hadi 200°C',
  '56990': 'Mifumo iliyo chini ya kizuizi joto (hadi 650°C)',
  '51570':
    'Mabomba au mabomba ya moshi yenye joto kali la kudumu, yanayohitaji kuakisi mwanga vizuri, mazingira ya kutu ya wastani.',
  '17990':
    'Mazingira yenye kutu kali, mafuta na gesi, nishati, miundombinu, mazingira ya baharini (85% Zn)',
  '17382': 'Mazingira yenye kutu kali yasiyo ya AVG, mazingira ya baharini (80% Zn)',
  '1736G': 'Mazingira yenye kutu kali (80% Zn)',
  '1734G': 'Mazingira yenye kutu kali (65% Zn)',
  '17380': 'Mazingira yenye kutu kali (80% Zn), isiyo ya AVG, maalum kwa ACQPA-C5',
  '15700':
    'Mazingira ya kutu ya wastani/kali yanayokabiliwa na mikwaruzo. Ndani ya matangi',
  '15BES':
    'Mazingira ya kutu ya wastani/kali yanayokabiliwa na mikwaruzo. Ndani ya matangi. Kwa kiwango cha UNE',
  '15890': 'Kinga ya muda kwa zinki',
  '15275': 'Kinga ya muda ya kawaida',
  '45950': 'Kiwango cha kimataifa kwa vipindi vifupi vya kupaka upya na tija ya juu',
  '45953': 'Kiwango cha kimataifa kwa vipindi vifupi vya kupaka upya na tija ya juu',
  '47200': 'Imeundwa kwa vipindi vifupi vya kupaka upya, maalum kwa ACQPA C4.',
  '47300':
    'Kuwekwa wazi hewani, mazingira yenye kutu kali yenye mikwaruzo na maji ya bahari, vipindi vifupi vya kupaka upya',
  '4774D': 'Kwa mitambo ya upepo pekee.',
  '45880':
    'Matengenezo. Unene mkubwa na vipindi virefu vya kupaka upya. Nyuso zisizoandaliwa vizuri. Unene mkubwa',
  '45881':
    'Joto la juu (>30°C): matengenezo, vipindi virefu vya kupaka upya, nyuso zisizoandaliwa vizuri, unene mkubwa',
  '4588W':
    'Kwa joto la chini (hadi −10°C). Mifumo inayowekwa wazi hewani. Unene mkubwa.',
  '45890': 'Pale ambapo VOC za chini na vipindi virefu vya kupaka upya vinahitajika',
  '8588E': 'Rangi ya msingi kwa nyuso mbalimbali, maalum kwa ACQPA C5',
  '45410':
    'Mazingira ya kutu ya chini au ya juu (ya chini ikiwa tabaka moja). Pale ambapo mwonekano si muhimu',
  '45141': 'Pale ambapo mshikamano mkubwa unahitajika. Ukarabati wa baharini, katika hali ya hewa ya joto',
  '45143': 'Pale ambapo mshikamano mkubwa unahitajika. Ukarabati wa baharini, katika hali ya hewa ya baridi',
  '49183':
    'Tabaka la kuunganisha (tiecoat) kati ya epoksi na rangi zinazokauka kwa njia ya kawaida, kwa matumizi hewani na ndani ya maji. Linaweza kuchukua nafasi ya tabaka la pili la rangi ya msingi ya kuzuia kutu chini ya maji na kutumika kama tabaka la kuunganisha kwa rangi ya kuzuia viumbe vya baharini (antifouling). (PDS Juni 2025)',
  '35870':
    'Maeneo yanayokabiliwa na mikwaruzo katika mazingira yenye kutu kali, kwa mifumo iliyozama majini au maeneo ya mawimbi. Kwa mizigo ya nafaka (baharini)',
  '35840':
    'Mazingira yenye kutu kali, maeneo ya mawimbi na ya kuzama majini (kinga ya nje ya pwani). Nyuzi nyingi zaidi',
  '35842':
    'Mazingira yenye kutu kali, maeneo ya mawimbi na yaliyozama majini pale unene zaidi unapohitajika',
  '35740': 'Kwa kuziba viraka pale uso umeandaliwa vibaya sana, matengenezo.',
  '45753':
    'Mazingira yenye kutu kali na yaliyozama majini, maeneo ya mawimbi kama tabaka la mwisho (rangi mbalimbali)',
  '45703': 'Mazingira yenye kutu kali na yaliyozama majini, maeneo ya mawimbi, rangi ya alumini',
  '35490': 'Hali kali za kutu na migongano, maeneo ya mawimbi yenye unene mkubwa sana',
  '35493':
    'Hali kali za kutu na migongano, maeneo ya mawimbi pale tija zaidi inapohitajika (msimu wa baridi)',
  '45500': 'Maeneo ya kuzama majini na ya mawimbi, imeimarishwa kwa nyuzi za kioo (matoleo 3)',
  '17870': 'Kuwekwa wazi hewani na majini (kuzama kwa kudumu). Matangi ya ballast',
  '17634': 'Kuzama majini kwa kudumu au nje (rangi ya msingi ya baharini)',
  '35620':
    'Kiwango cha 100% yabisi bila GF. Matangi na mabomba ya maji ya kunywa. (Si Uhispania)',
  '85671':
    'Ndani ya matangi, mabomba, maji (23°C) n.k. Ustahimilivu wa kemikali katika joto la juu zaidi',
  '35760': 'Ndani ya matangi, inaweza kutumika pamoja na GF',
  '35560':
    'Kwa matangi na mabomba ya maji ya kunywa (hadi 23°C, Uhispania). Maeneo ya mawimbi. Kwa vimiminika pekee — bidhaa kavu kwa kiwango kidogo',
  '37810':
    'Ndani ya matangi na mabomba yenye kemikali na bidhaa za petroli (mafuta) kwa kuanza kutumika haraka. Inaweza kupakwa pamoja na GF',
  '37811':
    'Ndani ya matangi na mabomba yenye kemikali na bidhaa za petroli (mafuta) kwa kuanza kutumika haraka sana. Inaweza kupakwa pamoja na GF',
  '87540': 'Nje ya mabomba au vali zilizozikwa ardhini',
  '37820':
    'Ndani ya matangi na mabomba yenye kemikali na bidhaa za petroli (mafuta). Inaweza kupakwa pamoja na GF',
  '37821':
    'Ndani ya matangi na mabomba yenye kemikali na bidhaa za petroli (mafuta). Inaweza kupakwa pamoja na GF. Hukauka haraka zaidi',
  '37830':
    'Ndani ya matangi na mabomba ya kemikali, ikiwa na GF ndani yake, kwa ukarabati wa matangi yenye mashimo makubwa ya kutu',
  '35910': 'Kwa uhifadhi wa asidi',
  '07810': 'Kuandaa zege kabla ya kupaka tabaka za kinga',
  '35660':
    'Mabomba na matangi ya maji ya kunywa pale kukauka haraka sana kunahitajika (Si Uhispania). Aina nyingine za mabomba',
  '87831': 'Kwa mabomba ya gesi kavu na gesi tamu',
  '15600':
    'Kiwango cha matangi na mabomba ya mafuta na bidhaa nyingine kali (maji ya chumvi, samaki, n.k.)',
  '15500': 'Ndani ya matangi mapya',
  '43490': 'Rangi ya kuzuia moto (intumescent) iliyoundwa kwa hadi C4 na dakika 90 kwa moto wa selulosi',
  '43491':
    'Rangi ya kuzuia moto iliyoundwa kwa hadi C4 na dakika 90 kwa moto wa selulosi. Kwa kupaka katika mazingira ya baridi',
  '43360': 'Rangi ya kuzuia moto iliyoundwa kwa hadi C4 na dakika 60 kwa moto wa selulosi',
  '43361':
    'Rangi ya kuzuia moto iliyoundwa kwa hadi C4 na dakika 60 kwa moto wa selulosi. Kwa kupaka katika mazingira ya baridi',
  '43320':
    'Rangi ya kuzuia moto iliyoundwa kwa hadi C4 na dakika 60 kwa moto wa selulosi. Nafuu zaidi kwa vyuma vyembamba (massivity ya chini)',
  '43321':
    'Rangi ya kuzuia moto iliyoundwa kwa hadi C4 na dakika 60 kwa moto wa selulosi. Ya kupakwa katika mazingira ya baridi. Nafuu zaidi kwa vyuma vyembamba (massivity ya chini)',
  '43600': 'Rangi ya kuzuia moto kwa mazingira ya hadi C4 na dakika 120',
  '43601': 'Rangi ya kuzuia moto kwa mazingira ya hadi C4 na dakika 120. Kwa kupaka katika mazingira ya baridi',
  '48860': 'Rangi ya kuzuia moto inayotokana na maji kwa mazingira ya kutu ya chini (C2)',
  '67820': 'Kuzuia moto wa hidrokaboni, moto wa dimbwi na moto wa mlipuko (jet fire), imethibitishwa UL 1709',
  '55210': 'Tabaka la mwisho la kawaida, ubora wa juu katika mazingira ya kutu ya juu au ya juu sana',
  '55213':
    'Tabaka la mwisho kwa hali za kutu ya juu na ya juu sana pale rangi inapohitaji kudumu bila kung’aa sana',
  '55610':
    'Tabaka la mwisho lenye yabisi nyingi kwa mazingira ya kutu ya juu au ya juu sana, tabaka moja katika C2 na C3',
  '5561B':
    'Tabaka la mwisho lenye yabisi nyingi linalokauka haraka kwa mazingira ya kutu ya juu au ya juu kabisa',
  '55613':
    'Tabaka la mwisho lenye yabisi nyingi kwa mazingira ya kutu ya juu au ya juu sana, tabaka moja katika C2 na C3 pale rangi inapohitaji kudumu',
  '55102':
    'Tabaka la mwisho lenye yabisi nyingi kwa mazingira ya kutu ya juu au ya juu sana, tabaka moja katika C2 na C3 pale rangi inapohitaji kudumu',
  '55930': 'Ubora wa juu sana na mng’ao mkubwa kwa mazingira ya kutu ya juu',
  '55250': 'Ubora wa kawaida unaokauka haraka wenye yabisi nyingi',
  '55750':
    'Ya kawaida inayokauka haraka yenye rangi mbalimbali. Imethibitishwa kwa C3-H kwa tabaka moja (yabisi nyingi kwa bei nafuu)',
  '55883':
    'Pale ustahimilivu wa mwanga na mng’ao unapohitajika katika mazingira yenye kutu kali. Hutumika sana katika nchi za Nordic ambako isosianeti (PU) imepigwa marufuku',
  '55000': 'Tabaka la mwisho lisilo na isosianeti kwa kutu ya juu',
  '55030': 'Tabaka la mwisho lisilo na isosianeti, la rangi mbalimbali, kwa kutu ya juu',
  '43140':
    'Miundo, viwanda (tabaka moja linawezekana), hukauka haraka, ndani na nje katika kutu ya chini/wastani',
  '43141':
    'Miundo, viwanda (tabaka moja linawezekana), hukauka haraka, ndani na nje katika kutu ya chini/wastani. Pale mng’ao zaidi unapohitajika',
  '52140': 'Kawaida katika mifumo ya kutu ya chini/wastani',
  '53840': 'Kawaida katika mifumo ya kutu ya chini/wastani yenye mng’ao zaidi na kukauka haraka',
  '46410':
    'Sehemu za juu za meli, sitaha za meli, viwanda, nje ya maghala. Kazi za haraka za matengenezo, tabaka la mwisho kwenye makontena',
  '56360': 'Ndani na nje katika mazingira yenye ukali wa wastani/mkubwa',
  '58030': 'Sehemu za juu za meli katika mazingira ya kutu ya wastani/juu, ndani na nje',
  '58100': 'Majengo na miundo katika mazingira ya kutu ya wastani/juu, ndani na nje',
  '58510': 'Tabaka la mwisho la poliurethane linalotokana na maji (vipengele 2) kwa mifumo yenye VOC za chini',
  '447E0':
    'Maalum kwa nyaya za umeme wa msongo mkubwa (umeme na nishati). Mshikamano bora kwenye chuma cha mabati',
  '48120': 'Tabaka la mwisho kwa mifumo inayotokana na maji',
  '48582': 'Tabaka la mwisho linalotokana na maji kwa zege (sakafu, mahandaki, isiyoteleza, n.k.)',
}
