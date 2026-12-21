import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { EngineeringBento } from '@/components/engineering-bento'
import { FacilityChapters } from '@/components/facility-chapters'
import { buildLocaleAlternates, LAB_ZH, MACHINING_ZH } from '@/lib/i18n'

export const metadata: Metadata = {
  title: '制造与检测实力',
  description: '宁波科尼 600㎡ 制造基地自主 CNC 机加工设备、12台套洁净度检测试验室仪器与出厂检验标准。',
  alternates: buildLocaleAlternates('/capabilities', 'zh'),
}

export default function ZhCapabilitiesPage() {
  return (
    <>
      <PageHero
        locale="zh"
        crumb="制造实力"
        eyebrow="研发、加工与品控"
        title="自主设计加工、整机装配与出厂检验一体化"
        text="宁波镇海 600 ㎡ 厂区（300 ㎡ + 300 ㎡），配备 3 名高级机械工程师、2 名自动化电气工程师与 5 名专职售后技术服务工程师。"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <EngineeringBento locale="zh" />
      </section>
      <section className="border-y border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-border p-6">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-navy">主要生产加工设备（14 台）</h2>
            <table className="w-full text-sm">
              <tbody>
                {MACHINING_ZH.map(([n, q]) => (
                  <tr key={n} className="border-b border-border last:border-0">
                    <th scope="row" className="py-2.5 text-left font-medium text-navy">
                      {n}
                    </th>
                    <td className="py-2.5 text-right font-bold text-primary">{q}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border border-border p-6">
            <h2 className="mb-4 font-display text-2xl font-extrabold text-navy">洁净度检测试验室设备</h2>
            <table className="w-full text-sm">
              <tbody>
                {LAB_ZH.map(([m, d]) => (
                  <tr key={m} className="border-b border-border last:border-0">
                    <th scope="row" className="py-2.5 text-left font-bold text-navy">
                      {m}
                    </th>
                    <td className="py-2.5 text-right text-muted-foreground">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-3 font-display text-3xl font-extrabold text-navy">每台设备出厂必检流程</h2>
        <ul className="mb-12 grid gap-4 md:grid-cols-3">
          {['100% 出厂空载试机运行', '0.7–1.0 MPa 管路与密封压力试验', '真实管材来料带料试洗验收'].map((t) => (
            <li key={t} className="rounded-xl border border-border bg-white p-5 font-display text-lg font-extrabold text-navy">
              {t}
            </li>
          ))}
        </ul>
        <h2 className="mb-8 font-display text-3xl font-extrabold text-navy">厂区五大核心功能分区</h2>
        <FacilityChapters locale="zh" />
      </section>
    </>
  )
}
