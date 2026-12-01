// Contact page (/contact) and the Contact section component.
// Validation messages mirror the rules in src/lib/validations.ts (shared with
// /api/contact, which keeps its English messages).

const en = {
  meta: {
    title: 'Contact Us',
    description:
      "Get in touch with Clin Corp — Kenya's authorized Hempel coatings distributor. Reach us at our Nairobi office for product enquiries, quotes, and project consultations.",
  },
  info: {
    logoAlt: 'Clin Corp',
    eyebrow: 'GET IN TOUCH',
    titleLead: "Let's Talk ",
    titleAccent: 'Coatings.',
    intro:
      'Ready to protect your assets with world-class Hempel coatings? Our team is available to advise on the right product solutions for your industry.',
    phone: 'Phone',
    email: 'Email',
    location: 'Location',
    address: 'Britam Towers, Upper Hill\nNairobi, Kenya 00100',
    badgeAlt: 'Official Hempel Distributor',
    badgeTitle: 'Official Hempel Partner',
    badgeSubtitle: 'Authorized Distributor · East Africa',
  },
  form: {
    eyebrow: 'SEND A MESSAGE',
    title: "We're here to help.",
    fullName: 'Full Name',
    fullNamePlaceholder: 'Your full name',
    email: 'Email Address',
    emailPlaceholder: 'you@company.com',
    company: 'Company / Organisation',
    companyPlaceholder: 'Your company name',
    message: 'Message',
    messagePlaceholder: 'Tell us about your project or requirements...',
    submit: 'SEND ENQUIRY',
    successTitle: 'Thank you.',
    successBody: "We'll be in touch shortly.",
    serverError: 'Something went wrong. Please try again.',
  },
  validation: {
    fullName: 'Name must be at least 2 characters',
    email: 'Please enter a valid email address',
    company: 'Company name is required',
    message: 'Message must be at least 10 characters',
  },
}

const sw: typeof en = {
  meta: {
    title: 'Wasiliana Nasi',
    description:
      'Wasiliana na Clin Corp — msambazaji rasmi wa rangi za Hempel nchini Kenya. Tutembelee katika ofisi yetu ya Nairobi kwa maswali kuhusu bidhaa, nukuu za bei na ushauri wa miradi.',
  },
  info: {
    logoAlt: 'Clin Corp',
    eyebrow: 'WASILIANA NASI',
    titleLead: 'Tuzungumze Kuhusu ',
    titleAccent: 'Rangi.',
    intro:
      'Uko tayari kulinda rasilimali zako kwa rangi za Hempel za kiwango cha kimataifa? Timu yetu iko tayari kukushauri kuhusu bidhaa sahihi kwa sekta yako.',
    phone: 'Simu',
    email: 'Barua Pepe',
    location: 'Mahali',
    address: 'Britam Towers, Upper Hill\nNairobi, Kenya 00100',
    badgeAlt: 'Msambazaji Rasmi wa Hempel',
    badgeTitle: 'Mshirika Rasmi wa Hempel',
    badgeSubtitle: 'Msambazaji Rasmi · Afrika Mashariki',
  },
  form: {
    eyebrow: 'TUMA UJUMBE',
    title: 'Tuko hapa kukusaidia.',
    fullName: 'Jina Kamili',
    fullNamePlaceholder: 'Jina lako kamili',
    email: 'Barua Pepe',
    emailPlaceholder: 'wewe@kampuni.com',
    company: 'Kampuni / Shirika',
    companyPlaceholder: 'Jina la kampuni yako',
    message: 'Ujumbe',
    messagePlaceholder: 'Tueleze kuhusu mradi au mahitaji yako...',
    submit: 'TUMA OMBI',
    successTitle: 'Asante.',
    successBody: 'Tutawasiliana nawe hivi karibuni.',
    serverError: 'Hitilafu imetokea. Tafadhali jaribu tena.',
  },
  validation: {
    fullName: 'Jina lazima liwe na angalau herufi 2',
    email: 'Tafadhali weka anwani sahihi ya barua pepe',
    company: 'Jina la kampuni linahitajika',
    message: 'Ujumbe lazima uwe na angalau herufi 10',
  },
}

export const contactPage = { en, sw }
