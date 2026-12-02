const asset = (p) => `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`;

export const PROFILE = {
  name: 'Ilili Tajudin',
  wordmark: 'ILILI TAJUDIN',
  title: 'Architect & Interior Designer',
  degree: 'BSc in Architecture and Urban Planning',
  university: 'Arba Minch University Institute of Technology',
  graduationDate: 'June 2026',
  internship: 'Artlantis Architects and Engineers',
  location: 'Ethiopia',
  phone: '+251-910604072',
  email: 'hawanhawanitaj@gmail.com',
  socials: [
    { label: 'Instagram', handle: '@elillytaj9', url: 'https://instagram.com/elillytaj9' },
    { label: 'Telegram', handle: '@Elilly_taj', url: 'https://t.me/Elilly_taj' },
  ],
  cvUrl: asset('Ilili_Tajudin_Portfolio.pdf'),
  portraits: {
    studio: asset('images/profile/ilili-portrait-studio.webp'),
    evening: asset('images/profile/ilili-portrait-evening.webp'),
  },
};

export const SKILLS = [
  {
    pillar: 'BIM & Drafting',
    description:
      'Precision architectural documentation, construction detailing, and parametric building modeling from concept through execution.',
    tools: [
      { name: 'Autodesk Revit', level: 'Advanced' },
      { name: 'AutoCAD', level: 'Advanced' },
      { name: 'ArchiCAD', level: 'Proficient' },
    ],
  },
  {
    pillar: '3D Modeling & Rendering',
    description:
      'Photorealistic daylighting, material calibration, and immersive architectural walkthroughs for civic, hospitality, and interior spaces.',
    tools: [
      { name: 'SketchUp', level: 'Advanced' },
      { name: 'Lumion', level: 'Advanced' },
      { name: 'Enscape / V-Ray', level: 'Proficient' },
    ],
  },
  {
    pillar: 'Graphic Presentation',
    description:
      'Editorial portfolio curation, site analysis diagrams, urban zoning graphics, and client-ready spatial storytelling.',
    tools: [
      { name: 'Adobe Photoshop', level: 'Advanced' },
      { name: 'Adobe Illustrator', level: 'Proficient' },
      { name: 'Site Analysis & Zoning', level: 'Core Competency' },
    ],
  },
];

export const TIMELINE = [
  {
    period: '2021 — June 2026',
    role: 'BSc in Architecture and Urban Planning',
    organization: 'Arba Minch University Institute of Technology',
    location: 'Arba Minch, Ethiopia',
    summary:
      'Comprehensive architectural education emphasizing climate-responsive design, long-span civic structures, urban mobility hubs, sustainable local materials (CSEB and thatch), and contextual Ethiopian spatial identity.',
  },
  {
    period: '2024 — 2025',
    role: 'Architectural Intern',
    organization: 'Artlantis Architects and Engineers',
    location: 'Ethiopia',
    summary:
      'Collaborated on multi-story mixed-use developments and interior fit-outs, producing working AutoCAD floor plans, Revit BIM models, elevation details, and Lumion presentation renders.',
  },
  {
    period: '2024 — Present',
    role: 'Freelance Architect & Interior Designer',
    organization: 'Independent Practice',
    location: 'Adama & Addis Ababa, Ethiopia',
    summary:
      'Delivering end-to-end commercial and residential concepts including a G+4 urban mixed-use building and a luxury Beauty Salon & Spa interior in Adama with custom lighting and ergonomic zoning.',
  },
];

