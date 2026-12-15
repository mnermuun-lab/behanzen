export type Locale = 'mn' | 'en'

export const PHONE_DISPLAY = '+976 8522 1033'
export const PHONE_TEL = 'tel:+97685221033'

type Dictionary = {
  meta: { langSwitchLabel: string }
  brand: { name: string; subtitle: string }
  utility: { phoneLabel: string; language: string }
  nav: {
    about: string
    services: string
    doctors: string
    booking: string
    contact: string
    openMenu: string
    closeMenu: string
    main: string
  }
  cta: { book: string; call: string }
  hero: { title: string; subtitle: string; imageAlt: string }
  quick: {
    label: string
    items: { title: string; text: string; href: string }[]
  }
  about: {
    eyebrow: string
    title: string
    body: string
    imageAlt: string
    highlights: { title: string; text: string }[]
  }
  services: {
    eyebrow: string
    title: string
    intro: string
  }
  doctors: {
    eyebrow: string
    title: string
    sample: string
    yearsSuffix: string
  }
  booking: {
    eyebrow: string
    title: string
    intro: string
    callLabel: string
    callNote: string
  }
  contact: {
    eyebrow: string
    title: string
    addressLabel: string
    address: string
    phoneLabel: string
    hoursLabel: string
    hours: { day: string; time: string }[]
    emergency: string
    mapLabel: string
    mapNote: string
  }
  footer: {
    tagline: string
    hospital: string
    servicesCol: string
    rights: string
  }
}

