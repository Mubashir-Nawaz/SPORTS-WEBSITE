import { Product, ProductSchema } from './schema';

export const products: Product[] = [
  // ==========================================
  // FOOTBALL PRODUCTS
  // ==========================================
  {
    id: 'fb-01',
    slug: 'pro-match-thermal-bonded-football',
    name: 'Pro Match Thermal-Bonded Football',
    category: 'football',
    subcategory: 'Match Balls',
    shortDescription:
      'Seamless 20-panel thermal-bonded competition football featuring micro-textured dimpled polyurethane for true flight and minimal water absorption.',
    description:
      'Engineered for competitive matches and tournament play. Constructed with calibrated thermal bonding to eliminate needle holes and moisture intake. The micro-dimple textured outer casing provides consistent aerodynamic drag and enhanced boot grip in wet or dry match conditions.',
    images: [
      {
        src: '/images/products/football/speedshell-textured-match-ball.png',
        alt: 'Close-up studio view of pro match thermal-bonded football showcasing seamless panel construction and micro-textured dimpled PU surface',
        caption: 'Seamless thermal bonded 20-panel match ball',
        isPrimary: true,
      },
      {
        src: '/images/products/football/speedshell-packaging.png',
        alt: 'Wholesale export polybag packaging and master carton staging for match footballs',
        caption: 'Wholesale polybag export packaging',
      },
    ],
    specifications: {
      'Construction': 'Seamless Thermal-Bonded',
      'Size': 'Official Size 5',
      'Surface Texture': 'Micro-dimple aerodynamic grip',
      'Panel Count': '20 Panels',
      'Seam Sealing': 'Heat-Activated Polymer Sealing',
    },
    materials: ['Textured PU Polyurethane', 'High-Density EVA Foam Layer', 'Reinforced Bladder'],
    colors: ['White / Multicolor Speed Pattern', 'Custom Palette on OEM Request'],
    customizationOptions: [
      'Custom Club / Brand Logo Silkscreen',
      'Pantone Color Matching on Panels',
      'Custom Barcode & Polybag Packaging',
    ],
    minimumOrderQuantity: '50 Units',
    packagingOptions: [
      'Individual Deflated Polybag with Inflation Care Sheet',
      'Master Export Carton (25-50 Units per Carton)',
      'Custom Retail Color Box (OEM Minimum Applies)',
    ],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Pro Match Thermal-Bonded Football Wholesale Supplier',
    seoDescription:
      'Direct supplier of seamless thermal-bonded match footballs with micro-textured PU surface. Custom branding and international export from Sialkot.',
    faq: [
      {
        q: 'Can this ball be customized with club crests or sponsor logos?',
        a: 'Yes. We offer silk-screen and heat-transfer branding on unbranded panels for OEM orders meeting minimum order volumes.',
      },
      {
        q: 'How are the balls shipped for export?',
        a: 'Balls are shipped deflated and individually polybagged to optimize container volume (CBM) and freight costs.',
      },
    ],
  },
  {
    id: 'fb-02',
    slug: 'star-panel-competition-football',
    name: 'Star-Panel Competition Match Football',
    category: 'football',
    subcategory: 'Match Balls',
    shortDescription:
      'Iconic star-panel thermal-bonded competition ball engineered for high-visibility match tracking and durable seam strength.',
    description:
      'Built with interlocking star-panel geometric architecture to optimize sphericity and balanced impact distribution. Features high-resilience composite backing for predictable rebound velocity during competitive league play.',
    images: [
      {
        src: '/images/products/football/star-panel-match-football-white-red.png',
        alt: 'Star-panel competition match football in white and red graphic colorway with sealed seams',
        caption: 'Star-panel thermal bonded match football in white and red',
        isPrimary: true,
      },
      {
        src: '/images/products/football/star-panel-match-football-green.png',
        alt: 'Star-panel competition match football in white and emerald green colorway',
        caption: 'White and green graphic star-panel edition',
      },
      {
        src: '/images/products/football/star-panel-football-polybag.png',
        alt: 'Packaged star-panel footballs inside clear protective wholesale polybags',
        caption: 'Protected in individual export sleeves',
      },
    ],
    specifications: {
      'Construction': 'Thermal-Bonded Star Geometry',
      'Size': 'Official Size 5 Standard',
      'Panel Configuration': 'Star-Form Interlocking Panels',
      'Casing': 'Composite PU / Synthetic Leather',
    },
    materials: ['PU Synthetic Leather', 'Multi-Ply Cross-Laminated Backing', 'Reinforced Bladder'],
    colors: ['White / Red / Yellow', 'White / Emerald Green / Gold', 'Custom Brand Colorways'],
    customizationOptions: ['Custom Brand Printing', 'Debossed Tournament Markings', 'Custom Master Cartons'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Individual Polybag with Barcode', '5-Ply Export Corrugated Master Cartons'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Star-Panel Competition Football Manufacturer & Wholesale Supplier',
    seoDescription:
      'Wholesale star-panel competition match footballs. Factory-direct export, thermal seam bonding, and custom branding options.',
  },
  {
    id: 'fb-03',
    slug: 'teamgeist-style-14-panel-football',
    name: 'Classic 14-Panel Thermal Match Ball',
    category: 'football',
    subcategory: 'Match Balls',
    shortDescription:
      'Heritage 14-panel propeller geometry match ball with reduced seam perimeter for smooth surface trajectory.',
    description:
      'The classic 14-panel design minimizes seam intersection points, creating a rounder surface profile and consistent trajectory off the boot. Designed for collectors, academies, and competition organizers.',
    images: [
      {
        src: '/images/products/football/teamgeist-style-thermal-football.png',
        alt: 'Classic 14-panel thermal match ball with propeller curved panels and gold and black ribbons',
        caption: '14-panel curved propeller geometry match ball',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': '14-Panel Thermal Bonded',
      'Panel Type': 'Propeller Curved Panels',
      'Size': 'Official Size 5 Match',
      'Air Retention': 'High-Barrier Valve Core',
    },
    materials: ['Abrasion-Resistant PU', 'EVA Foam Cushioning', 'Reinforced Core'],
    colors: ['White / Black / Gold Ribbon Accent', 'Custom Tournament Layouts'],
    customizationOptions: ['Custom Event Typography', 'Federation Crest Printing'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Individual Protective Sleeve', 'Palletized Container Master Cartons'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: '14-Panel Classic Thermal Match Football Wholesale',
    seoDescription:
      '14-panel curved geometry competition football supplier. Thermal seam construction, high air retention, and custom tournament branding.',
  },
  {
    id: 'fb-04',
    slug: 'hivis-winter-competition-football',
    name: 'Hi-Vis Winter Competition Football',
    category: 'football',
    subcategory: 'Match Balls',
    shortDescription:
      'High-visibility optic yellow match football with 3D aerodynamic surface grooves for low-light and cold-weather fixtures.',
    description:
      'Engineered with high-contrast optic yellow casing and contrast graphics for rapid visual tracking under floodlights and winter weather conditions. Features molded aerodynamic surface channels to stabilize in-flight turbulence.',
    images: [
      {
        src: '/images/products/football/hivis-winter-grooved-football.png',
        alt: 'High-visibility yellow and royal blue competition football with molded aerodynamic groove channels',
        caption: 'Optic yellow high-visibility match ball with aerodynamic grooves',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': 'Precision Molded / Thermal Hybrid',
      'Visibility': 'Optic Yellow Low-Light High-Contrast',
      'Surface': 'Aerodynamic Channel Grooves',
      'Size': 'Official Size 5',
    },
    materials: ['Optic Pigment Polyurethane', 'Microfiber Composite', 'Reinforced Core'],
    colors: ['Optic Yellow / Deep Blue / Black', 'Custom Winter Color Schemes'],
    customizationOptions: ['League / Club Crest Placement', 'Custom Surface Colorway'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Bulk Pack Export Cartons', 'Retail Display Ready Boxes'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Hi-Vis Winter Match Football Supplier Wholesale',
    seoDescription:
      'Direct wholesale supplier of high-visibility winter match footballs. 3D surface channels, optic yellow finish, and custom logo printing.',
  },
  {
    id: 'fb-05',
    slug: 'seamless-tournament-football',
    name: 'Seamless Tournament Match Football',
    category: 'football',
    subcategory: 'Match Balls',
    shortDescription:
      'Multi-panel seamless tournament ball with vibrant geometric graphics and soft-touch micro-texture.',
    description:
      'Designed for competitive tournaments requiring vibrant aesthetics and consistent ball response. Features multi-layer synthetic casing with high shock absorption for responsive touch and strike control.',
    images: [
      {
        src: '/images/products/football/trionda-seamless-match-ball.png',
        alt: 'Multi-panel seamless tournament ball featuring colorful geometric graphics and sealed seams',
        caption: 'Multi-panel tournament competition ball',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': 'Seamless Polymer Bonding',
      'Size': 'Official Size 5 Match',
      'Panel Style': 'Tri-Segmented Geometric Architecture',
    },
    materials: ['Textured Synthetic PU', 'Layered Foam Cushion', 'Butyl Valve Core'],
    colors: ['White / Red / Blue / Green Accents', 'Custom Tournament Themes'],
    customizationOptions: ['Full Artwork Sublimation', 'Custom Foil Stamping'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Standard Bulk Export Cartons', 'Custom Individual Boxing'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Seamless Tournament Match Football Direct Supplier',
    seoDescription:
      'Export supplier of seamless tournament footballs. Vibrant multi-color graphics, thermal seam bonding, and international B2B logistics.',
  },
  {
    id: 'fb-06',
    slug: 'elite-training-hybrid-football',
    name: 'Elite Training Hybrid Football',
    category: 'football',
    subcategory: 'Training Balls',
    shortDescription:
      'Reinforced high-durability training ball built for rigorous daily academy sessions, turf surfaces, and school programs.',
    description:
      'A workhorse football built to withstand abrasive synthetic turf and repeated impact drills. Combines machine stitching with internal seam sealing for extended lifespan and shape retention over full training seasons.',
    images: [
      {
        src: '/images/products/football/training-ball-polybag-packaged.jpg',
        alt: 'Elite training football packaged in polybag with inflation instructions',
        caption: 'Durable hybrid training football ready for volume export',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': 'Hybrid Stitched & Sealed Seams',
      'Intended Use': 'Academy Drills, Turf Fields, School Clubs',
      'Size': 'Official Size 5',
      'Abrasion Resistance': 'High Durability Casing',
    },
    materials: ['Heavy-Duty TPU / PVC', 'Reinforced Polyester Thread', 'Puncture-Resistant Bladder'],
    colors: ['White / Blue / Red', 'High-Contrast Academy Colorways'],
    customizationOptions: ['Academy Logo Printing', 'Custom Numbering and Batch Codes'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['50 Units per Master Carton (Deflated)'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Elite Academy Training Football Wholesale Supplier',
    seoDescription:
      'Wholesale training footballs for sports academies, schools, and club training programs. Puncture-resistant and durable hybrid construction.',
  },

  // ==========================================
  // BADMINTON PRODUCTS
  // ==========================================
  {
    id: 'bm-01',
    slug: 'high-modulus-carbon-badminton-racket',
    name: 'High-Modulus Carbon Badminton Racket',
    category: 'badminton',
    subcategory: 'Rackets',
    shortDescription:
      'Ultra-lightweight high-modulus carbon graphite racket with isometric frame and slim aerodynamic shaft for rapid swing speed.',
    description:
      'Engineered for offensive players requiring high maneuverability and sharp repulsion power. The high-modulus carbon frame withstands high string tensions while maintaining structural torsional rigidity.',
    images: [
      {
        src: '/images/products/badminton/nanoflare-carbon-racket-yellow.png',
        alt: 'High-modulus carbon badminton racket with yellow and black isometric frame on dark wood surface',
        caption: 'High-modulus carbon graphite frame in yellow and black',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/nanoflare-isometric-frame.png',
        alt: 'Close-up of unstrung isometric badminton racket head frame showing grommet channels',
        caption: 'Isometric frame profile with precision grommets',
      },
    ],
    specifications: {
      'Frame Material': 'High-Modulus Carbon Graphite',
      'Shaft Profile': 'Slim Aerodynamic Flex Shaft',
      'Head Shape': 'Isometric Square Head Profile',
      'Grommet System': 'Single-Pass Precision Grommets',
    },
    materials: ['High-Modulus Carbon Fiber', 'Reinforced Resin Matrix', 'Polyurethane Grip Wrap'],
    colors: ['Matte Black / Electric Yellow', 'Custom Brand Finishes (Matte / Gloss)'],
    customizationOptions: [
      'Custom Decal & Water Transfer Printing',
      'Pantone Frame Coating',
      'Branded Grip Wrap & Butt Cap Embossing',
      'Custom Zippered Racket Bags',
    ],
    minimumOrderQuantity: '50 Units',
    packagingOptions: [
      'Individual Padded Zippered Bag',
      'Master Export Carton (25-50 Rackets with Bubble Protection)',
    ],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'High-Modulus Carbon Badminton Racket Wholesale Supplier',
    seoDescription:
      'Direct supplier of carbon graphite badminton rackets. Lightweight isometric frames, high string tension capability, and custom OEM branding.',
    faq: [
      {
        q: 'Can rackets be supplied pre-strung or unstrung?',
        a: 'We accommodate both: pre-strung with customer-specified string gauge and tension, or unstrung with grommets installed for distributor stringing.',
      },
      {
        q: 'Do you provide branded racket covers?',
        a: 'Yes. Full-length padded thermal covers with custom silk-screen or embroidered brand logos can be packaged with each racket.',
      },
    ],
  },
  {
    id: 'bm-02',
    slug: 'tournament-carbon-racket-series',
    name: 'Tournament Carbon Racket Series',
    category: 'badminton',
    subcategory: 'Rackets',
    shortDescription:
      'Competition-grade tournament racket series featuring balanced frame dynamics, reinforced T-joints, and protective covers.',
    description:
      'A versatile competition series built for tournament players and club equipment rosters. Offers consistent power transfer through an integrated internal T-joint that prevents frame flutter during high-velocity smashes.',
    images: [
      {
        src: '/images/products/badminton/tournament-carbon-rackets-multi.png',
        alt: 'Lineup of multiple tournament carbon badminton rackets with protective shaft covers and grip wraps',
        caption: 'Tournament carbon racket models staged with protective wraps',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/isometric-strung-racket-cover.png',
        alt: 'Strung tournament badminton racket with full zippered padded carry case',
        caption: 'Includes padded full-length zippered cover',
      },
    ],
    specifications: {
      'Frame Material': 'Carbon Composite Construction',
      'Joint Type': 'Built-In Solid T-Joint',
      'Grip Profile': 'Standard Ergonomic Synthetic Wrap',
      'Configuration': 'Factory Strung with Protective Cover',
    },
    materials: ['Carbon Composite', 'Durable Nylon Grommets', 'Synthetic Grip'],
    colors: ['Flame Red / Black', 'Ice Blue / Silver', 'Custom Palette on Request'],
    customizationOptions: ['Custom Shaft Graphics', 'Custom Logo on Cover Case'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Master Export Cartons (Reinforced Corrugated)'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Tournament Carbon Badminton Rackets Wholesale Export',
    seoDescription:
      'Tournament-grade carbon badminton rackets for clubs, distributors, and sports retailers. Durable T-joints and full custom OEM options.',
  },
  {
    id: 'bm-03',
    slug: 'club-training-badminton-racket',
    name: 'Club Training Badminton Racket',
    category: 'badminton',
    subcategory: 'Rackets',
    shortDescription:
      'Durable carbon-alloy composite badminton racket engineered for university programs, sports halls, and academy coaching.',
    description:
      'Engineered specifically to survive high-frequency club and school training use. Features a reinforced frame capable of resisting clash damage while remaining light enough for junior and adult learners.',
    images: [
      {
        src: '/images/products/badminton/saiwsai-club-racket-blue.png',
        alt: 'Club training badminton racket in royal blue with lime green zippered carry case',
        caption: 'Durable club training racket with full carry bag',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/vse-strung-racket-padded-cover.png',
        alt: 'Strung badminton racket with padded geometric print cover',
        caption: 'Padded carry case with shoulder strap',
      },
    ],
    specifications: {
      'Frame Material': 'Carbon-Alloy Composite',
      'Target Audience': 'Clubs, Schools, Recreation Centers',
      'Configuration': 'Strung Racket with Full Carry Bag',
      'Grip': 'Cushioned Synthetic Grip Wrap',
    },
    materials: ['Carbon-Alloy Hybrid', 'Steel/Carbon Composite Shaft', 'Cushioned Grip'],
    colors: ['Royal Blue / White', 'Lime Green / Black', 'Custom Colors'],
    customizationOptions: ['School / Academy Name Silkscreen', 'Custom Color Accents'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Bulk Pack Cartons (50 units per master)'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Club Training Badminton Rackets Wholesale Supplier',
    seoDescription:
      'Wholesale badminton rackets for sports clubs, academies, and school sports programs. High durability composite construction and custom branding.',
  },
  {
    id: 'bm-04',
    slug: 'offensive-carbon-graphite-racket',
    name: 'Offensive Power Badminton Racket',
    category: 'badminton',
    subcategory: 'Rackets',
    shortDescription:
      'Power-oriented offensive badminton racket with reinforced frame dynamics, complete with full zippered carry case.',
    description:
      'Built for attacking singles and rear-court doubles players who demand steep downward smash angles. The stiff shaft design transfers arm velocity directly into high-speed smashes with minimal energy loss.',
    images: [
      {
        src: '/images/products/badminton/carbon-graphite-offensive-racket.png',
        alt: 'Offensive power badminton racket with full zippered protective cover',
        caption: 'Power-oriented offensive frame with matching carry bag',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/carbon-racket-shaft-detail.png',
        alt: 'Macro view of the carbon racket shaft showing multi-color paint and flex profile',
        caption: 'Slim carbon flex shaft with precision graphics',
      },
    ],
    specifications: {
      'Frame Material': 'Carbon Composite Construction',
      'Shaft Flexibility': 'Medium-Stiff Flex Shaft',
      'Configuration': 'Strung Attack Racket with Full Cover',
      'Grip': 'Dual-Tone Ribbed Grip Wrap',
    },
    materials: ['Carbon Composite Matrix', 'Synthetic Wrap', 'Protective Polymer Grommets'],
    colors: ['High-Contrast Orange / Black', 'Custom Brand Finishes'],
    customizationOptions: ['Custom Weight Distribution', 'Custom Grip Printing'],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Individual Sleeve + 30-Pack Master Export Carton'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Offensive Power Badminton Racket Supplier Wholesale',
    seoDescription:
      'Direct factory supplier of offensive carbon badminton rackets. High repulsion power, custom string tension, and B2B wholesale pricing.',
  },
  {
    id: 'bm-05',
    slug: 'twin-badminton-racket-set',
    name: 'Twin Badminton Racket Set with Bag',
    category: 'badminton',
    subcategory: 'Racket Sets',
    shortDescription:
      'Complete two-player badminton set including two factory-strung rackets and full zippered shoulder bag.',
    description:
      'An ideal turnkey package for institutions, school athletic departments, sports halls, and retail distributors. Includes two matched strung rackets and full-length protective zipper bag.',
    images: [
      {
        src: '/images/products/badminton/shuttlecock-nylon-packaging.png',
        alt: 'Twin badminton racket set with full-length orange zippered carry bag',
        caption: 'Complete twin racket set with shoulder-strap carry bag',
        isPrimary: true,
      },
    ],
    specifications: {
      'Set Package': '2 Strung Rackets + Full Zippered Carry Bag',
      'Frame Construction': 'Reinforced Alloy / Composite Frame',
      'Grip Wrap': 'Ergonomic Two-Tone Grip Wrap',
      'Carry Bag': 'Full-Length Heavy-Duty Zipper Bag',
    },
    materials: ['Alloy / Composite Frame', 'Synthetic Strings', 'Durable Nylon Bag'],
    colors: ['Safety Orange / Black Accent', 'Custom Institutional Colors'],
    customizationOptions: [
      'Custom Screen Printing on Carry Bag',
      'Custom Racket Decals',
      'Master Carton Packaging',
    ],
    minimumOrderQuantity: '50 Units',
    packagingOptions: ['Master Export Carton (20-30 Sets per Carton)'],
    leadTime: 'Available upon Quote',
    confidence: 'generic',
    seoTitle: 'Twin Badminton Racket Set Wholesale Supplier & Export',
    seoDescription:
      'Direct supplier of complete two-player badminton sets. Includes two strung rackets and durable zippered carry bag.',
  },
];

// Helper Functions
export function getAllProducts(): Product[] {
  return products;
}

export function getProductsByCategory(category: 'football' | 'badminton'): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductBySlug(category: 'football' | 'badminton', slug: string): Product | undefined {
  return products.find((p) => p.category === category && p.slug === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return products.slice(0, limit);
}

export function getTop6Models(): Product[] {
  const topIds = ['fb-01', 'fb-02', 'fb-04', 'bm-01', 'bm-02', 'bm-04'];
  return topIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function validateAllProducts() {
  return products.map((p) => ProductSchema.parse(p));
}
