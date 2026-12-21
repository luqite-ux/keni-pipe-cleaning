import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import { HeroCarousel } from '@/components/hero-carousel'
import { KpiBar } from '@/components/kpi-bar'
import { TubeMatcher } from '@/components/tube-matcher'
import { ProductCard } from '@/components/product-card'
import { EngineeringBento } from '@/components/engineering-bento'
import { CertGrid } from '@/components/cert-grid'
import { FacilityChapters } from '@/components/facility-chapters'
import { WorkflowSteps } from '@/components/workflow-steps'
import { FaqBrowser } from '@/components/faq-browser'
import { InquiryForm } from '@/components/inquiry-form'
import { SectionHead } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { ProductCardsMotion } from '@/components/anli-motion/original-cards-motion'
import { ScrollRevealSection } from '@/components/anli-motion/original-scroll-motion'
import { COMPANY } from '@/lib/site'
import { buildLocaleAlternates, COMPANY_BY_LOCALE, INDUSTRIES_ZH } from '@/lib/i18n'
import { getBackendProducts, getTenantSiteData } from '@/lib/data-backend'

export const revalidate = 60

export const metadata: Metadata = {
  title: '宁波科尼 KNG 精密金属管材清洗设备 | 管内壁与外壁清洗装备厂家',
  description:
    '宁波科尼管洁净科技有限公司专注φ6–φ120mm金属管材内外壁精密清洗装备，提供高速往复式毛刷、GC高分子海绵球冲洗、小口径内壁自动清洗及不锈钢管在线外壁清洗成套设备。',
  alternates: buildLocaleAlternates('/', 'zh'),
}

export default async function ZhHomePage() {
  const [products, tenant] = await Promise.all([getBackendProducts('zh'), getTenantSiteData('zh')])
  const companyZh = COMPANY_BY_LOCALE.zh

  return (
    <>
      <HeroCarousel locale="zh" />
      <KpiBar locale="zh" />

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead
          eyebrow="管材智能选型"
          title="输入您的管材规格，快速匹配适用清洗机型"
          text="选择清洗表面、管材形态及目标管径，系统自动筛选覆盖该工况范围的 KNG 科尼清洗设备。"
        />
        <TubeMatcher products={products} locale="zh" />
      </section>

      <section id="sec-featured-systems" className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHead
              className="mb-0"
              eyebrow="核心清洗装备"
              title="四大核心系列，覆盖金属管材内壁与外壁"
              text="面向无缝管与精密焊管的高速往复毛刷清洗、GC高分子海绵球清管冲洗及纯热水高压外壁在线清洗成套设备。"
            />
            <Link href="/zh/products" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              全部清洗设备 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ProductCardsMotion>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {products.map((p, i) => (
                <Reveal key={p.slug} delay={i * 90}>
                  <ProductCard product={p} locale="zh" />
                </Reveal>
              ))}
            </div>
          </ProductCardsMotion>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead
          eyebrow="工艺与制造实力"
          title="三大成熟核心工艺，关键零部件自主加工与出厂检验"
          text="聚焦软轴毛刷（FSB）、海绵球清管（PIG）与水力空化（HC）三大技术路线，依托自主 CNC 机加工车间与洁净度试验室全程品控。"
        />
        <EngineeringBento locale="zh" />
      </section>

      <section id="sec-applications" className="bg-navy text-white">
        <ScrollRevealSection>
          <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
            <SectionHead
              eyebrow="核心应用行业"
              title="专为高洁净度严苛管材应用场景打造"
              className="[&_h2]:text-white [&_p]:text-slate-300"
            />
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {INDUSTRIES_ZH.map((n, i) => (
                <Reveal as="li" key={n.title} delay={i * 80} className="rounded-xl border border-white/15 bg-navy-2 p-6 transition-colors hover:border-cyan">
                  <h3 className="font-display text-lg font-extrabold">{n.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{n.text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </ScrollRevealSection>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionHead className="mb-0" eyebrow="企业资质与专利" title="七大权威资质与核心知识产权保障" />
          <Link href="/zh/certifications" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            查看全部资质专利 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <CertGrid compact locale="zh" />
      </section>

      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <SectionHead
            eyebrow="走进科尼厂区"
            title="宁波镇海 600 ㎡ 厂区五大核心功能分区"
            text="从自主机加工、整机装配调试、电气控制集成到洁净度试洗检验与备件仓储，全流程真实实景呈现。"
          />
          <FacilityChapters locale="zh" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead eyebrow="合作流程" title="从免费工艺咨询、来料试洗到整线交付" />
        <WorkflowSteps locale="zh" />
      </section>

      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHead className="mb-0" eyebrow="常见问题" title="选型、试洗与交付常见解答" />
            <Link href="/zh/faq" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              查看全部 26 项问答 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqBrowser limit={2} locale="zh" />
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 py-20 lg:grid-cols-2 lg:px-8">
          <div className="flex flex-col justify-between gap-7 text-white">
            <div className="flex flex-col gap-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan">获取报价与试洗方案</p>
              <h2 className="text-balance font-display text-3xl font-extrabold sm:text-4xl">欢迎提供管材参数或寄样试洗评估</h2>
              <p className="leading-relaxed text-slate-300">
                我们的工程团队将根据您的管径、管长、材质与残留油污特性，推荐匹配机型并制定小批量来料试洗验证方案。
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan">提供以下信息可加快技术选型与报价</p>
              <ul className="mt-3.5 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
                {[
                  '管材材质与需清洗表面（内壁 / 外壁）',
                  '内外径尺寸、壁厚与管长（直管或盘管）',
                  '主要油污残留类型与目标洁净度指标',
                  '是否可提供管样开展试洗验证及产能节拍',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { val: '1 台/套', label: '最小起订量' },
                { val: '30–45 天', label: '常规单机交期' },
                { val: '0.7–1.0 MPa', label: '出厂压力试验' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-3">
                  <p className="font-display text-lg font-extrabold text-white sm:text-xl">{stat.val}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-slate-200">
              <a href={`tel:${COMPANY.mobiles[0].replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-cyan">
                <Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>
                  {COMPANY.mobiles.join(' / ')} · 固话 {COMPANY.landline}
                </span>
              </a>
              <a href={`mailto:${tenant.contactEmail}`} className="flex items-center gap-3 hover:text-cyan">
                <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{tenant.contactEmail}</span>
              </a>
              <p className="flex items-start gap-3 text-slate-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                <span>{companyZh.address}</span>
              </p>
            </div>
          </div>
          <div className="min-w-0 rounded-xl border border-border bg-white p-5 text-foreground sm:p-6">
            <InquiryForm idPrefix="home-zh" compact />
          </div>
        </div>
      </section>
    </>
  )
}