export const PROJECTS = [
  {
    number: '01',
    slug: 'mixed-use-building',
    title: 'Mixed-Use Building',
    shortTitle: 'Academic Mixed-Use',
    category: 'Academic',
    filterTags: ['Academic'],
    typology: 'Commercial, Office & Residential',
    location: 'Ethiopia',
    year: '2024',
    software: 'Revit, AutoCAD, Lumion, Photoshop',
    conceptTitle: 'Connectivity Through Spaces',
    featured: false,
    heroImage: asset('images/mixed-use-building/render-01.webp'),
    cardImage: asset('images/mixed-use-building/render-01-thumb.webp'),
    cardCaption: 'Ethiopia — Connectivity Through Spaces',
    summary:
      'A multi-level urban infill development weaving retail podiums, flexible office suites, and private residential terraces around a shaded social courtyard.',
    overview:
      'Located along a dense urban corridor in Ethiopia, this academic studio project investigates how mixed-program vertical architecture can foster daily community interaction without compromising residential privacy. The massing steps back at upper levels to create landscaped sky terraces and natural cross-ventilation corridors.',
    conceptNarrative:
      'Guided by "Connectivity Through Spaces," the ground and first floors open into a porous commercial atrium linked by elevated pedestrian bridges. Vertical louver fins mitigate harsh western solar gain while framing views across the city fabric, transitioning smoothly from vibrant street retail to tranquil apartment living above.',
    highlights: [
      'Porous ground-level arcade connecting street commerce to an internal landscaped courtyard',
      'Clear vertical zoning separating public retail, semi-public offices, and private residences',
      'Passive shading louvers calibrated for Ethiopian highland solar angles',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/mixed-use-building/render-01.webp'),
          title: 'Exterior Courtyard & Facade Perspective',
          caption: 'Interconnected commercial podium and shaded residential volumes.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/mixed-use-building/plan-01.svg'),
          title: 'Ground Floor Commercial & Atrium Plan',
          caption: 'Retail bays, central pedestrian plaza, and vertical circulation cores.',
        },
        {
          src: asset('images/mixed-use-building/plan-02.svg'),
          title: 'Typical Office & Residential Floor Plan',
          caption: 'Dual-aspect studio/office modules flanking the sky-bridge courtyard.',
        },
      ],
      elevations: [
        {
          src: asset('images/mixed-use-building/elevation-01.svg'),
          title: 'South Street Elevation',
          caption: 'Double-height retail plinth with timber and stone brise-soleil rhythm.',
        },
        {
          src: asset('images/mixed-use-building/section-01.svg'),
          title: 'Longitudinal Section A–A',
          caption: 'Stacked program separation and daylight atrium shaft.',
        },
      ],
    },
  },
  {
    number: '02',
    slug: 'arba-minch-bus-terminal',
    title: 'Arba Minch Bus Terminal',
    shortTitle: 'Arba Minch Bus Terminal',
    category: 'Academic',
    filterTags: ['Academic'],
    typology: 'Civic Transit & Urban Infrastructure',
    location: 'Kulfo Square, Arba Minch',
    year: '2024',
    software: 'Revit, SketchUp, Lumion, AutoCAD',
    conceptTitle: 'Urban & Landscape Integration',
    featured: false,
    heroImage: asset('images/arba-minch-bus-terminal/render-01.webp'),
    cardImage: asset('images/arba-minch-bus-terminal/render-01-thumb.webp'),
    cardCaption: 'Kulfo Square, Arba Minch — Urban & Landscape Integration',
    summary:
      'A civic transit interchange at Kulfo Square organized through terraced public plazas, shaded boarding bays, and intuitive pedestrian-vehicular separation.',
    overview:
      'As Arba Minch grows as a regional gateway in southern Ethiopia, Kulfo Square experiences intense congestion between intercity coaches, local minibuses, and pedestrians. This transit hub reorganizes vehicular circulation along dedicated outer lanes while reclaiming the central ground as a cool, tree-lined civic promenade.',
    conceptNarrative:
      'Rooted in "Urban & Landscape Integration," the terminal gently follows the natural slope of Kulfo Square using stepped terraced plazas, stormwater bioswales, and broad cantilevered steel-and-timber canopies. Passengers move beneath filtered daylight from ticketing halls directly to clearly numbered departure gates.',
    highlights: [
      'Complete separation of heavy bus bays, drop-off zones, and shaded pedestrian walkways',
      'Terraced landscape plazas acting as a welcoming civic front porch for Arba Minch',
      'Ventilated high-clearance canopies engineered for tropical Rift Valley heat',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/arba-minch-bus-terminal/render-01.webp'),
          title: 'Aerial Terminal & Terraced Plaza View',
          caption: 'Sweeping cantilevered canopies and vegetated pedestrian concourse at Kulfo Square.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/arba-minch-bus-terminal/plan-01.svg'),
          title: 'Site & Ground Concourse Masterplan',
          caption: 'Bus arrival/departure bays, ticketing concourse, and landscaped waiting terraces.',
        },
        {
          src: asset('images/arba-minch-bus-terminal/plan-02.svg'),
          title: 'Upper Mezzanine & Administration Plan',
          caption: 'Terminal operations control, driver lounge, and overlooking passenger cafe.',
        },
      ],
      elevations: [
        {
          src: asset('images/arba-minch-bus-terminal/elevation-01.svg'),
          title: 'Kulfo Square Approach Elevation',
          caption: 'Rhythmic timber-louver canopy profile and public plaza steps.',
        },
        {
          src: asset('images/arba-minch-bus-terminal/section-01.svg'),
          title: 'Cross Section Through Concourse & Bays',
          caption: 'Stack-ventilation roof monitor and cantilevered shelter overhang.',
        },
      ],
    },
  },
  {
    number: '03',
    slug: 'convention-exhibition-center',
    title: 'Long-Span Convention & Exhibition Center',
    shortTitle: 'Convention & Exhibition Center',
    category: 'Academic',
    filterTags: ['Academic'],
    typology: 'Civic & Cultural',
    location: 'Shecha, Arba Minch',
    year: '2025',
    software: 'Revit, SketchUp, Lumion',
    conceptTitle: 'Confluence',
    featured: true,
    heroImage: asset('images/convention-exhibition-center/render-01.webp'),
    cardImage: asset('images/convention-exhibition-center/render-01-thumb.webp'),
    cardCaption: 'Shecha, Arba Minch — Civic & Cultural Confluence',
    summary:
      'A landmark long-span cultural and conference complex overlooking Lakes Abaya and Chamo, merging Dorze weaving geometry with contemporary structural shell trusses.',
    overview:
      'Addressing Arba Minch’s growing need for regional conferencing, cultural exhibitions, and tourism infrastructure, the site in Shecha commands panoramic views toward the twin Rift Valley lakes and the Nechisar "Bridge of God" ridge.',
    conceptNarrative:
      'Conceived around the theme of "Confluence," the architectural form synthesizes natural and cultural elements: the sweeping contours of Lakes Abaya and Chamo meet the tactile geometry of traditional Dorze dome dwellings. A monumental long-span curved ribbed roof shell with a central geodesic skylight unites a 1,200-seat plenary hall, modular exhibition galleries, and landscaped lakeside plazas.',
    highlights: [
      'Long-span curved steel space-truss shell eliminating interior columns across the main exhibition hall',
      'Geodesic glass oculus drawing diffused natural zenithal daylight into the central confluence foyer',
      'Landscaped arrival forecourt with water feature celebrating the Abaya–Chamo hydrological link',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/convention-exhibition-center/render-01.webp'),
          title: 'Aerial Golden Hour Render',
          caption: 'Dorze-inspired ribbed shell roof, glass dome skylight, and arrival plaza fountain.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/convention-exhibition-center/plan-01.svg'),
          title: 'Ground Floor Exhibition & Plenary Plan',
          caption: 'Main exhibition hall, 1,200-seat auditorium, VIP suites, and confluence lobby.',
        },
        {
          src: asset('images/convention-exhibition-center/plan-02.svg'),
          title: 'First Floor Gallery & Conference Suites',
          caption: 'Breakout seminar rooms, press terrace, and mezzanine overlooking the atrium.',
        },
      ],
      elevations: [
        {
          src: asset('images/convention-exhibition-center/elevation-01.svg'),
          title: 'Lakeside East Elevation',
          caption: 'Sweeping shell curvature framing the Rift Valley horizon.',
        },
        {
          src: asset('images/convention-exhibition-center/section-01.svg'),
          title: 'Long-Span Shell Truss Section',
          caption: 'Structural rib geometry, geodesic dome skylight, and acoustic hall profile.',
        },
      ],
    },
  },
  {
    number: '04',
    slug: 'arba-minch-eco-resort',
    title: 'Arba Minch Eco-Resort',
    shortTitle: 'Eco-Resort',
    category: 'Academic',
    filterTags: ['Academic'],
    typology: 'Sustainable Hospitality & Resort',
    location: 'Arba Minch, Ethiopia',
    year: '2025',
    software: 'Revit, SketchUp, Lumion, AutoCAD',
    conceptTitle: 'Natural Continuity & Low-Cost Design',
    featured: true,
    heroImage: asset('images/arba-minch-eco-resort/render-01.webp'),
    cardImage: asset('images/arba-minch-eco-resort/render-01-thumb.webp'),
    cardCaption: 'RESORT — Arba Minch, Ethiopia',
    summary:
      'A low-impact hospitality retreat built with compressed stabilized earth blocks (CSEB), local timber, and deep overhanging roofs tuned for passive thermal comfort.',
    overview:
      'Positioned amidst lush tropical vegetation near the lakeshores of Arba Minch, this eco-resort demonstrates how affordable, regionally sourced construction can achieve refined hospitality comfort without heavy mechanical cooling.',
    conceptNarrative:
      'Guided by "Natural Continuity & Low-Cost Design," guest pavilions and the central poolside clubhouse employ Compressed Stabilized Earth Blocks (CSEB) for high thermal mass, paired with breathable timber gable trusses and thatched-inspired roof overhangs. Operable glazed sliders blur indoor lounges with shaded verandas and the central pool terrace.',
    highlights: [
      'Locally pressed CSEB masonry reducing embodied carbon and regulating indoor temperatures',
      'Deep eaves and clerestory ridge vents promoting continuous passive cross-ventilation',
      'Clustered pavilion siting preserving mature palm and native canopy trees on site',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/arba-minch-eco-resort/render-01.webp'),
          title: 'Poolside Clubhouse & Timber Pavilion',
          caption: 'Warm timber gable framing, CSEB walls, and tropical pool deck.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/arba-minch-eco-resort/plan-01.svg'),
          title: 'Resort Clubhouse & Pool Deck Plan',
          caption: 'Open-air dining veranda, reception lounge, kitchen service core, and pool terrace.',
        },
        {
          src: asset('images/arba-minch-eco-resort/plan-02.svg'),
          title: 'Typical Guest Bungalow Plan',
          caption: 'Private shaded veranda, cross-ventilated suite, and garden court bathroom.',
        },
      ],
      elevations: [
        {
          src: asset('images/arba-minch-eco-resort/elevation-01.svg'),
          title: 'Poolfront South Elevation',
          caption: 'Layered timber roof overhangs and full-height folding glass doors.',
        },
        {
          src: asset('images/arba-minch-eco-resort/section-01.svg'),
          title: 'Passive Cooling Cross Section',
          caption: 'Prevailing breeze intake, high ridge exhaust, and CSEB thermal wall assembly.',
        },
      ],
    },
  },
  {
    number: '05',
    slug: 'g4-mixed-use-building',
    title: 'G+4 Mixed-Use Building',
    shortTitle: 'Contemporary Mixed-Use',
    category: 'Freelance',
    filterTags: ['Freelance'],
    typology: 'Commercial, Banking, Cafe & Residential',
    location: 'Ethiopia',
    year: '2025',
    software: 'AutoCAD, Revit, SketchUp, Lumion',
    conceptTitle: 'Contemporary Urban Rhythm',
    featured: true,
    heroImage: asset('images/g4-mixed-use-building/render-01.webp'),
    cardImage: asset('images/g4-mixed-use-building/render-01-thumb.webp'),
    cardCaption: 'MIXED-USE — Contemporary Urban Infill',
    summary:
      'A commissioned five-story urban commercial and apartment building integrating ground-floor retail shops, a bank branch, first-floor cafe terrace, and upper residences.',
    overview:
      'Designed as a freelance commission for an active urban parcel, the G+4 Mixed-Use Building maximizes rentable commercial frontage on the lower levels while delivering bright, spacious two- and three-bedroom apartments above.',
    conceptNarrative:
      'Defined by a crisp interplay of white stucco planes, dark charcoal structural bands, and recessed glass balconies, the facade articulates each program tier clearly. Ground-floor retail bays and the corner bank hall welcome street foot traffic, a first-floor cafe terrace animates the streetscape, and upper residential floors enjoy private cantilevered outdoor space.',
    highlights: [
      'High-visibility corner banking hall and modular retail units on the ground level',
      'Dedicated residential lobby and lift core separated from public commercial circulation',
      'Alternating balcony projections creating dynamic shadow relief across the charcoal-and-white facade',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/g4-mixed-use-building/render-01.webp'),
          title: 'Street Perspective Render',
          caption: 'Five-story white and charcoal facade with ground retail and cantilevered balconies.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/g4-mixed-use-building/plan-01.svg'),
          title: 'Ground Floor Bank & Retail Plan',
          caption: 'Corner bank branch, commercial shops, parking apron, and rear residential stair/lift core.',
        },
        {
          src: asset('images/g4-mixed-use-building/plan-02.svg'),
          title: 'Typical Residential Floor Plan (2nd–4th)',
          caption: 'Two 3-bedroom apartments per floor with private balconies and daylight shafts.',
        },
      ],
      elevations: [
        {
          src: asset('images/g4-mixed-use-building/elevation-01.svg'),
          title: 'Front Street Elevation',
          caption: 'Proportioned fenestration grid and recessed charcoal balcony frames.',
        },
        {
          src: asset('images/g4-mixed-use-building/section-01.svg'),
          title: 'Building Section Through Core',
          caption: 'Vertical stair/elevator core and 3.6m ground commercial clearance.',
        },
      ],
    },
  },
  {
    number: '06',
    slug: 'beauty-salon-spa-adama',
    title: 'Beauty Salon & Spa Interior',
    shortTitle: 'Beauty Salon & Spa',
    category: 'Freelance / Interior',
    filterTags: ['Freelance', 'Interior Design'],
    typology: 'Interior Design & Commercial Fit-Out',
    location: 'Adama, Ethiopia',
    year: '2025',
    software: 'SketchUp, AutoCAD, Lumion, Photoshop',
    conceptTitle: 'Warm Luxury & Ergonomic Flow',
    featured: true,
    heroImage: asset('images/beauty-salon-spa-adama/render-01.webp'),
    cardImage: asset('images/beauty-salon-spa-adama/render-01-thumb.webp'),
    cardCaption: 'INTERIOR — Adama, Ethiopia',
    summary:
      'A serene, warm-lit beauty salon and spa interior in Adama balancing bespoke fluted oak millwork, backlit arched mirrors, and efficient acoustic treatment zoning.',
    overview:
      'Commissioned to transform a commercial shell in Adama into an elevated wellness and beauty destination, this interior architecture project orchestrates client arrival, hair styling, manicure/pedicure stations, and private spa rooms within a compact footprint.',
    conceptNarrative:
      'Warm indirect cove lighting washes across vertical oak slats and polished travertine marble, establishing an immediately calming sensory rhythm. Backlit circular and arched mirrors serve as luminous focal anchors along each styling bay, while acoustic partitions transition guests smoothly from the energetic central manicure table to quiet massage and facial suites.',
    highlights: [
      'Layered lighting scheme combining 3000K architectural coves, mirror halos, and task pendants',
      'Ergonomic circulation separating wet wash zones, styling stations, and private spa suites',
      'Bespoke fluted oak paneling, brass trim details, and low-maintenance travertine flooring',
    ],
    visuals: {
      renders: [
        {
          src: asset('images/beauty-salon-spa-adama/render-01.webp'),
          title: 'Main Styling Hall & Central Reception',
          caption: 'Fluted wood slat walls, backlit circular mirrors, and warm travertine floor.',
        },
      ],
      floorPlans: [
        {
          src: asset('images/beauty-salon-spa-adama/plan-01.svg'),
          title: 'Interior Furniture & Zoning Plan',
          caption: 'Reception, 6 styling stations, central nail bar, wash lounge, and private spa rooms.',
        },
        {
          src: asset('images/beauty-salon-spa-adama/plan-02.svg'),
          title: 'Reflected Ceiling & Lighting Plan',
          caption: 'Recessed linear cove tracks, halo mirror circuits, and acoustic ceiling baffles.',
        },
      ],
      elevations: [
        {
          src: asset('images/beauty-salon-spa-adama/elevation-01.svg'),
          title: 'Styling Wall Interior Elevation',
          caption: 'Fluted oak paneling rhythm, recessed product niches, and arched mirror details.',
        },
        {
          src: asset('images/beauty-salon-spa-adama/section-01.svg'),
          title: 'Longitudinal Interior Section',
          caption: 'Ceiling cove drop heights and spatial flow toward private spa suites.',
        },
      ],
    },
  },
];

export const SELECTED_SLUGS = [
  'arba-minch-eco-resort',
  'g4-mixed-use-building',
  'beauty-salon-spa-adama',
];
