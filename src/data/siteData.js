/**
 * Central content & configuration for AR Construction & Consultant.
 * Update contact details, services, process steps, or portfolio projects here.
 */

export const SITE_INFO = {
  companyName: 'AR Construction & Consultant',
  shortName: 'AR',
  tagline: 'Architecture • Engineering • Turnkey Construction',
  phoneDisplay: '+91 8579904446',
  phoneHref: 'tel:+918579904446',
  whatsappHref: 'https://wa.me/918579904446',
  email: 'arconstructionconsultant@gmail.com',
  emailHref: 'mailto:arconstructionconsultant@gmail.com',
  address: 'Pillere No. 108, Parsa Bazar, Near SBI Bank, India',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Pillere+No.+108,+Parsa+Bazar,+Near+SBI+Bank,+India',
  officeHours: 'Monday – Saturday: 9:30 AM – 7:00 PM',
};

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Consultation',
    description:
      'We evaluate your plot dimensions, orientation, lifestyle goals, regulatory setbacks, and target budget before drawing a single line.',
  },
  {
    number: '02',
    title: 'Planning',
    description:
      'Detailed 2D floor plans, Vastu-aligned room zoning, natural light ventilation studies, and structural grid optimization.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Photorealistic 3D exterior elevations, material palettes, lighting plans, and working engineering drawings for crystal-clear clarity.',
  },
  {
    number: '04',
    title: 'Construction',
    description:
      'Disciplined site execution with certified materials, stage-wise structural supervision, transparent billing, and quality checklists.',
  },
  {
    number: '05',
    title: 'Handover',
    description:
      'Final finishing inspections, utility commissioning, interior detailing, and key handover with complete as-built documentation.',
  },
];

