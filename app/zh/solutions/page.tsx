import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WorkflowSteps } from '@/components/workflow-steps'
import { buildLocaleAlternates, INDUSTRIES_ZH } from '@/lib/i18n'
import { getBackendProducts } from '@/lib/data-backend'

export const metadata: Metadata = {
  title: '行业解决方案',
  description: '面向半导体高纯管路、航空航天配管、液压导管与特种耐蚀合金管材的内外壁清洗解决方案。',
  alternates: buildLocaleAlternates('/solutions', 'zh'),
}

const SCENARIOS_ZH = [
  {
    title: '精密合金管光亮退火前脱脂清洗',
    text: '钛管、锆基合金管与镍基合金管在进入光亮退火炉前，通过 KNN6-35 单机自动完成一次脱脂、二次脱脂、漂洗与热风干燥。',
    slug: 'knn6-35',
  },
  {
    title: '6–60 m 长直管无酸洗物理刷洗',
    text: '采用 KNG-RB-120 高速往复旋转毛刷沿全长内壁物理研磨除油，变频调速控制，彻底替代传统酸洗与化学浸泡。',
    slug: 'kng-rb-120',
  },
  {
    title: '100–800 m 超长盘管连续清管冲洗',
    text: '通过 KNG-GC 高分子海绵球配合 70–75 ℃ 无磷热脱脂剂循环冲洗，流体压力反馈自动换向，一次完成长盘管内壁洁净处理。',
    slug: 'kng-gc',
  },
  {
    title: '不锈钢管外壁零化学药剂在线清洗干燥',
    text: 'KNWZ6-45 直接安装于冷轧、冷拔或精整机组之后，以 ＞60 ℃、＞2 MPa 纯热水高压冲刷并经两级风刀吹干，光洁度达 Ra ≤ 1.6。',
    slug: 'knwz6-45',
  },
]

export const revalidate = 60

export default async function ZhSolutionsPage() {
  const products = await getBackendProducts('zh')
  const getProduct = (slug: string) => products.find((p) => p.slug === slug)
  return (
    <>
      <PageHero
        locale="zh"
        crumb="解决方案"
        eyebrow="应用场景"
        title="按行业与工序定制金属管材清洗方案"
        text="围绕半导体高纯管路、航空航天精密配管、液压长直导管及特种耐蚀合金管材工况，提供工艺验证到整线集成一体化方案。"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">重点服务行业</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {INDUSTRIES_ZH.map((n, i) => (
            <Reveal as="li" key={n.title} delay={i * 70} className="rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <h3 className="font-display text-xl font-extrabold text-navy">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.text}</p>
              <p className="mt-4 flex flex-wrap gap-2 text-sm">
                {n.products.map((s) => (
                  <Link key={s} href={`/zh/products/${s}`} className="rounded border border-border px-2.5 py-1 font-semibold text-primary hover:border-primary">
                    {getProduct(s)?.code}
                  </Link>
                ))}
              </p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="border-y border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">典型工艺场景</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {SCENARIOS_ZH.map((s, i) => (
              <Reveal key={s.title} delay={i * 70} className="flex flex-col gap-2 rounded-xl border border-border bg-white p-6">
                <h3 className="font-display text-lg font-extrabold text-navy">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                <Link href={`/zh/products/${s.slug}`} className="text-sm font-semibold text-primary hover:underline">
                  查看 {getProduct(s.slug)?.code} 详细参数
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">项目合作流程</h2>
        <WorkflowSteps locale="zh" />
      </section>
    </>
  )
}
