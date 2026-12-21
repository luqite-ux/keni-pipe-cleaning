import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { KpiBar } from '@/components/kpi-bar'
import { IMG } from '@/lib/site'
import { buildLocaleAlternates, COMPANY_BY_LOCALE } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '关于宁波科尼',
  description: '宁波科尼管洁净科技有限公司成立于2014年8月，国家高新技术企业，深耕金属管道内外壁精密清洗技术研发与装备制造。',
  alternates: buildLocaleAlternates('/about', 'zh'),
}

const TEAM_ZH = [
  ['3 名', '高级机械工程师'],
  ['2 名', '自动化电气工程师'],
  ['5 名', '专职售后技术服务工程师'],
]

const PILLARS_ZH = [
  '国家高新技术企业（证书编号 GR202333101403）与 2022–2024 连续入库国家科技型中小企业。',
  '通过 ISO 9001:2015 质量管理体系（HBC23Q0383R0S）与 GB/T 29490-2013 知识产权管理体系认证。',
  '获评创新型中小企业及 2026 年镇海区企业工程技术研发中心。',
  '配备 850 加工中心、3 台线切割、3 台数控车、4 台铣床等自主加工能力与全套洁净度检测试验室。',
  '每台设备出厂前均 100% 完成空载试机、0.7–1.0 MPa 压力试验与带料试洗检验。',
]

const PROFILE_FACTS_ZH = [
  ['成立时间', '2014 年 8 月'],
  ['商标与专利', 'KNG 科尼管（第7类）· 授权国家专利 15 项'],
  ['生产基地', '浙江宁波镇海 · 600 ㎡ 制造调试厂区'],
  ['覆盖管径', 'φ6–φ120 mm 金属管材内外壁清洗装备'],
]

export default function ZhAboutPage() {
  const companyZh = COMPANY_BY_LOCALE.zh
  return (
    <>
      <PageHero
        locale="zh"
        crumb="关于科尼"
        eyebrow="企业简介"
        title="宁波科尼管洁净科技有限公司"
        text="注册品牌 KNG 科尼管。始于 2014 年 8 月，深耕精密金属管材内外壁清洗技术研发与成套装备制造十余年。"
      />
      <KpiBar locale="zh" />
      <section className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-3xl font-extrabold text-navy">专为小口径精密钢管“洗不进去”的痛点而生</h2>
            <p className="leading-relaxed text-muted-foreground">
              宁波科尼聚焦解决金属管材加工工序及系统投运前的洁净度管控与清洗难题，主攻 φ25 mm 以内小口径、长直管、盘管、U 形管及换热管等高难度金属管材，适配奥氏体不锈钢、双相不锈钢、高镍合金、钛合金、锆合金及铜合金。公司拥有软轴毛刷（FSB）、海绵球清管（PIG）与水力空化（HC）三大成熟工艺。
            </p>
            <p className="leading-relaxed text-muted-foreground">
              生产基地位于{companyZh.address}（600 ㎡ 厂区），集自主设计出图、关键零部件加工、整机装配、空载与带料试洗及洁净度检测于一体，已累计申请专利 48 项（其中已授权国家专利 15 项）。
            </p>
            <ul className="mt-1 grid grid-cols-3 gap-3">
              {TEAM_ZH.map(([n, l]) => (
                <li key={l} className="rounded-xl border border-border bg-white p-4">
                  <p className="font-display text-2xl font-extrabold text-primary sm:text-3xl">{n}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{l}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>制造与质量合规标准</span>
            </div>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground">
              {PILLARS_ZH.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROFILE_FACTS_ZH.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-border bg-white px-4 py-3">
                <dt className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm font-semibold text-navy">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/zh/capabilities"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-cyan"
            >
              查看制造与检测实力 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/zh/certifications"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-white px-5 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
            >
              查看七大企业资质 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="grid gap-4">
          <img src={IMG.gate} alt="宁波科尼镇海澥浦厂区实景" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
          <img src={IMG.assembly} alt="整机装配调试车间与核心部件" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-border object-cover" />
        </div>
      </section>
    </>
  )
}
