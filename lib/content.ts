import { Activity, Bone, Flower2, Hand, HeartPulse, type LucideIcon } from 'lucide-react'
import type { Locale } from './translations'

/*
 * Edit this file to add, remove or reorder services and doctors.
 * Each entry appears automatically in the Treatments section, the booking
 * form's service list, the footer, and the Doctors section.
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
    id: 'pulse',
    icon: HeartPulse,
    title: { mn: 'Уламжлалт судас оношилгоо', en: 'Traditional pulse diagnosis' },
    description: {
      mn: 'Судасны хэмээр дотор эрхтний байдлыг оношилно.',
      en: 'Assessing the internal organs through the rhythm of the pulse.',
    },
  },
  {
    id: 'tan',
    icon: Flower2,
    title: { mn: 'Тан эмчилгээ', en: 'Herbal decoction (tan) therapy' },
    description: {
      mn: 'Ургамлын гаралтай тан, эмээр биеийн тэнцвэрийг сэргээнэ.',
      en: 'Plant-based decoctions and remedies to restore balance.',
    },
  },
  {
    id: 'spine',
    icon: Bone,
    title: { mn: 'Аарцаг нурууны гажиг засал', en: 'Pelvic & spinal alignment' },
    description: {
      mn: 'Нуруу, аарцгийн гажгийг зөөлөн аргаар засна.',
      en: 'Gently correcting misalignments of the spine and pelvis.',
    },
  },
  {
    id: 'massage',
    icon: Hand,
    title: { mn: 'Бүтэн биеийн бариа', en: 'Full-body massage' },
    description: {
      mn: 'Булчин суллаж, цусны эргэлтийг сайжруулна.',
      en: 'Releasing muscle tension and improving circulation.',
    },
  },
  {
    id: 'physio',
    icon: Activity,
    title: { mn: 'Физик эмчилгээ', en: 'Physical therapy' },
    description: {
      mn: 'Өвдөлт намдааж, үе мөчний хөдөлгөөнийг сэргээнэ.',
      en: 'Easing pain and restoring joint mobility.',
    },
  },
]

export const doctors: Doctor[] = [
  {
    name: { mn: 'Б. Энхтуяа', en: 'B. Enkhtuya' },
    specialty: { mn: 'Судас оношилгоо, тан эмчилгээ', en: 'Pulse diagnosis, herbal therapy' },
    yearsOfExperience: 18,
  },
  {
    name: { mn: 'Д. Ганбаатар', en: 'D. Ganbaatar' },
    specialty: { mn: 'Аарцаг нурууны гажиг засал', en: 'Pelvic & spinal alignment' },
    yearsOfExperience: 12,
  },
  {
    name: { mn: 'Ө. Сарангэрэл', en: 'U. Sarangerel' },
    specialty: { mn: 'Бариа, физик эмчилгээ', en: 'Massage, physical therapy' },
    yearsOfExperience: 9,
  },
]

/** Uses the given name (after the initial) so "Б. Энхтуяа" becomes "Э". */
export function getInitial(name: string) {
  const parts = name.trim().split(/\s+/)
  return (parts[parts.length - 1] ?? '').charAt(0).toUpperCase()
}
