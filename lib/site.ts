const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/keni-pipe-cleaning'

export const IMG = {
  logoDark: `${R2}/brand/kng-logo-dark.svg`,
  logoLight: `${R2}/brand/kng-logo-light.svg`,
  banner1: `${R2}/banners/banner-1.jpg`,
  banner2: `${R2}/banners/banner-2.jpg`,
  banner3: `${R2}/banners/banner-3.jpg`,
  rb120: `${R2}/products/kng-rb-120.jpg`,
  gc: `${R2}/products/kng-gc.jpg`,
  knn: `${R2}/products/knn6-35.jpg`,
  knwz: `${R2}/products/knwz6-45.jpg`,
  gate: `${R2}/facility/01-plant-gate.jpg`,
  machiningBay: `${R2}/facility/02-machining-bay.jpg`,
  manifoldBay: `${R2}/facility/03-manifold-assembly.jpg`,
  commissioningBay: `${R2}/facility/04-commissioning-line.jpg`,
  pretreatmentBay: `${R2}/facility/05-pretreatment-bay.jpg`,
  assembly: `${R2}/facility/06-control-packing.jpg`,
  inspectionBay: `${R2}/facility/07-sample-inspection.jpg`,
}

export const COMPANY = {
  legal: 'Ningbo Keni Pipe Cleaning Technology Co., Ltd.',
  brand: 'KNG',
  address: 'No. 192 Miaodai Road, Xiepu Town, Zhenhai District, Ningbo, Zhejiang, China',
  mobiles: ['+86 159 6892 7075', '+86 189 5783 3133'],
  landline: '0574-87602809',
  email: 'nbkeni@163.com',
}

