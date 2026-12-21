import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { COMPANY } from '@/lib/site'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '隐私政策',
  description: '宁波科尼管洁净科技有限公司关于客户询盘与联系信息的隐私保护说明。',
  alternates: buildLocaleAlternates('/privacy-policy', 'zh'),
}

const SECTIONS_ZH = [
  ['我们收集的信息', '当您提交设备报价或试洗预约表单时，我们将接收您主动填写的姓名、公司名称、电子邮箱、联系电话及管材技术工况说明。'],
  ['信息使用方式', '上述信息仅用于回复您的技术咨询、制定设备选型报价方案以及安排来料管样试洗对接。'],
  ['信息共享原则', '我们绝不出售您的任何信息，仅在为响应您的需求时由内部工程与业务团队查阅。'],
  ['数据留存与删除', `您可随时发送邮件至 ${COMPANY.email} 申请更正或删除您提交的询盘联系资料。`],
]

export default function ZhPrivacyPage() {
  return (
    <>
      <PageHero locale="zh" crumb="隐私政策" eyebrow="法律声明" title="隐私政策" />
      <section className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-16 lg:px-8">
        {SECTIONS_ZH.map(([t, x]) => (
          <div key={t}>
            <h2 className="font-display text-xl font-extrabold text-navy">{t}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{x}</p>
          </div>
        ))}
      </section>
    </>
  )
}
