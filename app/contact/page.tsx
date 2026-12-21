import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { InquiryForm } from '@/components/inquiry-form'
import { COMPANY } from '@/lib/site'
import { getTenantSiteData } from '@/lib/data-backend'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact KNG for sample trial cleaning and quotations. Phone +86 159 6892 7075, email info@kenipipecleaning.com.',
  alternates: buildLocaleAlternates('/contact', 'en'),
}

export default async function ContactPage() {
  const tenant = await getTenantSiteData('en')
  const contactEmail = tenant.contactEmail || COMPANY.email
  return (
    <>
      <PageHero crumb="Contact" eyebrow="Get in touch" title="Request a quotation or sample trial" />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <address className="flex flex-col gap-5 not-italic">
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-navy">Plant</h2>
              <p className="text-sm text-muted-foreground">{COMPANY.address}</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex flex-col text-sm">
              <h2 className="font-display text-base font-bold text-navy">Phone</h2>
              {COMPANY.mobiles.map((m) => (
                <a key={m} href={`tel:${m.replace(/\s/g, '')}`} className="text-muted-foreground hover:text-primary">
                  Mobile {m}
                </a>
              ))}
              <a href={`tel:${COMPANY.landline}`} className="text-muted-foreground hover:text-primary">
                Landline {COMPANY.landline}
              </a>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-navy">Email</h2>
              <a href={`mailto:${contactEmail}`} className="text-sm text-muted-foreground hover:text-primary">
                {contactEmail}
              </a>
            </div>
          </div>
        </address>
        <div className="min-w-0 rounded-xl border border-border bg-white p-5 sm:p-6 lg:p-8">
          <InquiryForm idPrefix="contact" />
        </div>
      </section>
    </>
  )
}