export const NAV = [
  { href: '/products', label: 'Products', mega: true },
  { href: '/solutions', label: 'Solutions' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/certifications', label: 'Certifications' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/faq', label: 'FAQ' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]

export type Product = {
  slug: string
  code: string
  name: string
  short: string
  category: 'Steel Pipe Inner-Wall Cleaning Equipment' | 'Steel Pipe Outer-Wall Cleaning Equipment'
  image: string
  tags: string[]
  summary: string
  features: string[]
  specs: [string, string][]
  applications: string[]
  patents?: string[]
  variants?: { code: string; note: string }[]
  bore: [number, number]
  mode: 'inner' | 'outer'
  coil?: boolean
}

export const PRODUCTS: Product[] = [
  {
    slug: 'kng-rb-120',
    code: 'KNG-RB-120',
    name: 'High-Speed Reciprocating Brush Inner-Wall Cleaning System',
    short: 'Physical brush abrasion that replaces acid pickling for long straight tubes.',
    category: 'Steel Pipe Inner-Wall Cleaning Equipment',
    image: IMG.rb120,
    tags: ['φ6–φ120 mm', '6–60 m', '≥98% clean', '15–45 kW'],
    summary:
      'The KNG-RB-120 drives a flexible-shaft brush back and forth through the bore at high speed. Mechanical abrasion removes drawing residue, oxide and oil films without acid pickling, and a variable-frequency drive lets you tune brush speed to tube material and bore.',
    features: [
      'Physical brush abrasion replaces acid pickling',
      'VFD speed control matched to material and bore',
      'Handles a very wide bore range from φ6 to φ120 mm',
      'Straight lengths from 6 m up to 60 m',
      'Optional patented brush head and lifting feed mechanism',
    ],
    specs: [
      ['Cleaning principle', 'Physical brush abrasion (FSB flexible shaft brush)'],
      ['Bore range', 'φ6 – φ120 mm'],
      ['Straight tube length', '6 – 60 m'],
      ['Speed control', 'Variable-frequency drive (VFD)'],
      ['Cleanliness', '≥ 98%'],
      ['Typical power', '15 – 45 kW'],
      ['Optional brush head', 'Patented design, application no. 2023109370535'],
      ['Optional feed mechanism', 'Lifting feed mechanism, ZL2024213497435'],
      ['Minimum order', '1 Set'],
    ],
    applications: ['Hydraulic line tubing', 'Stainless drawn tube', 'Aerospace tubing', 'Alloy pipe pre-treatment'],
    patents: ['2023109370535', 'ZL2024213497435'],
    bore: [6, 120],
    mode: 'inner',
  },
  {
    slug: 'kng-gc',
    code: 'KNG-GC',
    name: 'Polymer Sponge-Ball Degreasing & Flushing System (GC Process)',
    short: 'Fluid-driven porous sponge ball pigging for straight and long coiled pipe.',
    category: 'Steel Pipe Inner-Wall Cleaning Equipment',
    image: IMG.gc,
    tags: ['φ8–φ38 mm', 'Coil 100–800 m', '70–75 °C', '≥98% clean'],
    summary:
      'A porous polymer sponge ball is driven through the bore by fluid, scrubbing the wall as it travels. Pressure feedback reverses the flow automatically, so the ball shuttles end to end. Phosphorus-free degreaser at 70–75 °C does the chemistry, making this the process of choice for long coiled pipe.',
    features: [
      'Sponge balls in Φ15, Φ20, Φ25 and Φ30 mm',
      'Pressure-feedback automatic flow reversal',
      'Phosphorus-free degreaser, 1:10 dilution',
      'Works on straight pipe and coils up to 800 m',
      'Bore range expandable on request',
    ],
    specs: [
      ['Cleaning principle', 'GC sponge pigging (PIG) with hot degreaser'],
      ['Sponge ball diameter', 'Φ15 / Φ20 / Φ25 / Φ30 mm'],
      ['Reversal', 'Automatic, by pressure feedback'],
      ['Degreaser', 'Phosphorus-free, 1:10 dilution'],
      ['Process temperature', '70 – 75 °C'],
      ['Straight pipe length', '6 – 25 m'],
      ['Coiled pipe length', '100 – 800 m'],
      ['Bore range', 'φ8 – φ38 mm (expandable)'],
      ['Cleanliness', '≥ 98%'],
      ['Minimum order', '1 Set'],
    ],
    applications: ['Coiled capillary tube', 'Heat-exchanger tubing', 'Semiconductor gas lines', 'Instrument tubing'],
    bore: [8, 38],
    mode: 'inner',
    coil: true,
  },
  {
    slug: 'knn6-35',
    code: 'KNN6-35',
    name: 'Small-Bore Steel Pipe Inner-Wall Automatic Cleaning Machine',
    short: 'Degreasing, rinsing and hot-air drying on one unit for bright annealing prep.',
    category: 'Steel Pipe Inner-Wall Cleaning Equipment',
    image: IMG.knn,
    tags: ['φ6–φ35 mm', '55 kW / 380 V', '≤1.0 MPa', '≥98% clean'],
    summary:
      'KNN6-35 combines primary degreasing, secondary degreasing, rinsing and hot-air drying in a single automatic machine. It prepares small-bore tube for bright annealing, including titanium, zirconium-based and nickel-based alloy tubes.',
    features: [
      'Primary and secondary degreasing stages',
      'Rinse and hot-air drying in the same unit',
      'Prepares tube for bright annealing',
      'Suited to titanium, zirconium-based and nickel-based alloys',
      'Dedicated to small bores from φ6 to φ35 mm',
    ],
    specs: [
      ['Bore range', 'φ6 – φ35 mm'],
      ['Power / voltage', '55 kW / 380 V'],
      ['Working pressure', '≤ 1.0 MPa'],
      ['Dimensions (L×W×H)', '9200 × 2100 × 965 mm'],
      ['Process', 'Primary degreasing, secondary degreasing, rinsing, hot-air drying'],
      ['Typical materials', 'Titanium, zirconium-based and nickel-based alloy tube'],
      ['Cleanliness', '≥ 98%'],
      ['Minimum order', '1 Set'],
    ],
    applications: ['Bright annealing preparation', 'Nuclear and aerospace alloy tube', 'Precision small-bore tube'],
    bore: [6, 35],
    mode: 'inner',
  },
  {
    slug: 'knwz6-45',
    code: 'KNWZ6-45',
    name: 'In-line Stainless Steel Pipe Outer-Wall Cleaning Machine',
    short: 'Chemical-free hot-water jet and air-knife drying, built to sit in your line.',
    category: 'Steel Pipe Outer-Wall Cleaning Equipment',
    image: IMG.knwz,
    tags: ['OD φ6–φ45 mm', '≤4 m/min', 'Ra ≤ 1.6', '12.5 kW'],
    summary:
      'Pure hot water above 60 °C at more than 2 MPa is sprayed from a 304 stainless jet barrel, then a two-stage floating POM / 304 air-knife blower strips the surface dry. No chemicals are used, and the machine installs directly in a drawing, annealing or finishing line.',
    features: [
      'Chemical-free: pure hot water only',
      '304 stainless steel high-pressure jet barrel',
      'Two-stage floating POM / 304 air-knife blower',
      'Semi-automatic (S) and automatic (Z) variants',
      'Compact 12.5 kW total load',
    ],
    specs: [
      ['Outer diameter', 'φ6 – φ45 mm'],
      ['Wall thickness', '1 – 5 mm'],
      ['Line speed', '≤ 4 m/min'],
      ['Surface finish', 'Ra ≤ 1.6'],
      ['Water temperature', '> 60 °C'],
      ['Jet pressure', '> 2 MPa'],
      ['Total power', '12.5 kW (8 kW heater)'],
      ['Pump', '200 m head / 2.5 m³/h'],
      ['Jet barrel', '304 stainless steel'],
      ['Drying', 'Two-stage floating POM / 304 air-knife blower'],
      ['Minimum order', '1 Set'],
    ],
    variants: [
      { code: 'KNWZ6-25S', note: 'Semi-automatic variant' },
      { code: 'KNWZ6-25Z', note: 'Automatic variant' },
    ],
    applications: ['Stainless tube mill lines', 'Drawing line exit', 'Finishing and packaging lines'],
    bore: [6, 45],
    mode: 'outer',
  },
]

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug)

