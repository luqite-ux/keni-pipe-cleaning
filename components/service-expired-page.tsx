import Link from 'next/link'

export function ServiceExpiredPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-white px-4 py-20">
      <div className="max-w-lg rounded-xl border border-border bg-white p-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Service Notice</p>
        <h1 className="mt-3 font-display text-2xl font-extrabold text-navy md:text-3xl">
          Website Service Temporarily Suspended
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Public access for this storefront is currently paused pending service renewal. Administrators may still sign in through the management portal.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/admin"
            className="rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:border-primary"
          >
            Administrator Portal
          </Link>
          <a
            href="mailto:info@kenipipecleaning.com"
            className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  )
}
