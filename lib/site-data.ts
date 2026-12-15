export const company = {
  name: 'VulomeCocomo Apparel Inc.',
  shortName: 'VulomeCocomo',
  location: 'Phum Trapeng Thleng sangkat Chomchao, khan Dongkor, Phnom Penh, Cambodia',
  email: 'info@volumecocomom.com',
  phone: '+855 23-995-636',
  emails: ['info@volumecocomom.com'],
  phones: ['+855 23-995-636','+855 78 55 727'],
  hours: 'Mon – Sat, 7:30 AM – 4:30 PM; Mon – Sat, 8:00 AM – 5:00 PM',
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/factory-profile', label: 'Factory Profile' },
  { href: '/design-profile', label: 'Design Profile' },
  { href: '/products', label: 'Products' },
  { href: '/showroom', label: 'Showroom & Partners' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/compliance', label: 'Compliance' },
  { href: '/logistics', label: 'Logistics' },
  { href: '/contact', label: 'Contact' },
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
    range: 'XS – XL  ·  0 – 16',
    height: '5\'4" – 5\'8"',
    description:
      'Our core fit block, graded for the average-height customer with balanced proportions through bust, waist and hip. Missy patterns are the base from which our Petite and Plus blocks are engineered.',
  },
  {
    name: 'Petite',
    label: 'Petite',
    range: 'PXS – PXL  ·  0P – 16P',
    height: 'Under 5\'4"',
    description:
      'Re-proportioned, not just shortened. Shoulder width, armhole depth, rise, sleeve length and hem are all re-balanced so the garment fits a shorter frame exactly as the designer intended.',
  },
  {
    name: 'Plus',
    label: 'Plus Size',
    range: '1X – 4X  ·  14W – 28W',
    height: 'All heights',
    description:
      'Developed on dedicated plus-size fit forms and live fit models. We adjust bust and hip ease, upper-arm volume, and closure placement to deliver comfort and a confident silhouette.',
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
    tagline: 'Blouses, knit tees, camisoles and layering pieces',
    image: '/images/3CNP4D6395643_HOUS_0001.JPG',
    detailImage: '/images/3CNP4D6395643_HOUS_0001.JPG',
    summary:
      'From easy everyday knit tees to tailored woven blouses with fine detailing, our tops program is the highest-volume category in the factory.',
    description: [
      'Tops are the foundation of most women’s wear programs, and they demand consistency above everything else. A customer who buys the same blouse in three colors expects the shoulder, the neckline and the sleeve length to be identical every time. Our dedicated tops lines are set up to deliver exactly that, with standardized operations, calibrated folders and attachments, and inline measurement checks at every critical point.',
      'We work across both woven and knit constructions, which allows brands to consolidate their tops sourcing with a single, accountable partner. Our sampling team can develop from a finished tech pack, a reference garment, or a simple sketch, and we routinely advise on construction changes that preserve the look while improving cost and production efficiency.',
    ],
    styles: [
      'Woven blouses and button-down shirts',
      'Knit tees, tanks and camisoles',
      'Peplum, wrap and tie-front tops',
      'Tunics and longline layering tops',
      'Puff, flutter, bishop and raglan sleeves',
      'Smocked, shirred and pintucked bodices',
    ],
    fabrics: ['Cotton poplin', 'Viscose challis', 'Rayon crepe', 'Cotton jersey', 'Modal spandex', 'Linen blends'],
    details: ['Lace and embroidery trims', 'Covered buttons and loops', 'French and flat-felled seams', 'Garment wash and enzyme finishing'],
    moq: '600 pcs per style / 300 per color',
    leadTime: '45 – 60 days after PP approval',
  },
  {
    slug: 'dresses',
    name: 'Dresses',
    tagline: 'Day, occasion, maxi, midi and knit dresses',
    image: '/images/3CNP4D9494817G_HOUS_0001.JPG',
    detailImage: '/images/3CNP4D9494817G_HOUS_0001.JPG',
    summary:
      'Dresses combine every skill a factory has, fit, drape, finishing and detail. It is the category we are proudest of.',
    description: [
      'A dress has to fit across the whole body at once, so a small pattern error in one area shows up everywhere. Our pattern makers specialize in dress blocks across Missy, Petite and Plus, and every new style is fit on a live model before we release it to the floor. We pay particular attention to bust placement, waist definition and the way the skirt falls, because those are the details that drive customer reviews and reduce returns.',
      'Our dress lines handle lined and unlined constructions, invisible zippers, smocked and elasticated waists, tiered skirts, and bias-cut drape. Because dresses often carry higher fabric costs, our cutting room uses CAD marker making to maximize fabric utilization, savings we pass back to our partners in competitive pricing.',
    ],
    styles: [
      'Wrap and faux-wrap dresses',
      'Tiered maxi and midi dresses',
      'Shirt dresses and button-front styles',
      'Fit-and-flare and A-line silhouettes',
      'Knit bodycon and T-shirt dresses',
      'Smocked and babydoll dresses',
    ],
    fabrics: ['Viscose georgette', 'Printed rayon', 'Chiffon with lining', 'Cotton voile', 'ITY knit', 'Linen viscose'],
    details: ['Invisible and exposed zippers', 'Full and partial linings', 'Self-fabric belts and sashes', 'Placement and engineered prints'],
    moq: '500 pcs per style / 250 per color',
    leadTime: '50 – 65 days after PP approval',
  },
  {
    slug: 'shirts',
    name: 'Shirts',
    tagline: 'Button-downs, camp collars, oversized and tunic shirts',
    image: '/images/251959_0002.JPG',
    detailImage: '/images/254628_0001.JPG',
    summary:
      'Precisely tailored women’s woven shirts, where clean collars, straight plackets and perfectly matched stripes define the quality.',
    description: [
      'A great shirt is judged in the details: a collar that rolls cleanly, a placket that lies flat, cuffs that close neatly and stripes or checks that match across every seam. Our shirt lines are equipped with automatic collar-turning, buttonhole and button-sewing machines, and operated by specialists who sew shirts every day, so the finish is consistent from the first piece to the ten-thousandth.',
      'We produce classic button-down and tailored shirts, relaxed camp-collar styles, oversized boyfriend fits and longline tunic shirts. Each style is developed on our Missy, Petite and Plus blocks, with shoulder width, sleeve length, bust ease and button spacing adjusted per size group to prevent gaping and keep the silhouette intended by the designer.',
    ],
    styles: [
      'Classic button-down and tailored shirts',
      'Camp-collar and resort shirts',
      'Oversized boyfriend shirts',
      'Longline tunic and shirt jackets',
      'Popover and band-collar shirts',
      'Utility and pocket-detail shirts',
    ],
    fabrics: ['Cotton poplin', 'Oxford cotton', 'Yarn-dyed stripes', 'Linen and linen blends', 'Chambray', 'Viscose twill'],
    details: ['Stripe and check matching', 'Fused and soft collars', 'Mother-of-pearl and horn-look buttons', 'Single-needle and flat-felled seams'],
    moq: '600 pcs per style / 300 per color',
    leadTime: '45 – 60 days after PP approval',
  },
  {
    slug: 'skirts',
    name: 'Skirts',
    tagline: 'Pleated, A-line, wrap, maxi and pencil skirts',
    image: '/images/1_0006.JPG',
    detailImage: '/images/3CNP4D9494817G_HOUS_0001.JPG',
    summary:
      'Skirts that move beautifully and hold their shape, from crisp pleats and pencil cuts to soft tiered maxis.',
    description: [
      'Skirts look simple, but the difference between an average skirt and a great one is in the waistband, the hem and the way the fabric hangs. Our team pays close attention to waistband construction, interfacing selection and hem finishing so that each skirt sits correctly on the body and keeps its shape after washing.',
      'We work with knife and accordion pleating partners within the region, as well as in-house tiering, gathering and bias cutting. Every skirt style is graded across Missy, Petite and Plus with adjusted lengths and hip ease, so a midi stays a midi on every customer.',
    ],
    styles: [
      'Pleated midi and accordion skirts',
      'A-line and circle skirts',
      'Tiered and gathered maxi skirts',
      'Wrap and sarong skirts',
      'Pencil and slip skirts',
      'Button-front and denim-look skirts',
    ],
    fabrics: ['Satin', 'Poly crepe', 'Cotton sateen', 'Viscose twill', 'Ponte knit', 'Printed chiffon'],
    details: ['Contoured and elastic waistbands', 'Permanent pleating', 'Slits and front splits', 'Blind and baby hems'],
    moq: '600 pcs per style / 300 per color',
    leadTime: '45 – 60 days after PP approval',
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}

export const processSteps = [
  {
    title: 'Design & Development',
    image: '/images/ddm.webp',
    text: 'We review your tech pack, reference samples or sketches in our New York and Los Angeles offices, recommend fabrics and trims, and create initial patterns using CAD pattern systems for Missy, Petit and Plus groups.',
  },
  {
    title: 'Sampling & Fit',
    image: '/images/sampling&fitting.webp',
    text: 'Proto, fit, size-set and pre-production (PP) samples are developed through our in-house sample room and fitted on live Missy, Petite and Plus models to confirm grading, drape and construction before bulk production.',
  },
  {
    title: 'Fabric & Cutting',
    image: '/images/cutting1.png',
    text: 'All incoming fabrics are inspected using the four point system, relaxed to prevent shrinkage especially for polyester/spandex knits and cut using computerized markers and automated cutting machines for maximum precision and yield.',
  },
  {
    title: 'Sewing & Finishing',
    image: '/images/story2.jpg',
    text: 'Garments move through dedicated sewing lines organized by product category with inline quality control (QC) at critical checkpoints, followed by thread trimming, steam pressing and final finishing.',
  },
  {
    title: 'Inspection & Shipping',
    image: '/images/sewing1.jpeg',
    text: 'Finished garments undergo AQL 2.5 final inspection, metal detection and retail standard packing before on time FOB or CIF container shipment via Sihanoukville, Phnom Penh or Vietnam ports to our Los Angeles distribution hub.',
  },
]