export const KPIS = [
  { value: 2014, label: 'Established', suffix: '', prefix: '', format: false },
  { value: 600, label: 'Facility', suffix: ' m²', prefix: '', format: false },
  { value: 120, label: 'Bore Coverage', suffix: ' mm', prefix: 'φ6–φ', format: false },
  { value: 98, label: 'Cleanliness Target', suffix: '%', prefix: '≥', format: false },
  { value: 15, label: 'Granted Patents', suffix: '', prefix: '', format: false },
]

export type Cert = {
  id: string
  title: string
  short: string
  number: string
  validity: string
  scope: string
  detail: string
  group: 'Enterprise' | 'Management System' | 'Credit & Honors' | 'Intellectual Property'
}

export const CERTS: Cert[] = [
  {
    id: 'high-tech',
    title: 'National High-Tech Enterprise',
    short: 'Nationally recognised for sustained technology R&D.',
    number: 'GR202333101403',
    validity: 'Issued Dec 8, 2023 · 3-year term',
    scope: 'Pipe cleaning equipment R&D and manufacturing',
    detail:
      'The National High-Tech Enterprise title is granted after review of a company’s core intellectual property, R&D spending and technical staffing. It confirms KNG as an R&D-led manufacturer rather than an assembler.',
    group: 'Enterprise',
  },
  {
    id: 'iso-9001',
    title: 'ISO 9001:2015 Quality Management',
    short: 'GB/T 19001-2016 certified quality management system.',
    number: 'HBC23Q0383R0S',
    validity: 'Apr 2023 – Apr 2026',
    scope: 'R&D and sales of pipe cleaning equipment',
    detail:
      'The quality management system covers research, development and sales of pipe cleaning equipment, and is certified to ISO 9001:2015 / GB/T 19001-2016.',
    group: 'Management System',
  },
  {
    id: 'ip-mgmt',
    title: 'GB/T 29490-2013 IP Management System',
    short: 'Structured management of patents and know-how.',
    number: '483IP20230065R0S',
    validity: 'Valid through Apr 17, 2026',
    scope: 'Enterprise intellectual property management',
    detail:
      'Certification to the national standard for enterprise intellectual property management, covering creation, protection, use and management of patents and trade secrets.',
    group: 'Management System',
  },
  {
    id: 'tech-sme',
    title: 'National Technology-Based SME',
    short: 'Registered technology-based small and medium enterprise.',
    number: '202333021100004257',
    validity: 'Registered 2023',
    scope: 'Technology-based small and medium-sized enterprise',
    detail:
      'Registration as a national technology-based SME recognises a company that owns independent intellectual property and invests in technology-driven products.',
    group: 'Enterprise',
  },
  {
    id: 'rd-center',
    title: 'Innovative SME & District Engineering R&D Center',
    short: 'Zhenhai District Enterprise Engineering Technology R&D Center.',
    number: '2026 recognition',
    validity: '2026',
    scope: 'Innovative SME status and Zhenhai District enterprise engineering technology R&D center',
    detail:
      'KNG is recognised as an innovative small and medium-sized enterprise and operates a Zhenhai District enterprise engineering technology R&D center, which supports ongoing development of cleaning processes and machines.',
    group: 'Enterprise',
  },
  {
    id: 'credit',
    title: 'AAA Enterprise Credit & Integrity Honors',
    short: 'Six AAA recognitions plus a 2022 tax credit grade of B.',
    number: '6 AAA recognitions',
    validity: '2022 Tax Credit Grade B · Score 90',
    scope: 'Enterprise credit, contract and integrity standing',
    detail:
      'KNG holds six AAA enterprise credit and integrity honors, and was rated Tax Credit Grade B in 2022 with a score of 90.',
    group: 'Credit & Honors',
  },
  {
    id: 'ip',
    title: 'KNG Trademark & 15 Granted Patents',
    short: 'Class 7 registered trademark and 15 granted national patents.',
    number: 'Incl. 2023109370535 · ZL2024213497435',
    validity: 'Class 7 trademark · 15 granted patents',
    scope: 'Brand and technology protection for cleaning equipment',
    detail:
      'The KNG name is a registered Class 7 trademark. The company holds 15 granted national patents, including the brush head (application 2023109370535) and the lifting feed mechanism (ZL2024213497435) offered on the KNG-RB-120.',
    group: 'Intellectual Property',
  },
]

