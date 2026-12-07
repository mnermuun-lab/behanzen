import { Apple, Hand, Leaf, Shirt, Stethoscope, Zap, type LucideIcon } from 'lucide-react'
import type { Locale } from './translations'

/*
 * Edit this file to add, remove or reorder services and doctors.
 * Each entry appears automatically in the Treatments section, the footer,
 * and the Doctors section.
 *
 * Text is written once per language: { mn: '...', en: '...' }.
 * Service icons come from https://lucide.dev/icons — import one above and use it.
 */

export type Localized = Record<Locale, string>

export type Service = {
  id: string
  icon: LucideIcon
  title: Localized
  description: Localized
}

export type Doctor = {
  name: Localized
  specialty: Localized
  yearsOfExperience: number
}

export const services: Service[] = [
  {
    id: 'diagnosis',
    icon: Stethoscope,
    title: { mn: 'Уламжлалт үзлэг, оношилгоо', en: 'Traditional examination & diagnosis' },
    description: {
      mn: 'Бүтэн биеийн үзлэг, судас болон шээсний оношилгоогоор өвчний шалтгааныг тодорхойлно.',
      en: 'A full-body examination with pulse and urine diagnosis to identify the cause of illness.',
    },
  },
  {
    id: 'herbal',
    icon: Leaf,
    title: { mn: 'Эм тан', en: 'Herbal remedies' },
    description: {
      mn: 'Өвчний халуун, хүйтний шинжид тохирсон тан, эмийг бэлтгэж өгнө.',
      en: 'Herbal remedies (tan) prepared to match the hot or cold nature of your condition.',
    },
  },
  {
    id: 'therapy',
    icon: Hand,
    title: { mn: 'Уламжлалт засал', en: 'Traditional therapies' },
    description: {
      mn: 'Зүү, бариа, бунд, хануур, шивүүр засал — оношид тохирсон аргыг сонгоно.',
      en: 'Acupuncture (zuu), manual therapy (bariya), cupping (bund), hanuur and shivuur therapies, selected to match your diagnosis.',
    },
  },
  {
    id: 'restorative',
    icon: Zap,
    title: { mn: 'Сэргээн засах эмчилгээ', en: 'Restorative therapy' },
    description: {
      mn: 'Хувь хүний онцлогт тохируулсан аппарат эмчилгээгээр биеийг сэргээнэ.',
      en: 'Device-assisted treatments tailored to your individual needs.',
    },
  },
  {
    id: 'nutrition',
    icon: Apple,
    title: { mn: 'Идээ ундаа, хоол хүнс', en: 'Diet & nutrition' },
    description: {
      mn: 'Таны биед тохирсон хоол хүнс, ундааны зөвлөгөөг өгнө.',
      en: 'Personalised food and drink recommendations for your body.',
    },
  },
  {
    id: 'lifestyle',
    icon: Shirt,
    title: { mn: 'Хувцаслалт, хэв маяг', en: 'Seasonal dress & lifestyle' },
    description: {
      mn: 'Улирлын онцлогт тохирсон хувцаслалт, ажил амьдралын хэв маягийн зөвлөгөө.',
      en: 'Clothing advice for each season, plus guidance on your daily work and routine.',
    },
  },
]

export const doctors: Doctor[] = [
  {
    name: { mn: 'Б. Энхтуяа', en: 'B. Enkhtuya' },
    specialty: { mn: 'Уламжлалт үзлэг, оношилгоо, эм тан', en: 'Examination, diagnosis, herbal remedies' },
    yearsOfExperience: 18,
  },
  {
    name: { mn: 'Д. Ганбаатар', en: 'D. Ganbaatar' },
    specialty: { mn: 'Уламжлалт засал', en: 'Traditional therapies' },
    yearsOfExperience: 12,
  },
  {
    name: { mn: 'Ө. Сарангэрэл', en: 'U. Sarangerel' },
    specialty: { mn: 'Сэргээн засах эмчилгээ', en: 'Restorative therapy' },
    yearsOfExperience: 9,
  },
]

/** Uses the given name (after the initial) so "Б. Энхтуяа" becomes "Э". */
export function getInitial(name: string) {
  const parts = name.trim().split(/\s+/)
  return (parts[parts.length - 1] ?? '').charAt(0).toUpperCase()
}
