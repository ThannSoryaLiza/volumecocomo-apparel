export const company = {
  name: 'VolumeCocomo Apparel Inc.',
  shortName: 'VolumeCocomo',
  location: '4160 Bandini Blvd., Vernon, CA 90058, USA',
  email: 'info@volumecocomom.com',
  phone: '(323) 881-1830',
  emails: ['info@volumecocomom.com'],
  phones: ['(323) 881-1830 - (323) 881-1859'],
  hours: 'Mon – Fri, 8:00 AM – 5:00 PM',
}


export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/factory-profile', label: 'Factory Profile' },
  { href: '/partners', label: 'Partners' },
  { href: '/print', label: 'Print' },
  { href: '/products', label: 'Products' },
  { href: '/compliance', label: 'Compliance' },
  { href: '/logistics', label: 'Logistics' },
]

export type SizeGroup = {
  name: 'Missy' | 'Petite' | 'Plus'
  label: string
  range: string
  height: string
  description: string
}

export const sizeGroups: SizeGroup[] = [
  {
    name: 'Missy',
    label: 'Missy',
    range: 'XS – XXXL',
    height: '5\'4" – 5\'8"',
    description:
      'Our primary base block, engineered for standard height proportions with balanced grading through the bust, waist and hip. Serves as the foundational spec architecture from which our Petit and Plus patterns are developed.',
  },
  {
    name: 'Petite',
    label: 'Petite',
    range: 'PP – PXL',
    height: 'Under 5\'4"',
    description:
      'Built on recalculated vertical and horizontal tolerances rather than a shortened hem. Shoulder slope, armhole depth, waistline placement, sleeve length, and rise are individually recalibrated to preserve garment balance on a shorter frame.',
  },
  {
    name: 'Plus',
    label: 'Plus ',
    range: '0X – 7X',
    height: 'All heights',
    description:
      'Constructed on dedicated plus size fit forms and validated on live fit models. Bust and hip ease, bicep clearance and closure placement are specifically re-engineered for mobility, drape and consistent silhouette integrity across extended sizes. ',
  },
]

export type Category = {
  slug: string
  name: string
  tagline: string
  image: string
  detailImage: string
  summary: string
  description: string[]
  styles: string[]
  fabrics: string[]
  details: string[]
  moq: string
  leadTime: string
}