export const BAYS = [
  {
    title: 'Plant Entrance & Machining Bay',
    image: IMG.gate,
    text: 'The 600 m² plant at Xiepu Town opens directly onto our fabrication and machining workspace for precision pipe cleaning lines.',
  },
  {
    title: 'CNC & Gantry Fabrication Bay',
    image: IMG.machiningBay,
    text: 'Overhead gantry cranes, our 850 machining center, CNC lathes and wire EDM stations produce structural frames and manifolds.',
  },
  {
    title: 'Stainless Manifold & Actuation Assembly',
    image: IMG.manifoldBay,
    text: 'Brushed 304 stainless piping manifolds, pressure gauges and hydraulic tube clamps are fitted and alignment-checked.',
  },
  {
    title: 'Multi-Station Line Commissioning',
    image: IMG.commissioningBay,
    text: 'Complete multi-station inner-wall cleaning machines and electrical control cabinets undergo no-load and loaded commissioning.',
  },
  {
    title: 'Surface Pretreatment & Chemical Bay',
    image: IMG.pretreatmentBay,
    text: 'Dedicated sandblasting booth and IBC process fluid storage support part surface finishing prior to final assembly.',
  },
  {
    title: 'Control Cabinet Assembly & Crating Bay',
    image: IMG.assembly,
    text: 'PLC control panels, tanks, conveyors and brush drive modules are wired, inspected and crated for shipment.',
  },
  {
    title: 'Sample Trial & Pressure Test Area',
    image: IMG.inspectionBay,
    text: 'Customer pipe samples undergo trial washes here, alongside mandatory 0.7–1.0 MPa pressure tests before dispatch.',
  },
]

export const WORKFLOW = [
  {
    title: 'Send Samples',
    text: 'Share tube material, bore or OD, length and the contamination you need removed. Send sample tubes for trial cleaning.',
  },
  {
    title: 'Trial Cleaning & Report',
    text: 'We run your samples on the matching KNG process, measure the result and agree parameters with you. Trial cycle is confirmed once sample specs and contamination details are received.',
  },
  {
    title: 'Build & Factory Test',
    text: 'Your machine is machined and assembled in-house (30–45 days standalone; 60–120 days complete line), then completes a 100% no-load run-in, 0.7–1.0 MPa pressure test and live material trial wash.',
  },
  {
    title: 'Commissioning & Support',
    text: 'Integration into your drawing, annealing, finishing or packaging line, operator training, plus ongoing spare parts and maintenance support.',
  },
]