export const PROJECTS = [
  {
    id: 'sovereign-villa',
    title: 'The Sovereign Residence',
    category: 'Luxury Villas',
    location: 'Parsa Bazar, Patna',
    area: '4,800 sq. ft.',
    scope: 'Architecture, 3D Elevation & Turnkey Build',
    year: '2026',
    image: '/images/project-villa-1.jpg',
    alt: 'Contemporary two-story luxury villa with limestone cladding and illuminated glass facade at dusk',
    summary:
      'A bespoke two-story contemporary residence featuring cantilevered concrete overhangs, double-height foyer glazing, and a serene landscaped courtyard.',
    highlights: [
      'Seismic-resistant RCC frame with M25 grade structural concrete',
      'Natural travertine and brushed bronze exterior accents',
      'Rainwater harvesting and passive cross-ventilation orientation',
    ],
  },
  {
    id: 'aurelia-courtyard',
    title: 'Aurelia Courtyard Estate',
    category: 'Luxury Villas',
    location: 'Bailey Road Corridor',
    area: '6,200 sq. ft.',
    scope: 'Master Planning & Turnkey Construction',
    year: '2025',
    image: '/images/project-villa-2.jpg',
    alt: 'Modern courtyard villa with warm stone colonnade, lap pool, and timber terrace',
    summary:
      'Designed around an internal water court and shaded colonnade, balancing grand entertaining spaces with quiet private suites.',
    highlights: [
      'Central courtyard micro-climate cooling design',
      'Custom teakwood louvers and thermally insulated glazing',
      'Integrated outdoor terrace and reflection pool',
    ],
  },
  {
    id: 'parsa-heritage-duplex',
    title: 'Parsa Heritage Duplex',
    category: 'Residential Homes',
    location: 'Parsa Bazar, Near SBI Bank',
    area: '2,950 sq. ft.',
    scope: '2D Planning, Structural Design & Construction',
    year: '2026',
    image: '/images/project-residential-1.jpg',
    alt: 'Modern three-story urban family duplex with warm ivory plaster and recessed planted balconies',
    summary:
      'A multi-generational urban residence maximizing a compact corner plot with recessed green balconies, private study zones, and sunlit stairwells.',
    highlights: [
      '100% Vastu-compliant spatial planning across three levels',
      'Dual-unit flexibility with private terrace lounge',
      'Zero-compromise column layout optimizing carpet area',
    ],
  },
  {
    id: 'kankarbagh-urban-home',
    title: 'Serene Courtyard Townhome',
    category: 'Residential Homes',
    location: 'Kankarbagh, Patna',
    area: '2,400 sq. ft.',
    scope: 'Turnkey Construction with Materials',
    year: '2025',
    image: '/images/hero-projects.jpg',
    alt: 'Contemporary ivory stucco residential home with warm timber accents and manicured entry garden',
    summary:
      'Crafted for everyday comfort and longevity, blending timeless warm ivory masonry with durable modern waterproofing and concealed MEP lines.',
    highlights: [
      'Complete material procurement with transparent brand specs',
      'Skylit central staircase drawing daylight to ground floor',
      'Delivered within 11-month milestone schedule',
    ],
  },
  {
    id: 'veridian-cantilever',
    title: 'Veridian Cantilever Facade',
    category: 'Modern Elevations',
    location: 'Boring Road, Patna',
    area: '3,600 sq. ft.',
    scope: '3D Elevation & Facade Engineering',
    year: '2026',
    image: '/images/project-elevation-1.jpg',
    alt: 'Modern architectural elevation featuring cantilevered concrete slabs and vertical wood privacy louvers',
    summary:
      'An expressive street-facing elevation combining bold horizontal slab projections, vertical timber sunscreens, and warm architectural uplighting.',
    highlights: [
      'Daylight and twilight photorealistic 3D elevation modeling',
      'Weather-resistant HPL wood cladding & minimalist MS gate',
      'Concealed facade linear LED cove illumination',
    ],
  },
  {
    id: 'solstice-facade',
    title: 'Solstice Monolith Elevation',
    category: 'Modern Elevations',
    location: 'Danapur Cantt Road',
    area: '3,100 sq. ft.',
    scope: '3D Architectural Visualization & Material Palette',
    year: '2025',
    image: '/images/service-3d-elevation.jpg',
    alt: '3D exterior architectural elevation of a modern two-story residence with warm balcony lighting',
    summary:
      'Clean volumetric massing with warm neutral stone textures, recessed pergolas, and sculpted balcony parapets engineered for thermal comfort.',
    highlights: [
      'Three iterative facade concepts presented prior to execution',
      'Detailed elevation working drawings with exact coping levels',
      'Low-maintenance exterior textured mineral finishes',
    ],
  },
  {
    id: 'ivory-brass-penthouse',
    title: 'Ivory & Brass Residence Interior',
    category: 'Interior Spaces',
    location: 'Patliputra Colony',
    area: '2,750 sq. ft.',
    scope: 'Full Interior Design & Custom Joinery',
    year: '2026',
    image: '/images/project-interior-1.jpg',
    alt: 'Luxury modern kitchen and dining interior with fluted oak cabinetry, quartzite island, and brass fixtures',
    summary:
      'Warm ivory limewash walls paired with fluted white oak cabinetry, honed quartzite counters, and muted brushed-brass hardware.',
    highlights: [
      'Bespoke modular kitchen & hidden appliance pantry',
      'Layered ambient, task, and accent lighting scenes',
      'Custom Italian marble dining island and fluted wall paneling',
    ],
  },
  {
    id: 'atelier-living-suite',
    title: 'The Navy & Oak Living Suite',
    category: 'Interior Spaces',
    location: 'Rajendra Nagar',
    area: '2,100 sq. ft.',
    scope: 'Interior Architecture & Turnkey Furnishing',
    year: '2025',
    image: '/images/project-interior-2.jpg',
    alt: 'Refined contemporary living room with deep navy velvet seating, oak flooring, and brass chandelier',
    summary:
      'An understated luxury living space anchored by deep navy upholstery, custom floor-to-ceiling drapery, and bespoke brass lighting.',
    highlights: [
      'Acoustic gypsum false ceiling with recessed linear wash',
      'Custom-designed solid teak and brushed brass TV console',
      'End-to-end civil, electrical, and upholstery execution',
    ],
  },
  {
    id: 'horizon-rcc-structure',
    title: 'Horizon Structural Frame',
    category: 'Construction',
    location: 'Parsa Bazar Industrial Link',
    area: '5,400 sq. ft.',
    scope: 'Structural Engineering & RCC Execution',
    year: '2026',
    image: '/images/project-construction-1.jpg',
    alt: 'Clean modern residential construction site showing reinforced concrete columns and slab formwork',
    summary:
      'Precision multi-level RCC frame execution featuring laser-leveled formwork, Fe-550D TMT reinforcement, and rigorous cube testing.',
    highlights: [
      'Daily site engineer supervision & photographic progress logs',
      'Zero-honeycomb vibrated concrete slab casting',
      'Pre-slab concealed conduit and waterproofing treatment',
    ],
  },
  {
    id: 'summit-turnkey-build',
    title: 'Summit Turnkey Commercial-Residency',
    category: 'Construction',
    location: 'Phulwari Sharif Road',
    area: '4,200 sq. ft.',
    scope: 'Construction with Certified Materials',
    year: '2025',
    image: '/images/service-construction.jpg',
    alt: 'Organized modern building construction site at golden hour with precision steel and concrete framing',
    summary:
      'Mixed-use ground retail and upper residential floors built under a single-point turnkey contract with itemized material transparency.',
    highlights: [
      'Fixed milestone schedule with zero hidden cost escalation',
      'Anti-termite soil treatment and 3-coat terrace waterproofing',
      'Independent structural audit at plinth, lintel, and roof stages',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Luxury Villas',
  'Residential Homes',
  'Modern Elevations',
  'Interior Spaces',
  'Construction',
];