export const categories: Category[] = [
  {
    slug: 'tops',
    name: 'Tops',
    tagline: 'Knit tees, woven blouses, camisoles and layering styles developed for consistent fit grading and repeatable bulk production.',
    image: '/images/tops4.webp',
    detailImage: '/images/tops4.webp',
    summary:
      'From everyday polyester-spandex knit tops to detailed rayon and woven blouses, women’s tops are the core, highest-volume production program at our Phnom Penh facility.',
    description: [
      'Tops are the foundation of most women’s wear programs, and they demand consistency above everything else. A customer who buys the same blouse in three colors expects the shoulder, the neckline and the sleeve length to be identical every time. Our dedicated tops lines are set up to deliver exactly that, with standardized operations, calibrated folders and attachments, and inline measurement checks at every critical point.',
      'Supported by our global offices in Los Angeles and New York and our full-service factory in Cambodia, we handle everything from pattern making and sample development to fabric sourcing and bulk export. We work across both knitted and woven constructions to help U.S. retail brands consolidate sourcing with one reliable, export proven manufacturing partner.',
    ],
    styles: [
      'Woven blouses & button-down shirts',
      'Knit tops, jersey tees & camisoles',
      'Tunics, pullovers & longline layering tops',
      'Peplum, wrap & tie-front styles',
      'Metallic, lurex & embellished evening tops',
      'Smocked, shirred & pintucked bodices',
    ],
    fabrics: [
      'Polyester / Spandex Knit',
      'Polyester / Metallic & Lurex Knit',
      'Cotton & Cotton-Blend Knit',
      '100% Polyester Woven',
      'Rayon & Viscose Georgette',
      'Chiffon with Lining',
    ],
    details: [
      'Polyester / Spandex knit, 100% Polyester Woven, Rayon / polyester Blends, Polyester / Lurex & Metallic, Cotton Jersey & Poplin, Viscose Challis.',
    ],
    moq: '60 pcs per style / 300 per color',
    leadTime: '50–70 days after PP approval',
  },
  {
    slug: 'dresses',
    name: 'Dresses',
    tagline: 'Day, occasion, maxi, midi and knit constructions balanced for fit, drape and reliable size grading.',
    image: '/images/Dress.webp',
    detailImage: '/images/Dress.webp',
    summary:
      'Dresses require precision across fit, drape and finishing, making them one of the core strengths of our Phnom Penh manufacturing operation.',
    description: [
      'Dresses are the most complex category in women’s wear, with multiple pattern pieces, linings, closures and finishing details. Our dedicated dress lines are equipped to handle both knit and woven constructions, with inline quality checks at every critical operation to ensure that each piece meets the designer’s intent.',
      'Backed by over 20 years as a vertical knit and woven manufacturer with sales and design in New York, production in Cambodia and distribution in Los Angeles, our dress lines handle both lined and unlined constructions, invisible zippers, elasticated waists and bias-cut silhouettes. Using CAD marker making and bulk Asia-Pacific fabric procurement, we maximize material utilization to deliver competitive pricing on large-volume U.S. retail programs.',
    ],
    styles: [
      'Wrap and faux-wrap dresses',
      'Tiered maxi and midi dresses',
      'Knit bodycon & T-shirt dresses',
      'Fit-and-flare and A-line silhouettes',
      'Metallic & lurex occasion dresses',
      'Smocked and babydoll dresses',
    ],
    fabrics: [
      'Polyester / Spandex Knit',
      'Polyester / Metallic & Lurex Knit',
      'Cotton & Cotton-Blend Knit',
      '100% Polyester Woven',
      'Rayon & Viscose Georgette',
      'Chiffon with Lining',
    ],
    details: [
      'Invisible and exposed zippers',
      'Full and partial linings',
      'Self-fabric belts and sashes',
      'Placement and engineered prints',
    ],
    moq: '500 pcs per style / 250 per color',
    leadTime: '50–70 days after PP approval',
  },
  {
    slug: 'shirts',
    name: 'Shirts',
    tagline: 'Woven button-downs, camp collars, oversized and tunic styles with attention to collar, placket and seam consistency.',
    image: '/images/Shirt.webp',
    detailImage: '/images/Shirt.webp',
    summary:
      'Precisely tailored women’s woven shirts, where clean collars, straight plackets and intricate neckline trims define the quality.',
    description: [
      'A great shirt is judged in the details: a collar that rolls cleanly, a placket that lies flat, cuffs that close neatly and stripes or checks that match across every seam. Our shirt lines are equipped with automatic collar-turning, buttonhole and button-sewing machines, and operated by specialists who sew shirts every day, so the finish is consistent from the first piece to the ten-thousandth.',
      'From classic button-down shirts and relaxed camp collar styles to embroidered peasant tunics and popover blouses, our Phnom Penh woven lines are built for consistency at scale. Each style is graded across dedicated Missy, Petite and Plus blocks, adjusting shoulder width, sleeve length, bust ease and button spacing per size group to prevent gaping and preserve the designer’s intended silhouette.',
    ],
    styles: [
      'Classic button-down and tailored shirts',
      'Camp-collar and resort shirts',
      'Embroidered and lace-trim peasant tunics',
      'Oversized boyfriend and longline shirts',
      'Popover and band-collar blouses',
      'Utility and pocket-detail shirts',
    ],
    fabrics: [
      '100% Polyester Woven',
      'Rayon / Polyester Blends',
      'Cotton Poplin & Oxford',
      'Viscose Challis & Twill',
      'Yarn-Dyed Stripes & Chambray',
      'Linen & Linen Blends',
    ],
    details: [
      'Stripe and check matching',
      'Fused and soft collars',
      'Mother-of-pearl and horn-look buttons',
      'Single-needle and flat-felled seams',
    ],
    moq: '600 pcs per style / 300 per color',
    leadTime: '50–70 days after PP approval',
  },
  {
    slug: 'skirts',
    name: 'Skirts',
    tagline: 'Pleated, A-line, wrap, maxi and pencil silhouettes balanced for waist fit, movement and hem consistency.',
    image: '/images/Skirt.webp',
    detailImage: '/images/Skirt.webp',
    summary:
      'Skirts engineered for fluid movement and clean drape, from crisp sunray pleats and tailored pencil silhouettes to tiered, pull-on maxis.',
    description: [
      'Skirts look simple, but the difference between an average skirt and a great one is in the waistband, the hem and the way the fabric hangs. Our team pays close attention to waistband construction, interfacing selection and hem finishing so that each skirt sits correctly on the body and keeps its shape after washing.',
      'Operating out of our Phnom Penh facility with regional pleating specialists and in-house tiering, smocking and bias cutting capabilities, we produce both knit and woven skirts for major U.S. retail programs. Every silhouette is graded across dedicated Missy, Petite and Plus size blocks, calibrating sweep, hip ease and proportional hem lengths so a midi or maxi hits properly on every customer.',
    ],
    styles: [
      'Pleated midi and accordion skirts',
      'A-line and bias-cut slip skirts',
      'Tiered and gathered maxi skirts',
      'Wrap and sarong-front skirts',
      'Knit pencil & pull-on tube skirts',
      'Metallic & lurex occasion skirts',
    ],
    fabrics: [
      '100% Polyester Woven',
      'Rayon / Polyester Blends',
      'Cotton Poplin & Oxford',
      'Viscose Challis & Twill',
      'Yarn-Dyed Stripes & Chambray',
      'Linen & Linen Blends',
    ],
    details: [
      'Contoured and elastic waistbands',
      'Permanent pleating',
      'Slits and front splits',
      'Blind and baby hems',
    ],
    moq: '600 pcs per style / 300 per color',
    leadTime: '50–70 days after PP approval',
  },
]

