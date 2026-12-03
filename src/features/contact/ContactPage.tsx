import { Clock, Lock, MessageSquare } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { site } from '@/config/site'
import { ContactForm } from './ContactForm'
import { Faq } from './Faq'

const expectations = [
  {
    icon: MessageSquare,
    title: 'A real conversation',
    text: 'Your enquiry is read and answered by a person, not an automated sales sequence.',
  },
  { icon: Clock, title: 'A prompt reply', text: 'We aim to respond within two business days.' },
  {
    icon: Lock,
    title: 'Your details stay private',
    text: 'We only use your information to respond to your enquiry.',
  },
]

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description="Talk to Soria Tech about custom software, AI or business automation. Tell us about your project and we will give you an honest view of what is possible."
      />
      <PageHero
        eyebrow="Contact"
        title="Let's talk about what you want to improve."
        intro="Tell us a little about your business and what you are trying to achieve. There is no obligation and no hard sell."
      />
      <section aria-label="Enquiry form" className="section-y">
        <div className="container-st grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal>
            <h2 className="font-mono text-xs tracking-[0.14em] text-fg-3 uppercase">
              What to expect
            </h2>
            <ul className="mt-6 space-y-7">
              {expectations.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-display font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-fg-2">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            {site.email && (
              <p className="mt-10 text-sm text-fg-2">
                Prefer email?{' '}
                <a
                  href={`mailto:${site.email}`}
                  className="text-accent underline underline-offset-2"
                >
                  {site.email}
                </a>
              </p>
            )}
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  )
}
