import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: '提交成功',
  robots: { index: false },
}

export default function ZhThankYouPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden="true" />
      <h1 className="font-display text-4xl font-extrabold text-navy">感谢您的咨询</h1>
      <p className="text-muted-foreground">我们已收到您的设备选型与试洗需求，工程团队将尽快与您对接并反馈推荐机型与试洗方案。</p>
      <Link href="/zh/products" className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-cyan">
        返回清洗设备列表
      </Link>
    </section>
  )
}
