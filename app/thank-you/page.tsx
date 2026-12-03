import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Thank You',
  robots: { index: false },
}

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden="true" />
      <h1 className="font-display text-4xl font-extrabold text-navy">Thank you</h1>
      <p className="text-muted-foreground">Your request has been received. Our engineers will reply with a machine recommendation and trial plan.</p>
      <Link href="/products" className="inline-flex h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-cyan">
        Back to products
      </Link>
    </section>
  )
}
