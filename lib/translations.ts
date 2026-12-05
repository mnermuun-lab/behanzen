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
    name: string
    namePlaceholder: string
    phone: string
    phonePlaceholder: string
    service: string
    servicePlaceholder: string
    date: string
    notes: string
    notesPlaceholder: string
    optional: string
    submit: string
    errors: { name: string; phone: string; service: string; date: string }
    successTitle: string
    successBody: string
    again: string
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
        'Уламжлалт судас оношилгоо, тан эмчилгээ, аарцаг нурууны гажиг засал, бүтэн биеийн бариа болон физик эмчилгээ.',
      imageAlt: 'Бэханзэ эмнэлгийн лого — мэлрэг цэцгийн хэлхээтэй Ом тэмдэг',
    },
    quick: {
      label: 'Түргэн холбоос',
      items: [
        { title: 'Цаг захиалах', text: 'Өөрт тохирох өдрөө сонгоод цаг аваарай.', href: '#booking' },
        { title: 'Эмч хайх', text: 'Манай туршлагатай эмч нартай танилцана уу.', href: '#doctors' },
        { title: 'Байршил, цаг', text: 'Хаяг, ажлын цагийн хуваарь.', href: '#contact' },
      ],
    },
    about: {
      eyebrow: 'Бидний тухай',
      title: 'Зөв оношилгоо, зөв эмчилгээ',
      body: 'Бэханзэ эмнэлэг нь Монголын уламжлалт анагаах ухааны олон зуун жилийн туршлагад тулгуурлан, хүн бүрийн биеийн онцлогт тохирсон оношилгоо, эмчилгээг тайван, найдвартай орчинд үзүүлдэг. Бид өвчний шалтгааныг олж, бие махбодын тэнцвэрийг сэргээхэд анхаардаг.',
      imageAlt: 'Ургамлын эмийн сав, тав тухтай эмчилгээний ортой эмнэлгийн өрөө',
      highlights: [
        { title: 'Судас оношилгоо', text: 'Судасны хэмээр биеийн байдлыг нарийн тодорхойлно.' },
        { title: 'Бариа засал', text: 'Яс, үе, булчингийн тэнцвэрийг гараар засна.' },
        { title: 'Физик эмчилгээ', text: 'Өвдөлт намдааж, хөдөлгөөнийг сэргээнэ.' },
      ],
    },
    services: {
      eyebrow: 'Эмчилгээ',
      title: 'Манай үйлчилгээ',
      intro: 'Уламжлалт арга, орчин үеийн тусламжийг хослуулсан эмчилгээ.',
    },
    doctors: {
      eyebrow: 'Эмч нар',
      title: 'Манай эмч нар',
      sample: 'Жишээ мэдээлэл',
      yearsSuffix: 'жилийн туршлага',
    },
    booking: {
      eyebrow: 'Цаг захиалах',
      title: 'Цаг захиалга',
      intro: 'Мэдээллээ үлдээгээрэй. Бид тантай утсаар холбогдож цагийг баталгаажуулна.',
      name: 'Нэр',
      namePlaceholder: 'Таны нэр',
      phone: 'Утасны дугаар',
      phonePlaceholder: '8 оронтой дугаар',
      service: 'Үйлчилгээ',
      servicePlaceholder: 'Үйлчилгээ сонгоно уу',
      date: 'Огноо',
      notes: 'Нэмэлт тайлбар',
      notesPlaceholder: 'Таны зовиур, асуулт…',
      optional: 'заавал биш',
      submit: 'Цаг захиалах',
      errors: {
        name: 'Нэрээ дор хаяж 2 тэмдэгтээр оруулна уу.',
        phone: 'Утасны дугаар яг 8 оронтой тоо байх ёстой.',
        service: 'Үйлчилгээгээ сонгоно уу.',
        date: 'Өнөөдөр эсвэл түүнээс хойшхи өдрийг сонгоно уу.',
      },
      successTitle: 'Баярлалаа!',
      successBody: 'Таны захиалгыг хүлээн авлаа. Удахгүй залгана.',
      again: 'Дахин захиалах',
    },
    contact: {
      eyebrow: 'Холбоо барих',
      title: 'Байршил, ажлын цаг',
      addressLabel: 'Хаяг',
      address: 'Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо (жишээ хаяг)',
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
        'Traditional pulse diagnosis, herbal decoction therapy, pelvic and spinal alignment, full-body massage and physical therapy.',
      imageAlt: 'Bekhanze Hospital logo — an Om symbol framed by a jasmine flower wreath',
    },
    quick: {
      label: 'Quick links',
      items: [
        { title: 'Book a visit', text: 'Choose a day that suits you and reserve a time.', href: '#booking' },
        { title: 'Find a doctor', text: 'Meet our experienced practitioners.', href: '#doctors' },
        { title: 'Location & hours', text: 'Our address and opening hours.', href: '#contact' },
      ],
    },
    about: {
      eyebrow: 'About us',
      title: 'The right diagnosis, the right treatment',
      body: 'Bekhanze Hospital draws on centuries of traditional Mongolian medicine to offer diagnosis and treatment tailored to each person, in a calm and trustworthy setting. We focus on finding the root cause of illness and restoring the body’s natural balance.',
      imageAlt: 'A calm clinic room with herbal medicine jars and a treatment bed',
      highlights: [
        { title: 'Pulse diagnosis', text: 'Reading the pulse to understand your overall health.' },
        { title: 'Manual therapy', text: 'Hands-on realignment of bones, joints and muscles.' },
        { title: 'Physical therapy', text: 'Relieving pain and restoring movement.' },
      ],
    },
    services: {
      eyebrow: 'Treatments',
      title: 'Our services',
      intro: 'Care that combines traditional methods with modern support.',
    },
    doctors: {
      eyebrow: 'Doctors',
      title: 'Our doctors',
      sample: 'Sample data',
      yearsSuffix: 'years of experience',
    },
    booking: {
      eyebrow: 'Book a visit',
      title: 'Request an appointment',
      intro: 'Leave your details and we will call you to confirm your appointment.',
      name: 'Name',
      namePlaceholder: 'Your name',
      phone: 'Phone number',
      phonePlaceholder: '8-digit number',
      service: 'Service',
      servicePlaceholder: 'Select a service',
      date: 'Date',
      notes: 'Additional notes',
      notesPlaceholder: 'Your symptoms or questions…',
      optional: 'optional',
      submit: 'Book a visit',
      errors: {
        name: 'Please enter at least 2 characters.',
        phone: 'Phone number must be exactly 8 digits.',
        service: 'Please select a service.',
        date: 'Please choose today or a later date.',
      },
      successTitle: 'Thank you!',
      successBody: 'We have received your request. We will call you shortly.',
      again: 'Book again',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Location & hours',
      addressLabel: 'Address',
      address: '1st khoroo, Sukhbaatar district, Ulaanbaatar (sample address)',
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
