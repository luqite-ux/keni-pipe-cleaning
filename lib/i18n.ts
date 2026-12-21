import type { Metadata } from 'next'
import { COMPANY, IMG, type Cert } from '@/lib/site'

export type Locale = 'en' | 'zh'

export function isZhPath(pathname: string | null | undefined): boolean {
  if (!pathname) return false
  return pathname === '/zh' || pathname.startsWith('/zh/')
}

export function getLocaleFromPathname(pathname: string | null | undefined): Locale {
  return isZhPath(pathname) ? 'zh' : 'en'
}

export function stripLocalePrefix(pathname: string): { locale: Locale; basePath: string } {
  if (pathname === '/zh') return { locale: 'zh', basePath: '/' }
  if (pathname.startsWith('/zh/')) return { locale: 'zh', basePath: pathname.slice(3) || '/' }
  return { locale: 'en', basePath: pathname || '/' }
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (locale === 'en') return normalized
  if (normalized === '/') return '/zh'
  if (normalized === '/zh' || normalized.startsWith('/zh/')) return normalized
  return `/zh${normalized}`
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const { basePath } = stripLocalePrefix(pathname || '/')
  return localizePath(basePath, targetLocale)
}

export function buildLocaleAlternates(basePath: string, locale: Locale): NonNullable<Metadata['alternates']> {
  const enPath = localizePath(basePath, 'en')
  const zhPath = localizePath(basePath, 'zh')
  return {
    canonical: locale === 'zh' ? zhPath : enPath,
    languages: {
      en: enPath,
      'zh-CN': zhPath,
      'x-default': enPath,
    },
  }
}

