import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { InquiryForm } from '@/components/inquiry-form'
import { COMPANY } from '@/lib/site'
import { buildLocaleAlternates, COMPANY_BY_LOCALE } from '@/lib/i18n'
import { getTenantSiteData } from '@/lib/data-backend'

export const metadata: Metadata = {
  title: '联系我们',
  description: '联系宁波科尼预约来料管样试洗与设备选型报价。电话 +86 159 6892 7075，邮箱 info@kenipipecleaning.com。',
  alternates: buildLocaleAlternates('/contact', 'zh'),
}

export default async function ZhContactPage() {
  const tenant = await getTenantSiteData('zh')
  const contactEmail = tenant.contactEmail || COMPANY.email
  const companyZh = COMPANY_BY_LOCALE.zh
  return (
    <>
      <PageHero
        locale="zh"
        crumb="联系我们"
        eyebrow="技术对接与询价"
        title="预约来料试洗或获取设备方案报价"
        text="欢迎携带管样、材质证明与洁净度指标要求前来试样评估，我们将提供免费清洗技术咨询。"
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.3fr] lg:px-8">
        <address className="flex flex-col gap-5 not-italic">
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-navy">生产与研发基地</h2>
              <p className="text-sm text-muted-foreground">{companyZh.address}</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="flex flex-col text-sm">
              <h2 className="font-display text-base font-bold text-navy">业务与技术电话</h2>
              {COMPANY.mobiles.map((m) => (
                <a key={m} href={`tel:${m.replace(/\s/g, '')}`} className="text-muted-foreground hover:text-primary">
                  业务手机 {m}
                </a>
              ))}
              <a href={`tel:${COMPANY.landline}`} className="text-muted-foreground hover:text-primary">
                固定电话 {COMPANY.landline}
              </a>
            </div>
          </div>
          <div className="flex gap-4 rounded-xl border border-border bg-white p-5">
            <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-navy">官方邮箱</h2>
              <a href={`mailto:${contactEmail}`} className="text-sm text-muted-foreground hover:text-primary">
                {contactEmail}
              </a>
            </div>
          </div>
        </address>
        <div className="min-w-0 rounded-xl border border-border bg-white p-5 sm:p-6 lg:p-8">
          <InquiryForm idPrefix="contact-zh" />
        </div>
      </section>
    </>
  )
}
