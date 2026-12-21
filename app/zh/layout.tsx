import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: '宁波科尼 KNG 精密金属管材清洗设备 | 管内壁与外壁清洗装备厂家',
    template: '%s | 宁波科尼 KNG',
  },
  description:
    '宁波科尼管洁净科技有限公司（KNG）专注金属管材内外壁清洗装备研发与制造，覆盖φ6–φ120mm管径、6–60m长直管与100–800m盘管，清洁度≥98%。',
}

export default function ZhLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
