import type { Messages } from '@/types/i18n'

const en: Messages = {
  nav: {
    services: 'Services',
    colorMatch: 'Color matching',
    prices: 'Prices',
    home: 'Home',
    cta: 'Message us',
    contacts: 'Contacts',
  },
  home: {
    seoTitle: 'Car Painting in Batumi — {BRAND}',
    seoDescription:
      'Car painting in Batumi: full respray and spot repair, dent repair and rustproofing before painting, color matching by VIN and to your car. Free photo estimate on the website, via WhatsApp or at an inspection.',
    h1: 'Car painting in Batumi',
    lead: 'Site skeleton. The home page goes here.',
  },
  beforeAfter: {
    before: 'before',
    after: 'after',
    label: 'Before and after comparison: drag the slider',
  },
  notFound: {
    seoTitle: 'Page not found — {BRAND}',
    h1: 'Page not found',
    tape: 'Error 404',
    lead: "There's no such page: the address has a typo or the page has moved. Head back home — every service and price is one click away from there.",
    back: 'Back to home',
    prices: 'See prices',
  },
  common: {
    priceFrom: 'from {value}',
    /** в лари — для списков цен на страницах услуг */
    priceFromGel: 'from ₾{value}',
  },
  lightbox: {
    label: 'Photo viewer',
    prev: 'Previous photo',
    next: 'Next photo',
    close: 'Close',
  },
  contactInfo: {
    address: '35a Kakhaberi St, Batumi',
    hoursWork: 'Mon–Sat 10:00–19:00',
    hoursOff: 'Sun — closed',
    whatsapp: 'Message on WhatsApp',
    maps: 'Open in Google Maps',
    yandexMaps: 'Open in Yandex Maps',
    waze: 'Open in Waze',
    wazeRoute: 'Directions in Waze',
    call: 'Call',
    mapTitle: 'Map: AutoAtelier, 35a Kakhaberi St, Batumi',
  },
  contactDock: {
    title: 'Get in touch',
    whatsappHint: 'Message or call',
    route: 'Directions in Google Maps',
    wazeHint: 'Turn-by-turn navigation to us',
  },
  footer: {
    tagline: 'car painting in Batumi',
    about:
      'Full-cycle car painting in Batumi: from dent and body repair to clear coat and polishing, all under one roof.',
    navTitle: 'Sections',
    hoursTitle: 'Opening hours',
    contactsTitle: 'Contacts',
    note: 'Prices on the site are preliminary. We name the final amount after inspecting the car and agree it before work starts.',
    rights: 'All rights reserved.',
    privacy: 'Privacy policy',
  },
  promo: {
    text: 'New Year offer on all services — until 15 January',
    cta: 'Prices',
    label: 'New Year offer: {percent}% off all services until 15 January. See prices',
  },
  menu: {
    open: 'Open menu',
    close: 'Close menu',
    services: 'Services',
  },
  langSwitcher: 'Language',
}

export default en