export const FAQ_CATEGORIES = [
  {
    id: 'products',
    label: 'Products & Specs',
    items: [
      {
        q: 'What tube cleaning equipment and services do you offer?',
        a: 'Four core systems: KNG-RB-120 reciprocating brush inner-wall cleaner (φ6–φ120 mm, straight 6–60 m), KNG-GC sponge-ball flushing system (φ8–φ38 mm, straight 6–25 m & coils 100–800 m), KNN6-35 small-bore automatic inner-wall machine (φ6–φ35 mm), and KNWZ6-45 in-line outer-wall machine (φ6–φ45 mm OD), plus industrial tube cleaning and maintenance support.',
      },
      {
        q: 'Can equipment be customized for my tube specifications and cleanliness requirements?',
        a: 'Yes. We size the cleaning process, machine model and station layout to your tube diameter, length, wall thickness, alloy, contamination type, target cleanliness and throughput. We also verify parameters via trial washes on customer samples.',
      },
      {
        q: 'Can I test cleaning performance before selecting equipment?',
        a: 'Yes. Small-batch cleaning trials on your submitted tube samples let us compare cleanliness before and after treatment to validate process and model selection.',
      },
      {
        q: 'What technical specifications can I review when selecting equipment?',
        a: 'You can compare compatible pipe diameter and length, cleaning principle, process media, installed electrical power and station configuration. Custom acceptance criteria are agreed alongside sample trial results.',
      },
      {
        q: 'What industries and production stages are the systems designed for?',
        a: 'Typical applications include semiconductor high-purity gas lines, aerospace piping, hydraulic conduits and specialty alloy tubing after cold rolling or drawing, covering stainless steel, nickel-based, titanium, zirconium-based and copper alloys.',
      },
      {
        q: 'Can the cleaning equipment be integrated into an existing production line?',
        a: 'Yes. Our machines integrate with upstream and downstream drawing, bright annealing, finishing and packaging stages matched to your line cycle and layout drawings.',
      },
      {
        q: 'When should I choose brush cleaning, sponge-ball cleaning, or hot-water rinsing?',
        a: 'Reciprocating brushes suit viscous drawing oils and carbonized residues inside long straight bores. Sponge-ball pigging with phosphorus-free degreaser suits high-finish bore tubing and long coils. High-pressure pure hot water suits in-line stainless outer-wall cleaning without chemicals.',
      },
    ],
  },
  {
    id: 'moq',
    label: 'MOQ & Quotation',
    items: [
      {
        q: 'What is the minimum order quantity for cleaning equipment?',
        a: 'Standard cleaning machines have an MOQ of 1 set. Complete cleaning lines are quoted per project configuration, and consumable quantities can be confirmed during enquiry.',
      },
      {
        q: 'What information do you need to quote a custom system?',
        a: 'Please share pipe diameter, length, wall thickness, alloy material, contamination type, target cleanliness, output cycle, and any upstream or downstream equipment drawings for line integration.',
      },
      {
        q: 'Does the quote include shipping, installation, and training?',
        a: 'Turnkey equipment delivery can include on-site installation commissioning and operator training. Packaging, freight, taxes and on-site scope are detailed per project quote or contract.',
      },
      {
        q: 'Can I get one quote for multiple units or a complete cleaning line?',
        a: 'Yes. We provide consolidated project quotations covering machine count, station layout and on-site service scope.',
      },
      {
        q: 'How are quote validity and payment terms confirmed?',
        a: 'Validity periods, payment milestones and settlement terms are confirmed in the written quotation or contract and updated if scope or specifications change.',
      },
    ],
  },
  {
    id: 'trials',
    label: 'Sample Trials',
    items: [
      {
        q: 'How do I submit tube samples and schedule a cleaning trial?',
        a: 'Call +86 159 6892 7075 or 0574-87602809 with sample tube dimensions, material certificate details and cleanliness requirements to confirm shipping instructions.',
      },
      {
        q: 'How are cleaning trials and consumable samples priced?',
        a: 'We provide complimentary technical cleaning consultation upfront; trial fees and consumable arrangement are confirmed prior to scheduling your sample run.',
      },
      {
        q: 'How long does a cleaning trial take?',
        a: 'Trial lead time is confirmed once sample tubes arrive and sample quantity, contamination type and inspection method are verified.',
      },
      {
        q: 'How is the cleaning process confirmed before custom equipment is built?',
        a: 'We first perform small-batch trials on your tube samples to compare pre- and post-cleanliness results, lock process parameters and finalize station layout prior to fabrication.',
      },
      {
        q: 'How are cleaning trial results used for equipment acceptance?',
        a: 'Trial results establish baseline process parameters and cleanliness benchmarks. Exact test tubes, lab methods and pass thresholds are recorded in the technical agreement.',
      },
    ],
  },
  {
    id: 'delivery',
    label: 'Capacity & Lead Times',
    items: [
      {
        q: 'What are the lead times for standalone machines and complete cleaning lines?',
        a: 'Standard standalone units ship in 30–45 days. Complete automated cleaning lines take 60–120 days including engineering, machining, in-house debugging and on-site installation.',
      },
      {
        q: 'What is your monthly capacity for standalone machines and complete lines?',
        a: 'Under single-shift scheduling, standalone production averages 2–3 units per month, and complete line capacity delivers approximately 1–2 lines per quarter.',
      },
      {
        q: 'What factors affect project lead time?',
        a: 'Scope of customization, number of cleaning stations, current shop schedule and site installation readiness all influence project delivery timing.',
      },
      {
        q: 'Can you expedite an order to meet a target start-up date?',
        a: 'Include your required delivery or commissioning date in your RFQ. Expedited slots are evaluated against configuration, factory testing needs and shop capacity.',
      },
      {
        q: 'What milestones can I use to track my equipment order?',
        a: 'Progress is tracked across engineering drawings, parts machining, full assembly, no-load run-in, live sample wash testing and final factory release.',
      },
    ],
  },
  {
    id: 'quality',
    label: 'Quality & Support',
    items: [
      {
        q: 'What checks are performed before equipment leaves the factory?',
        a: 'Every machine completes a 100% no-load run-in, a 0.7–1.0 MPa pressure test and a live material trial wash verified with our HM-YZ particle counter, spectrophotometer and 38MP microscope.',
      },
      {
        q: 'Can customers or third parties inspect equipment at your factory?',
        a: 'Yes. On-site factory acceptance testing by your team or an appointed third party can be scheduled with agreed test standards during order confirmation.',
      },
      {
        q: 'What factory inspection or cleanliness documentation can you provide?',
        a: 'We provide records from no-load run-in, pressure testing and live trial washes. Formal written reports and cleanliness measurements are deliverables confirmed in your technical agreement.',
      },
      {
        q: 'How can I get support if equipment develops an issue in service?',
        a: 'Call +86 159 6892 7075 with your model and operating symptoms. Our five technical service engineers supply spare parts, maintenance service and ongoing process optimization.',
      },
    ],
  },
]

