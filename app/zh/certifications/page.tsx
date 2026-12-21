import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { CertGrid } from '@/components/cert-grid'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '企业资质与专利',
  description: '国家高新技术企业、ISO 9001:2015 质量管理体系、GB/T 29490 知识产权管理体系、AAA 级信用荣誉、KNG 商标及 15 项授权专利。',
  alternates: buildLocaleAlternates('/certifications', 'zh'),
}

export default function ZhCertificationsPage() {
  return (
    <>
      <PageHero
        locale="zh"
        crumb="资质专利"
        eyebrow="合规认证与知识产权"
        title="七大企业资质与核心知识产权一览"
        text="点击任意卡片即可查看证书编号、有效期及覆盖范围详情。"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <CertGrid locale="zh" />
      </section>
    </>
  )
}
