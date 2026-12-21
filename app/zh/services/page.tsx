import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WorkflowSteps } from '@/components/workflow-steps'
import { buildLocaleAlternates } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '技术与运维服务',
  description: '宁波科尼提供客户来料工艺试洗验证、上下游产线集成设计、成套装备安装调试及长期备件维保服务。',
  alternates: buildLocaleAlternates('/services', 'zh'),
}

const SERVICES_ZH = [
  {
    title: '工艺验证与来料试洗',
    text: '采用客户来料管样开展小批量试洗与清洗前后洁净度对比，固化工艺参数后再定制装备，有效规避投产返工风险。',
  },
  {
    title: '上下游产线集成设计',
    text: '无缝对接拉拔、退火、精整与包装等上下游工序，依据客户生产节拍与现场布局提供整线联动方案，而非孤立单机。',
  },
  {
    title: '出厂全检与现场安装调试',
    text: '每台设备出厂前完成 100% 空载试机、0.7–1.0 MPa 压力试验与带料试洗，并按项目合同提供现场安装调试与操作培训。',
  },
  {
    title: '工业管道清洗与长期维保支持',
    text: '5 名专职售后技术服务工程师提供设备维保、可变径毛刷与海绵球等备件耗材供应、持续工艺优化及免费清洗技术咨询。',
  },
]

export default function ZhServicesPage() {
  return (
    <>
      <PageHero locale="zh" crumb="技术服务" eyebrow="全周期服务模式" title="不止交付单台设备，更保障产线长期洁净达标" />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2">
          {SERVICES_ZH.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className="rounded-xl border border-border bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <h2 className="font-display text-xl font-extrabold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>
      <section className="border-t border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">从来料试洗到产线交付</h2>
          <WorkflowSteps locale="zh" />
          <Link href="/zh/contact" className="mt-10 inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-cyan">
            预约来料试洗评估
          </Link>
        </div>
      </section>
    </>
  )
}