export const translations: Record<Locale, Dictionary> = {
  mn: {
    meta: { langSwitchLabel: 'Хэл сонгох' },
    brand: { name: 'Бэханзэ эмнэлэг', subtitle: 'Уламжлалт анагаах ухаан' },
    utility: { phoneLabel: 'Утас', language: 'Хэл' },
    nav: {
      about: 'Бидний тухай',
      services: 'Эмчилгээ',
      doctors: 'Эмч нар',
      booking: 'Цаг захиалах',
      contact: 'Холбоо барих',
      openMenu: 'Цэс нээх',
      closeMenu: 'Цэс хаах',
      main: 'Үндсэн цэс',
    },
    cta: { book: 'Цаг захиалах', call: 'Залгах' },
    hero: {
      title: 'Уламжлалт анагаах ухааны эмнэлэг',
      subtitle:
        'Бүтэн биеийн үзлэг, судас болон шээсний оношилгоонд тулгуурлан эм тан, засал болон сэргээн засах эмчилгээг хийнэ.',
      imageAlt: 'Бэханзэ эмнэлгийн лого — мэлрэг цэцгийн хэлхээтэй Ом тэмдэг',
    },
    quick: {
      label: 'Түргэн холбоос',
      items: [
        { title: 'Цаг захиалах', text: 'Утсаар холбогдож цаг захиална уу.', href: '#booking' },
        { title: 'Эмч хайх', text: 'Манай туршлагатай эмч нартай танилцана уу.', href: '#doctors' },
        { title: 'Байршил, цаг', text: 'Хаяг, ажлын цагийн хуваарь.', href: '#contact' },
      ],
    },
    about: {
      eyebrow: 'Бидний тухай',
      title: 'Зөв оношилгоо, зөв эмчилгээ',
      body: 'Бэханзэ эмнэлэг нь Монголын уламжлалт анагаах ухааны олон зуун жилийн туршлагад тулгуурлан, хүн бүрт тохирсон эмчилгээг тайван, найдвартай орчинд үзүүлдэг. Үзлэг бүр бүтэн биеийн үзлэг, судас болон шээсний оношилгоогоор эхэлж, өвчний шалтгаан, халуун хүйтний шинжийг тодорхойлно.',
      imageAlt: 'Ургамлын эмийн сав, тав тухтай эмчилгээний ортой эмнэлгийн өрөө',
      highlights: [
        { title: 'Уламжлалт үзлэг', text: 'Бүтэн биеийн үзлэг, судас болон шээсний оношилгоо.' },
        { title: 'Эм тан ба засал', text: 'Халуун, хүйтний шинжид тохирсон эм тан, зүү, бариа засал.' },
        { title: 'Хэв маяг, зөвлөгөө', text: 'Хоол идээ ундаа, хувцаслалт, ажил амьдралын зөвлөгөө.' },
      ],
    },
    services: {
      eyebrow: 'Эмчилгээ',
      title: 'Манай үйлчилгээ',
      intro: 'Уламжлалт арга, сэргээн засах эмчилгээг хувь хүнд тохируулан хийнэ.',
    },
    doctors: {
      eyebrow: 'Эмч нар',
      title: 'Манай эмч нар',
      sample: 'Жишээ мэдээлэл',
      yearsSuffix: 'жилийн туршлага',
    },
    booking: {
      eyebrow: 'Цаг захиалах',
      title: 'Утсаар цаг захиална',
      intro: 'Цаг захиалахдаа бидэнтэй утсаар холбогдоно уу. Манай ажилтан таны цагийг баталгаажуулна.',
      callLabel: 'Залгах утас',
      callNote: 'Ажлын цагт залгана уу.',
    },
    contact: {
      eyebrow: 'Холбоо барих',
      title: 'Байршил, ажлын цаг',
      addressLabel: 'Хаяг',
      address: 'Улаанбаатар хот, Сүхбаатар дүүрэг, 8-р хороо Гурван Эрдэнэ төвийн 2 давхар',
      phoneLabel: 'Утас',
      hoursLabel: 'Ажлын цаг',
      hours: [
        { day: 'Даваа–Баасан', time: '09:00–18:00' },
        { day: 'Бямба', time: '10:00–15:00' },
        { day: 'Ням', time: 'Амарна' },
      ],
      emergency: 'Яаралтай тохиолдолд 103 дугаарт залгана уу.',
      mapLabel: 'Газрын зураг',
      mapNote: 'Газрын зураг удахгүй нэмэгдэнэ',
    },
    footer: {
      tagline: 'Уламжлалт анагаах ухааны эмнэлэг, Улаанбаатар.',
      hospital: 'Эмнэлэг',
      servicesCol: 'Үйлчилгээ',
      rights: 'Бүх эрх хуулиар хамгаалагдсан.',
    },
  },
  en: {
    meta: { langSwitchLabel: 'Choose language' },
    brand: { name: 'Bekhanze Hospital', subtitle: 'Traditional Mongolian Medicine' },
    utility: { phoneLabel: 'Phone', language: 'Language' },
    nav: {
      about: 'About us',
      services: 'Treatments',
      doctors: 'Doctors',
      booking: 'Book a visit',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      main: 'Main navigation',
    },
    cta: { book: 'Book a visit', call: 'Call us' },
    hero: {
      title: 'Traditional Mongolian Medicine Hospital',
      subtitle:
        'Full-body examination and pulse and urine diagnosis, followed by herbal remedies and traditional and restorative therapies.',
      imageAlt: 'Bekhanze Hospital logo — an Om symbol framed by a jasmine flower wreath',
    },
    quick: {
      label: 'Quick links',
      items: [
        { title: 'Book a visit', text: 'Call us to reserve your appointment.', href: '#booking' },
        { title: 'Find a doctor', text: 'Meet our experienced practitioners.', href: '#doctors' },
        { title: 'Location & hours', text: 'Our address and opening hours.', href: '#contact' },
      ],
    },
    about: {
      eyebrow: 'About us',
      title: 'The right diagnosis, the right treatment',
      body: 'Bekhanze Hospital draws on centuries of traditional Mongolian medicine to offer treatment tailored to each person, in a calm and trustworthy setting. Every visit begins with a full-body examination and pulse and urine diagnosis, to identify the cause of illness and whether it is hot or cold in nature.',
      imageAlt: 'A calm clinic room with herbal medicine jars and a treatment bed',
      highlights: [
        { title: 'Traditional examination', text: 'Full-body examination with pulse and urine diagnosis.' },
        { title: 'Herbal remedies & therapy', text: 'Remedies and treatments matched to the nature of your illness.' },
        { title: 'Lifestyle guidance', text: 'Advice on diet, seasonal clothing and daily routine.' },
      ],
    },
    services: {
      eyebrow: 'Treatments',
      title: 'Our services',
      intro: 'Traditional methods and restorative therapy, tailored to each person.',
    },
    doctors: {
      eyebrow: 'Doctors',
      title: 'Our doctors',
      sample: 'Sample data',
      yearsSuffix: 'years of experience',
    },
    booking: {
      eyebrow: 'Book a visit',
      title: 'Book by phone',
      intro: 'To book an appointment, simply call us. Our staff will confirm your visit time.',
      callLabel: 'Call us',
      callNote: 'Please call during opening hours.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Location & hours',
      addressLabel: 'Address',
      address: '2nd floor, Gurvan Erdene center, 1st khoroo, Sukhbaatar district, Ulaanbaatar',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening hours',
      hours: [
        { day: 'Monday–Friday', time: '09:00–18:00' },
        { day: 'Saturday', time: '10:00–15:00' },
        { day: 'Sunday', time: 'Closed' },
      ],
      emergency: 'In an emergency, please call 103.',
      mapLabel: 'Map',
      mapNote: 'Map coming soon',
    },
    footer: {
      tagline: 'Traditional Mongolian medicine hospital, Ulaanbaatar.',
      hospital: 'Hospital',
      servicesCol: 'Services',
      rights: 'All rights reserved.',
    },
  },
}
