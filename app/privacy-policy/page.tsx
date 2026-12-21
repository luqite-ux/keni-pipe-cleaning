import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { COMPANY } from '@/lib/site'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Ningbo Keni Pipe Cleaning Technology Co., Ltd. handles enquiry data.',
  alternates: buildLocaleAlternates('/privacy-policy', 'en'),
}

const SECTIONS = [
  ['Information we collect', 'When you submit a quotation or contact form we receive your name, company, email, phone number and the technical details you enter.'],
  ['How we use it', 'We use this information only to reply to your enquiry, prepare quotations and arrange sample trials.'],
  ['Sharing', 'We do not sell your information. It is shared only with staff who need it to answer your request.'],
  ['Retention and access', `You may ask us to correct or delete your enquiry data at any time by emailing ${COMPANY.email}.`],
]

export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy Policy" eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-16 lg:px-8">
        {SECTIONS.map(([t, x]) => (
          <div key={t}>
            <h2 className="font-display text-xl font-extrabold text-navy">{t}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{x}</p>
          </div>
        ))}
      </section>
    </>
  )
}