export const INDUSTRIES = [
  {
    title: 'Semiconductor High-Purity Lines',
    text: 'Clean bore of gas and chemical delivery tube to a high cleanliness target before bright annealing and packaging.',
    products: ['kng-gc', 'knn6-35'],
  },
  {
    title: 'Aerospace Tubing',
    text: 'Remove drawing lubricant and oxide from titanium and nickel-based alloy tube without acid pickling.',
    products: ['knn6-35', 'kng-rb-120'],
  },
  {
    title: 'Hydraulic Lines',
    text: 'Brush-clean long hydraulic tube up to 60 m so valves and pumps are not contaminated.',
    products: ['kng-rb-120', 'knwz6-45'],
  },
  {
    title: 'Corrosion-Resistant Alloy Pipe',
    text: 'Degrease and dry zirconium-based and nickel-based alloy tube ahead of heat treatment.',
    products: ['knn6-35', 'kng-gc'],
  },
]

export const MACHINING = [
  ['850 machining center', '1'],
  ['Wire EDM', '3'],
  ['CNC lathe', '3'],
  ['Milling machine', '4'],
  ['Band saw', '1'],
  ['Sandblaster', '1'],
]

export const LAB = [
  ['HM-YZ', 'Oil particle counter'],
  ['721G-100', 'Spectrophotometer'],
  ['38MP', 'Microscope'],
  ['LUYOR-3130', 'Fluorescent leak lamp'],
  ['DR101', 'Meter'],
  ['FA1204-PRO', 'Analytical balance'],
  ['FLUKE F971', 'Thermometer'],
]

export const NEWS = [
  {
    date: 'Feb 2026',
    title: 'Innovative SME and Zhenhai District Engineering R&D Center recognition',
    text: 'KNG was recognised as an innovative SME and as a Zhenhai District enterprise engineering technology R&D center.',
  },
  {
    date: '2024',
    title: 'Lifting feed mechanism patent ZL2024213497435 granted',
    text: 'The lifting feed mechanism for long-tube brush cleaning is now a granted utility patent and is available as an option on the KNG-RB-120.',
  },
  {
    date: 'Dec 2023',
    title: 'National High-Tech Enterprise certificate issued',
    text: 'Certificate GR202333101403 was issued on December 8, 2023 for a three-year term.',
  },
  {
    date: '2023',
    title: 'Brush head application 2023109370535 filed',
    text: 'A new patented brush head for the KNG-RB-120 entered the patent process.',
  },
  {
    date: 'Aug 2014',
    title: 'Ningbo Keni Pipe Cleaning Technology Co., Ltd. established',
    text: 'The company was founded in Zhenhai District, Ningbo, to build precision pipe cleaning equipment.',
  },
]
