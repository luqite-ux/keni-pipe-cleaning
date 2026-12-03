export type Product = {
  slug: string
  code: string
  name: string
  short: string
  category: string
  categorySlug: string
  image: string
  tags: string[]
  summary: string
  features: string[]
  specs: [string, string][]
  applications: string[]
  advantages: string[]
  patents?: string[]
  variants?: { code: string; note: string }[]
  bore: [number, number]
  mode: 'inner' | 'outer'
  coil?: boolean
  seoTitle?: string | null
  seoDescription?: string | null
}
