import { LanguageProvider } from '@/components/language-provider'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { QuickLinks } from '@/components/site/quick-links'
import { About } from '@/components/site/about'
import { Services } from '@/components/site/services'
import { Doctors } from '@/components/site/doctors'
import { BookingForm } from '@/components/site/booking-form'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'

export default function Page() {
  return (
    <LanguageProvider>
      <SmoothScroll />
      <Header />
      <main>
        <Hero />
        <QuickLinks />
        <About />
        <Services />
        <Doctors />`1`
        <BookingForm />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