export const NAV_BY_LOCALE: Record<Locale, Array<{ href: string; label: string; mega?: boolean }>> = {
  en: [
    { href: '/products', label: 'Products', mega: true },
    { href: '/solutions', label: 'Solutions' },
    { href: '/capabilities', label: 'Capabilities' },
    { href: '/certifications', label: 'Certifications' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About' },
    { href: '/faq', label: 'FAQ' },
    { href: '/news', label: 'News' },
    { href: '/contact', label: 'Contact' },
  ],
  zh: [
    { href: '/products', label: '清洗设备', mega: true },
    { href: '/solutions', label: '解决方案' },
    { href: '/capabilities', label: '制造实力' },
    { href: '/certifications', label: '资质专利' },
    { href: '/services', label: '技术服务' },
    { href: '/about', label: '关于科尼' },
    { href: '/faq', label: '常见问题' },
    { href: '/news', label: '新闻动态' },
    { href: '/contact', label: '联系我们' },
  ],
}

export const COMPANY_BY_LOCALE: Record<
  Locale,
  {
    legal: string
    brand: string
    address: string
    topBar: string
    footerTagline: string
    copyright: (year: number) => string
  }
> = {
  en: {
    legal: COMPANY.legal,
    brand: COMPANY.brand,
    address: COMPANY.address,
    topBar: 'Precision metal pipe inner-wall and outer-wall cleaning equipment · Ningbo, China',
    footerTagline: 'Specialist manufacturer of precision metal pipe inner-wall and outer-wall cleaning equipment, established 2014.',
    copyright: (year) => `Copyright © ${year} Ningbo Keni Pipe Cleaning Technology Co., Ltd. All rights reserved.`,
  },
  zh: {
    legal: '宁波科尼管洁净科技有限公司',
    brand: 'KNG 科尼管',
    address: '浙江省宁波市镇海区澥浦镇庙戴路192号（红火炬西侧二楼一幢）',
    topBar: '专注精密金属管材内外壁清洗装备研发与制造 · 浙江宁波',
    footerTagline: '宁波科尼管洁净科技有限公司（始于2014年），国家高新技术企业，专注金属管材内外壁精密清洗装备研发与制造。',
    copyright: (year) => `版权所有 © ${year} 宁波科尼管洁净科技有限公司。保留所有权利。`,
  },
}

export const HERO_SLIDES_BY_LOCALE: Record<
  Locale,
  Array<{
    image: string
    alt: string
    side: 'left' | 'right'
    tone: 'dark'
    eyebrow: string
    title: string
    text: string
    cta: { href: string; label: string }
    secondaryCta: string
  }>
> = {
  en: [
    {
      image: IMG.banner1,
      alt: 'KNG-RB-120 reciprocating brush pipe inner-wall cleaning system real workshop view',
      side: 'left',
      tone: 'dark',
      eyebrow: 'Inner-wall cleaning',
      title: 'Brush-clean bores from φ6 to φ120 mm',
      text: 'Physical brush abrasion replaces acid pickling on straight tube up to 60 m, with variable-frequency speed control.',
      cta: { href: '/products/kng-rb-120', label: 'Explore KNG-RB-120' },
      secondaryCta: 'Request a sample trial',
    },
    {
      image: IMG.banner2,
      alt: 'KNG-GC polymer sponge-ball pipe degreasing and flushing system in operation',
      side: 'right',
      tone: 'dark',
      eyebrow: 'GC sponge pigging',
      title: 'Degrease coiled pipe up to 800 m',
      text: 'Fluid-driven polymer sponge balls and phosphorus-free degreaser reverse automatically on pressure feedback.',
      cta: { href: '/products/kng-gc', label: 'Explore KNG-GC' },
      secondaryCta: 'Request a sample trial',
    },
    {
      image: IMG.banner3,
      alt: 'KNWZ6-45 in-line stainless steel pipe outer-wall cleaning machine and KNG assembly bay',
      side: 'left',
      tone: 'dark',
      eyebrow: 'Outer-wall cleaning',
      title: 'Chemical-free hot-water jet, built into your line',
      text: 'Pure hot water above 60 °C at over 2 MPa and a two-stage air knife leave stainless tube dry at Ra ≤ 1.6.',
      cta: { href: '/products/knwz6-45', label: 'Explore KNWZ6-45' },
      secondaryCta: 'Request a sample trial',
    },
  ],
  zh: [
    {
      image: IMG.banner1,
      alt: 'KNG-RB-120 管内壁高速往复式毛刷清洗成套设备实拍',
      side: 'left',
      tone: 'dark',
      eyebrow: '管内壁高速毛刷清洗',
      title: 'φ6–φ120 mm 管内壁高速往复物理刷洗',
      text: '采用专利旋转刷头高速往复研磨，替代传统酸洗与化学浸泡，适配 6–60 m 长直管，变频调速、清洁度 ≥ 98%。',
      cta: { href: '/products/kng-rb-120', label: '了解 KNG-RB-120' },
      secondaryCta: '预约来料试洗',
    },
    {
      image: IMG.banner2,
      alt: 'KNG-GC 高分子海绵球配合脱脂剂冲洗成套设备实拍',
      side: 'right',
      tone: 'dark',
      eyebrow: 'GC 海绵球清管工艺',
      title: '100–800 m 长盘管与光亮管内壁自动脱脂',
      text: '脱脂液流体驱动高分子海绵球面接触擦洗，压力反馈自动换向，搭配无磷热脱脂剂，直管与超长盘管一次达标。',
      cta: { href: '/products/kng-gc', label: '了解 KNG-GC' },
      secondaryCta: '预约来料试洗',
    },
    {
      image: IMG.banner3,
      alt: 'KNWZ6-45 不锈钢管在线外壁清洗机及整机装配调试车间实拍',
      side: 'left',
      tone: 'dark',
      eyebrow: '不锈钢管在线外壁清洗',
      title: '零化学药剂高压热水冲洗，无缝串入产线',
      text: '＞60 ℃、＞2 MPa 纯热水高压冲刷配合两级浮动式环形风刀吹干，无残留无二次污染，表面光洁度达 Ra ≤ 1.6。',
      cta: { href: '/products/knwz6-45', label: '了解 KNWZ6-45' },
      secondaryCta: '预约来料试洗',
    },
  ],
}

export const KPIS_BY_LOCALE = {
  en: [
    { value: 2014, label: 'Established', suffix: '', prefix: '' },
    { value: 600, label: 'Facility', suffix: ' m²', prefix: '' },
    { value: 120, label: 'Bore Coverage', suffix: ' mm', prefix: 'φ6–φ' },
    { value: 98, label: 'Cleanliness Target', suffix: '%', prefix: '≥' },
    { value: 15, label: 'Granted Patents', suffix: '', prefix: '' },
  ],
  zh: [
    { value: 2014, label: '成立年份', suffix: '年', prefix: '' },
    { value: 600, label: '制造与调试基地', suffix: ' ㎡', prefix: '' },
    { value: 120, label: '覆盖清洗管径', suffix: ' mm', prefix: 'φ6–φ' },
    { value: 98, label: '清洁度指标', suffix: '%', prefix: '≥' },
    { value: 15, label: '已授权国家专利', suffix: '项', prefix: '' },
  ],
} as const

export const PROCESSES_ZH = [
  {
    code: 'FSB',
    title: '软轴毛刷物理研磨（FSB）',
    image: IMG.rb120,
    alt: 'KNG-RB-120 管内壁高速往复式毛刷清洗成套设备',
    text: '高速往复旋转毛刷自适应管径，物理剥离高粘度轧制油与碳化油污，替代传统酸洗，覆盖 φ6–φ120 mm、6–60 m 长直管。',
    href: '/products/kng-rb-120',
    cta: '查看 KNG-RB-120',
  },
  {
    code: 'GC · PIG',
    title: '海绵球清管冲洗（GC / PIG）',
    image: IMG.gc,
    alt: 'KNG-GC 高分子海绵球配合脱脂剂冲洗成套设备',
    text: '脱脂液流体驱动高分子海绵球面接触擦洗管壁，压力反馈自动换向，适配高光洁度直管及 100–800 m 超长盘管。',
    href: '/products/kng-gc',
    cta: '查看 KNG-GC',
  },
  {
    code: 'HC',
    title: '水力空化与高压热水（HC）',
    image: IMG.knwz,
    alt: 'KNWZ6-45 不锈钢管在线外壁清洗机',
    text: '结合水力空化微射流与 ＞60 ℃、＞2 MPa 纯热水高压冲刷，不加化学药剂即可去除外壁油膜，满足 Ra ≤ 1.6 表面要求。',
    href: '/products/knwz6-45',
    cta: '查看 KNWZ6-45',
  },
]

export const INDUSTRIES_ZH = [
  {
    title: '半导体高纯管路',
    text: '面向高纯气体与化学品输送精密管材，在光亮退火与洁净包装前实现高标准内壁除油与微粒控制。',
    products: ['kng-gc', 'knn6-35'],
  },
  {
    title: '航空航天精密配管',
    text: '针对钛合金、高镍合金等难洗精密导管，无酸洗彻底去除冷轧冷拔润滑剂与氧化残留。',
    products: ['knn6-35', 'kng-rb-120'],
  },
  {
    title: '液压系统长直导管',
    text: '覆盖最长 60 m 液压精密直管内壁高速刷洗与外壁在线除油，避免残留杂质污染阀组与泵体。',
    products: ['kng-rb-120', 'knwz6-45'],
  },
  {
    title: '特种耐蚀合金管材',
    text: '适配奥氏体不锈钢、双相不锈钢、锆合金、镍基合金及铜合金管材，稳定衔接热处理与精整工序。',
    products: ['knn6-35', 'kng-gc'],
  },
]

export const CERTS_ZH: Array<Omit<Cert, 'group'> & { group: string }> = [
  {
    id: 'high-tech',
    title: '国家高新技术企业',
    short: '深耕金属管道精密清洗技术研发与成套装备制造。',
    number: 'GR202333101403',
    validity: '2023年12月8日发证 · 有效期三年',
    scope: '金属管道清洗技术研发与清洗成套设备制造',
    detail: '国家高新技术企业认定重点考核企业核心知识产权、研发投入与专业技术团队配置，印证宁波科尼以工艺研发驱动装备制造的长期实力。',
    group: '企业认定',
  },
  {
    id: 'iso-9001',
    title: 'ISO 9001:2015 质量管理体系认证',
    short: '通过 GB/T 19001-2016 / ISO 9001:2015 质量体系认证。',
    number: 'HBC23Q0383R0S',
    validity: '2023-04-21 至 2026-04-20',
    scope: '管道清洗设备的研发、销售',
    detail: '覆盖管道清洗设备的研发、设计与销售全过程质量管控，严格执行出厂前空载试机、压力试验与带料试洗检验标准。',
    group: '管理体系',
  },
  {
    id: 'ip-mgmt',
    title: 'GB/T 29490-2013 知识产权管理体系认证',
    short: '规范化管理专利布局与核心工艺技术秘密。',
    number: '483IP20230065R0S',
    validity: '有效期至 2026-04-17',
    scope: '企业知识产权全生命周期管理',
    detail: '依据国家《企业知识产权管理规范》建立完善的专利研发、保护、运用与转化体系，保障核心清洗工艺与结构设计自主可控。',
    group: '管理体系',
  },
  {
    id: 'tech-sme',
    title: '国家科技型中小企业',
    short: '2022–2024 连续入库国家科技型中小企业。',
    number: '202333021100004257',
    validity: '2023年入库登记',
    scope: '科技型中小企业评价入库',
    detail: '国家科技型中小企业入库认定体现企业在管材清洗细分赛道持续开展工艺创新与自主研发的能力。',
    group: '企业认定',
  },
  {
    id: 'rd-center',
    title: '创新型中小企业 · 镇海区企业技术研发中心',
    short: '2026年获评镇海区企业工程技术研发中心。',
    number: '2026年度认定',
    validity: '2026年获评',
    scope: '创新型中小企业及镇海区企业工程技术研发中心',
    detail: '依托镇海区企业工程技术研发中心平台，持续攻关 φ25 mm 以内小口径长管、盘管及异形管清洗—检测闭环技术。',
    group: '企业认定',
  },
  {
    id: 'credit',
    title: 'AAA 级企业信用与诚信荣誉',
    short: '六项 AAA 级信用荣誉，2022年度纳税信用 B 级（90分）。',
    number: '6 项 AAA 级评定',
    validity: '2022年度纳税信用 B 级 · 90分',
    scope: '企业信用等级、资信、诚信经营示范、质量服务诚信、重合同守信用、诚信供应商',
    detail: '荣获企业信用等级 AAA、企业资信 AAA、诚信经营示范 AAA、质量服务诚信 AAA、重合同守信用 AAA 及诚信供应商 AAA 评定。',
    group: '信用荣誉',
  },
  {
    id: 'ip',
    title: 'KNG 科尼管注册商标与 15 项授权国家专利',
    short: '第 7 类机械设备注册商标，累计申请专利 48 项（已授权 15 项）。',
    number: '含 2023109370535 · ZL2024213497435',
    validity: '第7类注册商标 · 15项已授权国家专利',
    scope: '管材清洗工艺、海绵球清管、刷头装置、吊装送料、在线过滤与密封检测',
    detail: '“KNG 科尼管”为第 7 类机械设备注册商标；专利覆盖管清洗刷头装置（2023109370535）、槽式吊装送料机构（ZL2024213497435）、海绵 PIG 清洗干燥、上料测长与密封泄漏预警等核心方向。',
    group: '知识产权',
  },
]

export const BAYS_ZH = [
  {
    title: '机加工车间',
    image: IMG.gate,
    text: '配备 850 加工中心、线切割、数控车床、普通铣床、带锯床与喷砂机，核心零部件自主加工，精度与交期可控。',
  },
  {
    title: '整机装配与调试车间',
    image: IMG.assembly,
    text: '完成机架、水箱、辊道、毛刷驱动模块与换向阀组的整机装配，并进行出厂前空载运行与带料联动调试。',
  },
  {
    title: '电气控制装配区',
    image: IMG.knn,
    text: '专注 PLC 控制柜、触摸屏 HMI、变频调速系统、压力反馈传感回路及产线安全联锁电控集成。',
  },
  {
    title: '检测试验室',
    image: IMG.manifoldBay,
    text: '承担客户来料小批量试洗与洁净度比对，并配备油液颗粒计数器、分光光度计与 3800 万像素显微镜及 0.7–1.0 MPa 试压检验。',
  },
  {
    title: '备件与耗材仓储区',
    image: IMG.inspectionBay,
    text: '常备可变径旋转毛刷、高分子海绵球、管密封件与常用易损备件，保障客户产线长期稳定运行与快速响应。',
  },
]

export const WORKFLOW_ZH = [
  {
    title: '寄送管样与工况沟通',
    text: '提供管材材质、内外径、长度、污染物类型及目标洁净度要求，寄送管样预约试洗评估。',
  },
  {
    title: '来料试洗与工艺固化',
    text: '采用对应 KNG 工艺开展小批量试洗并对比清洗前后洁净度，固化工艺参数后再定制设备方案。',
  },
  {
    title: '自主加工与出厂检验',
    text: '单机常规交期 30–45 天、成套产线 60–120 天；出厂前 100% 完成空载试机、0.7–1.0 MPa 压力试验与带料试洗。',
  },
  {
    title: '产线集成与运维支持',
    text: '对接拉拔、退火、精整、包装上下游工序安装调试与操作培训，并提供长期备件供应与工艺优化支持。',
  },
]

export const MACHINING_ZH: [string, string][] = [
  ['加工中心（850，皖南）', '1 台'],
  ['高速雕刻机（650，德米）', '1 台'],
  ['线切割（7760 / 7750 / 7730，泰州）', '3 台'],
  ['数控车床（6132 / 6140 / 6150，宝铂/云机/金火）', '3 台'],
  ['普通铣床（6150 / 5号 / 4号，宝鸡/台正/嘉信捷）', '4 台'],
  ['带锯床（4230，慧龙）', '1 台'],
  ['喷砂机（1090，明辉）', '1 台'],
]

export const LAB_ZH: [string, string][] = [
  ['HM-YZ', '油液颗粒计数器'],
  ['721G-100', '可见分光光度计'],
  ['3800 万像素', '工业电子显微镜'],
  ['LUYOR-3130', '荧光检漏灯'],
  ['DR101', '固溶物浓度计'],
  ['FA1204-PRO', '万分之一分析天平'],
  ['YP200002B', '精密电子天平'],
  ['FLUKE F971', '工业测温仪'],
]

export const FAQ_CATEGORIES_ZH = [
  {
    id: 'products',
    label: '产品与规格',
    items: [
      {
        q: '宁波科尼提供哪些管材清洗设备和服务？',
        a: '核心设备包括四款：① KNG-RB-120 管内壁高速往复式毛刷清洗成套设备（φ6–φ120 mm，直管 6–60 m）；② KNG-GC 高分子海绵球配合脱脂剂冲洗设备（φ8–φ38 mm，直管 6–25 m、盘管 100–800 m）；③ KNN6-35 小口径钢管内壁自动清洗机（φ6–φ35 mm）；④ KNWZ6-45 不锈钢管在线外壁清洗机（外径 φ6–φ45 mm）。另提供工业管道清洗与设备维护服务。',
      },
      {
        q: '能按管材规格和洁净度要求定制吗？',
        a: '可以。我们根据管径、管长、壁厚、材质、污染物类型、目标洁净度及产能节拍，确定清洗工艺、设备选型和工位配置。针对小口径、长直管、盘管、U 形管和换热管等难清洗管材，可先用客户来料试洗，再固化工艺参数。',
      },
      {
        q: '选型前可以先验证清洗效果吗？',
        a: '可以。我们可用客户提供的管样开展小批量试洗，对比清洗前后的洁净度。试洗结果可直接用于确认清洗工艺与设备选型。',
      },
      {
        q: '选型时可以核对哪些技术参数？',
        a: '可按机型核对适用管径与管长、清洗方式、清洗介质、装机功率及工位配置等。定制项目的配置与验收指标根据管样、试洗结果及产线要求共同确认。',
      },
      {
        q: '设备主要适用于哪些行业和工序？',
        a: '典型场景包括半导体高纯管路、航空航天配管、液压导管和特种合金精密管材。可用于冷轧或拉拔后的管材清洗，以及管路系统投运前的洁净度管控。适用材质包括不锈钢、镍基、钛、锆和铜合金，具体按机型与工况选型。',
      },
      {
        q: '清洗设备可以接入现有生产线吗？',
        a: '可以。我们可对接拉拔、退火、精整及包装等上下游工序，按现有产线节拍与现场布局条件设计整线，确定各工位与联动配置。',
      },
      {
        q: '毛刷、海绵球和热水冲洗分别适合哪些工况？',
        a: '高速往复毛刷适合长直管内壁的黏稠轧制油或碳化油污；高分子海绵球配合脱脂液适合高光洁度管材及超长盘管内壁；高压纯热水冲洗适合不锈钢管外壁在线无化学药剂清洗。具体清洗效果可通过来料试洗验证。',
      },
    ],
  },
  {
    id: 'moq',
    label: '起订量与报价',
    items: [
      {
        q: '清洗设备的最小起订量是多少？',
        a: '标准清洗设备最小起订量为 1 台（套）。成套清洗产线按项目配置报价，清洗耗材的订购数量可在询价时一并确认。',
      },
      {
        q: '定制设备报价需要提供哪些信息？',
        a: '请提供管径、管长、壁厚、材质、主要污染物、目标洁净度和产能节拍。若需接入现有产线，请一并提供现场工位及上下游设备信息，便于确认工艺和设备配置。',
      },
      {
        q: '报价包含运输、安装和培训吗？',
        a: '成套装备交付可包括现场安装调试与操作人员培训。包装、运输、税费及现场服务的具体范围以项目报价单或合同约定为准。',
      },
      {
        q: '可以为多台设备或整条产线统一报价吗？',
        a: '可以。我们可按所需设备数量、工位配置和现场服务范围提供整线或批量项目报价，具体价格与交付安排以书面报价单为准。',
      },
      {
        q: '报价有效期和付款条件如何确认？',
        a: '报价有效期、付款节点及结算条件以书面报价单或合同约定为准。若管材规格或供货范围发生变化，可按更新后的技术方案重新确认报价。',
      },
    ],
  },
  {
    id: 'trials',
    label: '样品与试洗',
    items: [
      {
        q: '如何提交管样并预约试洗？',
        a: '可致电 +86 159 6892 7075 或 0574-87602809 预约，并提供管样、材质证明和目标洁净度要求。如需寄送管样，请先联系确认样品规格、数量及收件信息。',
      },
      {
        q: '来料试洗或耗材打样如何收费？',
        a: '我们提供免费清洗技术咨询，可先沟通管材工况与试洗目标；具体试洗费用及结算方式在预约试洗或确认打样方案时核实。',
      },
      {
        q: '来料试洗需要多久？',
        a: '试洗周期将在收到管样，并确认样品数量、污染情况和检测要求后明确排期。',
      },
      {
        q: '定制设备在制造前如何确认清洗工艺？',
        a: '先用客户来料开展小批量试洗并比对清洗前后洁净度，固化工艺参数后再定制制造，并结合管径、管长与目标产能确定工位配置。',
      },
      {
        q: '试洗结果如何用于设备验收？',
        a: '试洗结果可作为确定工艺参数和验收洁净度指标的依据。具体验收用料、检测方法及判定标准可在项目技术协议中明确约定。',
      },
    ],
  },
  {
    id: 'delivery',
    label: '产能与交期',
    items: [
      {
        q: '单机和成套清洗线的交期分别是多久？',
        a: '常规标准单机交期为 30–45 天；成套清洗生产线交期为 60–120 天（含设计、制造、厂内调试及现场安装调试）。具体交期以项目排产和合同约定为准。',
      },
      {
        q: '标准单机和成套线的产能是多少？',
        a: '现有单班配置下，标准单机月产约 2–3 台（套）；成套线按项目排产，单季可交付约 1–2 条。批量订单的交付安排以当期排产为准。',
      },
      {
        q: '哪些因素会影响项目交期？',
        a: '设备定制范围、工位数量、当前车间排产以及现场安装调试条件都会影响项目交期，确认订单时将结合您的计划投产日期统筹安排。',
      },
      {
        q: '有指定投产日期时，可以申请加急吗？',
        a: '询价时请提供目标到货或投产日期。能否加急需结合设备配置、厂内试机和现场调试要求以及当期排产综合评估确认。',
      },
      {
        q: '项目进度可以按哪些节点确认？',
        a: '可按设计出图、零部件加工、整机装配、空载试机、带料试洗及出厂检验等关键节点确认进度，反馈方式和频率可在项目启动时约定。',
      },
    ],
  },
  {
    id: 'quality',
    label: '质检与服务',
    items: [
      {
        q: '设备出厂前会做哪些检验？',
        a: '每台设备出厂前均 100% 进行空载试机、0.7–1.0 MPa 压力试验和带料试洗。公司配有油液颗粒计数器（HM-YZ）、可见分光光度计（721G-100）和 3800 万像素工业电子显微镜等检测设备，可按项目要求开展检测。',
      },
      {
        q: '可以安排客户或第三方到厂验收吗？',
        a: '可以。如需到厂验收或委托第三方检验，请在项目确认时提出，并提前约定验收时间、检测项目、判定标准和相关安排。',
      },
      {
        q: '可以提供哪些出厂检验或洁净度资料？',
        a: '出厂检验涵盖空载试机、压力试验与带料试洗记录；如需书面检测报告或洁净度测试数据，可在项目技术协议中明确交付资料清单。',
      },
      {
        q: '设备运行中出现问题，如何获得技术与维保支持？',
        a: '请致电 +86 159 6892 7075 并提供设备型号、故障现象与运行工况。公司拥有 5 名专职售后技术服务工程师，提供设备维保、备件供应及持续清洗工艺优化支持。',
      },
    ],
  },
]

export const UI_TEXT = {
  en: {
    skipToContent: 'Skip to content',
    home: 'Home',
    quoteBasket: 'Quote Basket',
    openMenu: 'Open menu',
    menuTitle: 'Menu',
    itemsCount: (n: number) => `${n} items`,
    footerEquipment: 'Equipment',
    footerCompany: 'Company',
    footerContact: 'Contact',
    footerPrivacy: 'Privacy Policy',
    mobileLabel: 'Mobile',
    landlineLabel: 'Landline',
    innerWall: 'Inner wall',
    outerWall: 'Outer wall',
    innerWallSeries: 'Inner-wall series',
    outerWallSeries: 'Outer-wall series',
    innerWallCleaning: 'Inner-Wall Cleaning',
    outerWallCleaning: 'Outer-Wall Cleaning',
    allEquipment: 'All Equipment',
    viewAllProducts: 'View all products',
    allProducts: 'All products',
    addToQuote: 'Add to Quote',
    inQuoteBasket: 'In Quote Basket',
    specs: 'Specs',
    details: 'details',
    prevSlide: 'Previous slide',
    nextSlide: 'Next slide',
    pauseSlideshow: 'Pause slideshow',
    playSlideshow: 'Play slideshow',
    chooseSlide: 'Choose slide',
    goToSlide: (n: number) => `Go to slide ${n}`,
    bayLabel: (n: number) => `Bay ${n}`,
    bayCounter: (cur: number, total: number) => `Bay ${cur} / ${total}`,
    certNo: 'No.',
    certTerm: 'Term',
    inspectDetails: 'Inspect details',
    certRecordNo: 'Certificate / record no.',
    certValidity: 'Validity',
    certScope: 'Scope',
    certOriginalNote: 'Original documents are available on request via the contact page.',
    basketTitle: 'Quote Basket',
    basketDesc: 'Add one or more machines and send a single multi-system request.',
    basketEmpty: 'Your basket is empty. Add a machine from the product pages, or send a general request below.',
    removeFromBasket: (code: string) => `Remove ${code} from quote basket`,
    formMachines: 'Machines: ',
    formName: 'Name',
    formCompany: 'Company',
    formEmail: 'Email',
    formPhone: 'Phone',
    formMessage: 'Tube material, bore / OD, length, contamination',
    formSubmit: 'Send Request for Quotation',
    formErrorRetry: 'Submission failed. Please verify the security code and retry.',
    formErrorFallback: 'Sorry, your request could not be sent. Please email info@kenipipecleaning.com instead.',
    captchaLabel: 'Security check',
    captchaAlt: '4-character verification code',
    captchaLoading: 'Loading...',
    captchaUnavailable: 'Unavailable',
    captchaRefresh: 'Refresh verification code',
    captchaPlaceholder: '4 chars',
    captchaError: 'Failed to load verification code. Click Refresh to try again.',
    captchaHint: 'Enter the 4 characters shown in the image (case-insensitive).',
    matcherConsole: 'Selection Console',
    matcherConsoleSub: 'Filter by cleaning surface, tube geometry and diameter',
    matcherReset: 'Reset',
    matcherStep1: '1. Surface to clean',
    matcherStep2: '2. Tube form',
    matcherStraight: 'Straight',
    matcherCoiled: 'Coiled',
    matcherStep3Inner: '3. Bore diameter',
    matcherStep3Outer: '3. Outer diameter',
    matcherMatchedCount: (n: number) => `${n} matching ${n === 1 ? 'machine' : 'machines'}`,
    matcherNoMatch: 'No standard machine matches this exact combination. Send your tube specs for a custom configuration.',
    matcherCustomCta: 'Request custom configuration',
    matcherSpecLink: 'Full specs',
    cncCapacityTitle: 'Self-Machined CNC Capacity',
    qcLabTitle: 'Laboratory QC Instruments',
    qcLabFootnote: 'Every machine: no-load run-in, 0.7–1.0 MPa pressure test, live trial wash.',
  },
  zh: {
    skipToContent: '跳至正文内容',
    home: '首页',
    quoteBasket: '询价清单',
    openMenu: '打开菜单',
    menuTitle: '导航菜单',
    itemsCount: (n: number) => `已选 ${n} 台设备`,
    footerEquipment: '核心设备',
    footerCompany: '关于与服务',
    footerContact: '联系方式',
    footerPrivacy: '隐私政策',
    mobileLabel: '业务手机',
    landlineLabel: '固定电话',
    innerWall: '内壁清洗',
    outerWall: '外壁清洗',
    innerWallSeries: '内壁清洗系列',
    outerWallSeries: '外壁清洗系列',
    innerWallCleaning: '钢管内壁清洗设备',
    outerWallCleaning: '钢管外壁清洗设备',
    allEquipment: '全部设备',
    viewAllProducts: '查看全部清洗设备',
    allProducts: '全部产品',
    addToQuote: '加入询价单',
    inQuoteBasket: '已加入询价单',
    specs: '详细参数',
    details: '详情',
    prevSlide: '上一张',
    nextSlide: '下一张',
    pauseSlideshow: '暂停轮播',
    playSlideshow: '播放轮播',
    chooseSlide: '切换轮播图',
    goToSlide: (n: number) => `切换到第 ${n} 张`,
    bayLabel: (n: number) => `厂区工位 ${n}`,
    bayCounter: (cur: number, total: number) => `车间区域 ${cur} / ${total}`,
    certNo: '证书编号',
    certTerm: '有效期限',
    inspectDetails: '查看详情',
    certRecordNo: '证书 / 登记编号',
    certValidity: '有效期 / 认定年份',
    certScope: '覆盖范围',
    certOriginalNote: '如需查阅原件或扫描件，欢迎通过联系页面与我们对接。',
    basketTitle: '设备询价清单',
    basketDesc: '可添加多台意向设备，一次提交成套或单机询价需求。',
    basketEmpty: '询价清单暂未添加设备。您可从产品页选择机型，或在下方直接填写管材工况提交咨询。',
    removeFromBasket: (code: string) => `从询价单移除 ${code}`,
    formMachines: '意向机型：',
    formName: '您的姓名',
    formCompany: '公司名称',
    formEmail: '联系邮箱',
    formPhone: '联系电话',
    formMessage: '请填写管材材质、内外径、管长、污染物及目标洁净度',
    formSubmit: '提交报价 / 试洗申请',
    formErrorRetry: '提交失败，请核对图片验证码后重试。',
    formErrorFallback: '提交未能送达，请直接发送邮件至 info@kenipipecleaning.com 或致电联系。',
    captchaLabel: '图片验证码',
    captchaAlt: '4位图片验证码',
    captchaLoading: '加载中…',
    captchaUnavailable: '暂不可用',
    captchaRefresh: '刷新验证码',
    captchaPlaceholder: '输入4位字符',
    captchaError: '验证码加载失败，请点击刷新重试。',
    captchaHint: '请输入图片中显示的 4 位字符（不区分大小写）。',
    matcherConsole: '管材智能选型台',
    matcherConsoleSub: '按清洗表面、管材形态与管径范围快速匹配适用机型',
    matcherReset: '重置条件',
    matcherStep1: '1. 清洗表面',
    matcherStep2: '2. 管材形态',
    matcherStraight: '直管',
    matcherCoiled: '盘管',
    matcherStep3Inner: '3. 目标内径范围',
    matcherStep3Outer: '3. 目标外径范围',
    matcherMatchedCount: (n: number) => `已匹配 ${n} 款适用设备`,
    matcherNoMatch: '当前条件暂无标准现货机型匹配，欢迎提交管材工况获取定制方案。',
    matcherCustomCta: '申请非标定制方案',
    matcherSpecLink: '查看参数',
    cncCapacityTitle: '关键零部件自主加工能力',
    qcLabTitle: '质检与洁净度试验室仪器',
    qcLabFootnote: '每台设备出厂前均完成 100% 空载试机、0.7–1.0 MPa 压力试验与带料试洗。',
  },
} as const
