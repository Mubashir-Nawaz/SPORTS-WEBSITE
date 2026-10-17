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
      'Seamless 20-panel thermal-bonded competition football featuring micro-textured dimpled polyurethane for true flight and zero water absorption.',
    description:
      'Engineered for top-tier club matches and institutional tournament play. Constructed with calibrated high-density thermal bonding technology to eliminate needle holes and moisture intake. The micro-dimple textured outer casing provides consistent aerodynamic drag and enhanced foot grip in wet or dry match conditions.',
    images: [
      {
        src: '/images/products/football/speedshell-textured-match-ball.jpg',
        alt: 'Close-up studio view of pro match thermal-bonded football showcasing seamless panel construction and micro-textured dimpled PU surface',
        caption: 'Seamless thermal bonded 20-panel match ball',
        isPrimary: true,
      },
      {
        src: '/images/products/football/speedshell-packaging.jpg',
        alt: 'Wholesale export polybag packaging and master carton staging for match footballs',
        caption: 'Wholesale polybag export packaging',
      },
    ],
    specifications: {
      'Construction': 'Seamless Thermal-Bonded',
      'Size': 'Official Size 5 [CONFIRM AVAILABLE SIZES]',
      'Surface Texture': 'Micro-dimple aerodynamic grip',
      'Panel Count': '20 Panels',
      'Bladder': 'Taiwan Butyl Bladder [CONFIRM SPEC]',
      'Seam Sealing': '100% Heat-Activated Polymer Adhesive',
    },
    materials: ['Textured PU Polyurethane', 'High-Density EVA Foam Layer', 'Butyl Bladder'],
    colors: ['White / Multicolor Speed Pattern', 'Custom Palette on OEM Request'],
    customizationOptions: [
      'Custom Club / Brand Logo Silkscreen',
      'Pantone Color Matching on Panels',
      'Custom Barcode & Polybag Packaging',
    ],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: [
      'Individual Deflated Polybag with Inflation Care Sheet',
      'Master Export Carton (25-50 Units per Carton)',
      'Custom Retail Color Box (OEM Minimum Applies)',
    ],
    leadTime: '[CONFIRM LEAD TIME]',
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
        src: '/images/products/football/star-panel-match-football-white-red.jpg',
        alt: 'Star-panel competition match football in white and red graphic colorway with sealed seams',
        caption: 'Star-panel thermal bonded match football in white and red',
        isPrimary: true,
      },
      {
        src: '/images/products/football/star-panel-match-football-green.jpg',
        alt: 'Star-panel competition match football in white and emerald green colorway',
        caption: 'White and green graphic star-panel edition',
      },
      {
        src: '/images/products/football/star-panel-football-polybag.jpg',
        alt: 'Packaged star-panel footballs inside clear protective wholesale polybags',
        caption: 'Protected in individual export sleeves',
      },
    ],
    specifications: {
      'Construction': 'Thermal-Bonded Star Geometry',
      'Size': 'Size 5 Standard',
      'Panel Configuration': 'Star-Form Interlocking Panels',
      'Water Absorption': '< 1.0% [CONFIRM LAB TEST]',
      'Casing': 'Composite PU / Synthetic Leather',
    },
    materials: ['PU Synthetic Leather', 'Multi-Ply Cross-Laminated Backing', 'Reinforced Bladder'],
    colors: ['White / Red / Yellow', 'White / Emerald Green / Gold', 'Custom Brand Colorways'],
    customizationOptions: ['Custom Brand Printing', 'Debossed Tournament Markings', 'Custom Master Cartons'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Individual Polybag with Barcode', '5-Ply Export Corrugated Master Cartons'],
    leadTime: '[CONFIRM LEAD TIME]',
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
        src: '/images/products/football/teamgeist-style-thermal-football.jpg',
        alt: 'Classic 14-panel thermal match ball with propeller curved panels and gold and black ribbons',
        caption: '14-panel curved propeller geometry match ball',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': '14-Panel Thermal Bonded',
      'Panel Type': 'Propeller Curved Panels',
      'Size': 'Size 5 Standard Match',
      'Air Retention': 'High-barrier butyl valve [CONFIRM SPEC]',
    },
    materials: ['Abrasion-Resistant PU', 'EVA Foam Cushioning', 'Reinforced Core'],
    colors: ['White / Black / Gold Ribbon Accent', 'Custom Tournament Layouts'],
    customizationOptions: ['Custom Event Typography', 'Federation Crest Printing'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Individual Protective Sleeve', 'Palletized Container Master Cartons'],
    leadTime: '[CONFIRM LEAD TIME]',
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
    subcategory: 'Training & Match',
    shortDescription:
      'High-visibility optic yellow match football with 3D aerodynamic surface grooves for low-light and cold-weather fixtures.',
    description:
      'Engineered with high-contrast optic yellow casing and contrast graphics for rapid visual tracking under floodlights and winter weather conditions. Features molded aerodynamic surface channels to stabilize in-flight turbulence.',
    images: [
      {
        src: '/images/products/football/hivis-winter-grooved-football.jpg',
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
    materials: ['Optic Pigment Polyurethane', 'Microfiber Composite', 'Latex / Butyl Core [CONFIRM]'],
    colors: ['Optic Yellow / Deep Blue / Black', 'Custom Winter Color Schemes'],
    customizationOptions: ['League / Club Crest Placement', 'Custom Surface Colorway'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Bulk Pack Export Cartons', 'Retail Display Ready Boxes'],
    leadTime: '[CONFIRM LEAD TIME]',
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
      'Designed for competitive international tournaments requiring vibrant aesthetics and consistent ball response. Features multi-layer synthetic casing with high shock absorption for responsive touch and strike control.',
    images: [
      {
        src: '/images/products/football/trionda-seamless-match-ball.jpg',
        alt: 'Multi-panel seamless tournament ball featuring colorful geometric graphics and sealed seams',
        caption: 'Multi-panel tournament competition ball',
        isPrimary: true,
      },
    ],
    specifications: {
      'Construction': 'Seamless Polymer Bonding',
      'Size': 'Size 5 Match Specification',
      'Panel Style': 'Tri-Segmented Geometric Architecture',
    },
    materials: ['Textured Synthetic PU', 'Layered Foam Cushion', 'Butyl Valve Core'],
    colors: ['White / Red / Blue / Green Accents', 'Custom Tournament Themes'],
    customizationOptions: ['Full Artwork Sublimation', 'Custom Foil Stamping'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Standard Bulk Export Cartons', 'Custom Individual Boxing'],
    leadTime: '[CONFIRM LEAD TIME]',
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
      'Sizes Available': 'Size 3, 4, 5 Available [CONFIRM SIZES]',
      'Abrasion Resistance': 'High Durability Casing',
    },
    materials: ['Heavy-Duty TPU / PVC', 'Reinforced Polyester Thread', 'Puncture-Resistant Bladder'],
    colors: ['White / Blue / Red', 'High-Contrast Academy Colorways'],
    customizationOptions: ['Academy Logo Printing', 'Custom Numbering and Batch Codes'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['50 Units per Master Carton (Deflated)'],
    leadTime: '[CONFIRM LEAD TIME]',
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
        src: '/images/products/badminton/nanoflare-carbon-racket-yellow.jpg',
        alt: 'High-modulus carbon badminton racket with yellow and black isometric frame on dark wood surface',
        caption: 'High-modulus carbon graphite frame in yellow and black',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/nanoflare-isometric-frame.jpg',
        alt: 'Close-up of unstrung isometric badminton racket head frame showing grommet channels',
        caption: 'Isometric frame profile with precision grommets',
      },
    ],
    specifications: {
      'Frame Material': 'High-Modulus Carbon Graphite',
      'Shaft Profile': 'Slim Aerodynamic Flex Shaft',
      'Weight Category': '4U (80-84g) / 3U (85-89g) [CONFIRM SPEC]',
      'Max String Tension': 'Up to 28-30 lbs [CONFIRM SPEC]',
      'Balance Point': 'Even to Head-Heavy [CONFIRM SPEC]',
      'Head Shape': 'Isometric Square Head Profile',
    },
    materials: ['High-Modulus Carbon Fiber', 'Reinforced Resin Matrix', 'Polyurethane Grip Wrap'],
    colors: ['Matte Black / Electric Yellow', 'Custom Brand Finishes (Matte / Gloss)'],
    customizationOptions: [
      'Custom Decal & Water Transfer Printing',
      'Pantone Frame Coating',
      'Branded Grip Wrap & Butt Cap Embossing',
      'Custom Zippered Racket Bags',
    ],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: [
      'Individual Padded Zippered Bag',
      'Master Export Carton (25-50 Rackets with Bubble Protection)',
    ],
    leadTime: '[CONFIRM LEAD TIME]',
    confidence: 'generic',
    seoTitle: 'High-Modulus Carbon Badminton Racket Wholesale Supplier',
    seoDescription:
      'Direct manufacturer and supplier of carbon graphite badminton rackets. Lightweight isometric frames, high string tension capability, and custom OEM branding.',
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
        src: '/images/products/badminton/tournament-carbon-rackets-multi.jpg',
        alt: 'Lineup of multiple tournament carbon badminton rackets with protective shaft covers and grip wraps',
        caption: 'Tournament carbon racket models staged with protective wraps',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/isometric-strung-racket-cover.jpg',
        alt: 'Strung tournament badminton racket with full zippered padded carry case',
        caption: 'Includes padded full-length zippered cover',
      },
    ],
    specifications: {
      'Frame Material': 'Toray-Grade Carbon Composite [CONFIRM SPEC]',
      'Joint Type': 'Built-In Solid T-Joint',
      'Grip Size': 'G4 / G5 Standard Ergonomic',
      'Stringing': 'Factory Strung or Unstrung Options',
    },
    materials: ['Carbon Composite', 'Durable Nylon Grommets', 'Synthetic Grip'],
    colors: ['Flame Red / Black', 'Ice Blue / Silver', 'Custom Palette on Request'],
    customizationOptions: ['Custom Shaft Graphics', 'Custom Logo on Cover Case'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Master Export Cartons (Reinforced Corrugated)'],
    leadTime: '[CONFIRM LEAD TIME]',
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
        src: '/images/products/badminton/saiwsai-club-racket-blue.jpg',
        alt: 'Club training badminton racket in royal blue with lime green zippered carry case',
        caption: 'Durable club training racket with full carry bag',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/vse-strung-racket-padded-cover.jpg',
        alt: 'Strung badminton racket with padded geometric print cover',
        caption: 'Padded carry case with shoulder strap',
      },
    ],
    specifications: {
      'Frame Material': 'Carbon-Alloy Composite',
      'Target Audience': 'Clubs, Schools, Recreation Centers',
      'Weight': '3U / 4U Approximate',
      'String Durability': 'Reinforced 0.70mm Synthetic String [CONFIRM]',
    },
    materials: ['Carbon-Alloy Hybrid', 'Steel/Carbon Composite Shaft', 'Cushioned Grip'],
    colors: ['Royal Blue / White', 'Lime Green / Black', 'Custom Colors'],
    customizationOptions: ['School / Academy Name Silkscreen', 'Custom Color Accents'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Bulk Pack Cartons (50 units per master)'],
    leadTime: '[CONFIRM LEAD TIME]',
    confidence: 'generic',
    seoTitle: 'Club Training Badminton Rackets Wholesale Supplier',
    seoDescription:
      'Wholesale badminton rackets for sports clubs, academies, and school sports programs. High durability composite construction and custom branding.',
  },
  {
    id: 'bm-04',
    slug: 'offensive-carbon-graphite-racket',
    name: 'Offensive Carbon Graphite Racket',
    category: 'badminton',
    subcategory: 'Rackets',
    shortDescription:
      'Head-heavy offensive badminton racket designed for maximum smash repulsion and steep shuttle angles.',
    description:
      'Built for attacking singles and rear-court doubles players who demand steep downward smash angles. The stiff shaft design transfers arm velocity directly through the shuttlecock with minimal energy loss.',
    images: [
      {
        src: '/images/products/badminton/carbon-graphite-offensive-racket.jpg',
        alt: 'Offensive carbon graphite badminton racket showing frame head balance and slim shaft',
        caption: 'Head-heavy offensive frame for smash power',
        isPrimary: true,
      },
      {
        src: '/images/products/badminton/carbon-racket-shaft-detail.jpg',
        alt: 'Macro view of the carbon racket shaft showing multi-color paint and flex profile',
        caption: 'Slim carbon flex shaft with precision graphics',
      },
    ],
    specifications: {
      'Frame Material': 'High-Modulus Toray Carbon',
      'Shaft Stiffness': 'Stiff to Medium-Stiff',
      'Balance Point': 'Head-Heavy (295-305mm) [CONFIRM SPEC]',
      'Grommet System': 'Single-Pass Grommet Hole Construction',
    },
    materials: ['High-Modulus Carbon', 'Epoxy Matrix Resin'],
    colors: ['Deep Purple / Prism Graphic', 'Custom Brand Finishes'],
    customizationOptions: ['Custom Weight Distribution', 'Custom Grip Printing'],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['Individual Sleeve + 30-Pack Master Export Carton'],
    leadTime: '[CONFIRM LEAD TIME]',
    confidence: 'generic',
    seoTitle: 'Offensive Carbon Graphite Badminton Racket Supplier',
    seoDescription:
      'Direct factory supplier of head-heavy offensive carbon badminton rackets. High repulsion power, custom string tension, and B2B wholesale pricing.',
  },
  {
    id: 'bm-05',
    slug: 'tournament-shuttlecock-packs',
    name: 'Tournament Shuttlecock Tube Packs',
    category: 'badminton',
    subcategory: 'Shuttlecocks',
    shortDescription:
      'Precision-flight tournament shuttlecocks packed in foil-lined 12-piece moisture-sealed export tubes.',
    description:
      'Calibrated for consistent trajectory and stable rotation speeds. Available in goose feather tournament grades and high-durability training nylon variants with solid natural cork bases.',
    images: [
      {
        src: '/images/products/badminton/shuttlecock-nylon-packaging.jpg',
        alt: 'Moisture-sealed tournament shuttlecock tube boxes stacked for wholesale shipping',
        caption: 'Wholesale carton packaging for tournament shuttlecocks',
        isPrimary: true,
      },
    ],
    specifications: {
      'Feather / Skirt': 'Goose Feather Grade 1 or High-Grade Nylon [CONFIRM SPEC]',
      'Base': 'Two-Layer Natural Cork Base',
      'Speed Ratings': 'Speed 76, 77, 78 Available [CONFIRM SPEED]',
      'Packaging Format': '12 Pieces per Moisture-Proof Tube',
    },
    materials: ['Goose Feather / Engineered Nylon', 'Natural Cork Core', 'Foil-Lined Cardboard Tube'],
    colors: ['Natural White', 'Hi-Vis Yellow (Nylon)'],
    customizationOptions: [
      'Custom Printed Brand Tube Label',
      'Custom Speed Calibration',
      'Custom Master Carton Printing',
    ],
    minimumOrderQuantity: '[CONFIRM MOQ]',
    packagingOptions: ['50 Tubes per Master Export Carton (600 Shuttlecocks)'],
    leadTime: '[CONFIRM LEAD TIME]',
    confidence: 'generic',
    seoTitle: 'Tournament Shuttlecocks Wholesale Supplier & Export',
    seoDescription:
      'Direct supplier of tournament feather and nylon shuttlecocks. Moisture-sealed 12-piece tubes, stable flight trajectory, and custom brand packaging.',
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

export function validateAllProducts() {
  return products.map((p) => ProductSchema.parse(p));
}