export const productGalleryCategories = [
  {
    title: 'Tops',
    singular: 'Top',
    images: [
      '/images/tops1.webp',
      '/images/tops2.webp',
      '/images/tops3.webp',
      '/images/tops5.webp',
      '/images/product1.webp',
      '/images/product2.webp',
    ],
  },
  {
    title: 'Shirts',
    singular: 'Shirt',
    images: [
      '/images/tops4.webp',
      '/images/Shirt.webp',
      '/images/shirt1.webp',
      '/images/shirt2.webp',
      '/images/shirt3.webp',
      '/images/shirt4.webp',
    ],
  },
  {
    title: 'Dresses',
    singular: 'Dress',
    images: [
      '/images/dress1.webp',
      '/images/dress2.webp',
      '/images/dress3.webp',
      '/images/dress4.webp',
      '/images/dress5.webp',
      '/images/product3.webp',
    ],
  },
  {
    title: 'Skirts',
    singular: 'Skirt',
    images: [
      '/images/Skirt.webp',
      '/images/skirt1.jpg',
    ],
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}

export const processSteps = [
  {
    title: 'Design & Development',
    image: '/images/cap-design.webp',
    text: 'We audit your tech packs, reference garments or flat sketches advising on fabrications, trims and construction methods,before drafting initial base patterns on CAD systems across every size group.',
  },
  {
    title: 'Sampling & Fit',
    image: '/images/cutting.webp',
    text: 'Prototype, fit, size-set and pre-production (PP) samples are sewn in our dedicated in-house sample room and evaluated on live Missy, Petite and Plus fit models to lock in specs prior to bulk approval.',
  },
  {
    title: 'Fabric & Cutting',
    image: '/images/cutting3.webp',
    text: ' Incoming piece goods undergo 4 point inspection and controlled relaxation before computerized marker planning and automated cutting maximizing fabric utilization, grainline accuracy and cut-panel consistency.',
  },
  {
    title: 'Sewing & Finishing',
    image: '/images/cap-sewing.webp',
    text: ' Dedicated production lines organized by garment category with inline quality checkpoints at critical sewing operations followed by controlled thread trimming, steam pressing and garment finishing to spec.',
  },
  {
    title: 'Inspection & Packing',
    image: '/images/shipping.jpg',
    text: 'AQL 2.5 final inspection, metal detection, packing to your retail standards and on-time FOB or CIF shipment from Sihanoukville or Phnom Penh port.',
  },
  {
    title: 'Logistic & Shipping',
    image: '/images/cap-shipping.webp',
    text: 'Scheduled FOB or CIF ocean dispatch through Sihanoukville or Phnom Penh port, managed with full export customs clearance, shipping documentation and live container tracking.'
  }
]
