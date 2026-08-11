export interface ProjectImage {
  src: string
  title: string
  description: string
  type: 'render' | 'interior' | 'exterior' | 'facade' | 'plan' | 'section' | 'elevation' | 'drawing'
  section?: string
  fit?: 'cover' | 'contain'
}

export interface ProjectSection {
  id: string
  title: string
  description: string
  meta?: string
}

export interface Project {
  slug: string
  num: string
  title: string
  category: string
  location: string
  year: string
  shortDescription: string
  introduction?: string
  coverImage: string
  images: ProjectImage[]
  sections?: ProjectSection[]
  collection?: {
    title: string
    description: string
  }
  nextProject: {
    slug: string
    num: string
    title: string
    category: string
    coverImage: string
  } | null
}

export const projects: Project[] = [
  {
    slug: 'architectural-bim-3d-modeling',
    num: '01',
    title: 'Architectural BIM & 3D Modeling',
    category: 'Professional Experience',
    location: 'Sharjah Engineering Consultants',
    year: 'May 2024 – May 2026',
    shortDescription:
      'A collection of professional architectural modeling and visualization work developed through BIM-based workflows. The work includes detailed three-dimensional modeling, facade development, material coordination, integrated architectural lighting, and high-quality visual presentation. It also includes an AI-assisted architectural visualization study exploring contemporary residential forms and fluid facade compositions.',
    coverImage: '/project1/optimized/bim-001.webp',
    sections: [
      {
        id: 'bim',
        title: 'BIM Modeling and Villa Visualization',
        description:
          'A contemporary villa developed through architectural modeling and visualization, with a focus on facade composition, material coordination, integrated lighting, and detailed entrance treatments.',
      },
      {
        id: 'ai',
        title: 'AI-Assisted Architectural Visualization',
        description:
          'An exploratory residential visualization featuring fluid balcony lines, layered facade elements, warm material accents, and contemporary glazing. This study focuses on visual concept development and architectural atmosphere.',
      },
      {
        id: 'residential-building-bim',
        title: 'Residential Building BIM Documentation',
        meta: 'Residential Building • BIM Modeling & Documentation • Sharjah, UAE',
        description:
          'A comprehensive BIM-based architectural documentation project for a multi-story residential building in Sharjah. The work includes coordinated floor plans, elevations, architectural sections, façade development, and detailed three-dimensional BIM views. The project demonstrates the transformation of technical architectural drawings into an integrated and visually clear building model.',
      },
      {
        id: 'high-rise-residential-tower',
        title: 'High-Rise Residential Tower BIM Documentation',
        meta: 'Residential Tower • BIM Modeling & Documentation • Al Nahda, Sharjah, UAE',
        description:
          'A comprehensive BIM modeling and architectural documentation project for a high-rise residential tower located in Al Nahda, Sharjah. The building consists of a ground level, six parking floors, and eighteen typical residential floors. The work includes coordinated architectural plans, tower elevations, sections, vertical circulation details, and integrated three-dimensional BIM views demonstrating the development of the building from its podium to the upper residential levels.',
      },
    ],
    images: [
      {
        src: '/project1/optimized/bim-001.webp',
        title: 'Main Villa Facade — Front Perspective',
        description: 'Main Villa Facade — Front Perspective',
        type: 'render',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-002.webp',
        title: 'Side Perspective — Entrance and Garage',
        description: 'Side Perspective — Entrance and Garage',
        type: 'render',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-003.webp',
        title: 'Main Entrance and Facade Composition',
        description: 'Main Entrance and Facade Composition',
        type: 'facade',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-004.webp',
        title: 'Rear Facade and Outdoor Connection',
        description: 'Rear Facade and Outdoor Connection',
        type: 'facade',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-005.webp',
        title: 'Facade Materials and Lighting Details',
        description: 'Facade Materials and Lighting Details',
        type: 'facade',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-006.webp',
        title: 'Entrance Steps and Integrated Lighting',
        description: 'Entrance Steps and Integrated Lighting',
        type: 'exterior',
        section: 'bim',
      },
      {
        src: '/project1/optimized/bim-007.webp',
        title: 'Architectural Details and Material Junctions',
        description: 'Architectural Details and Material Junctions',
        type: 'facade',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/01.webp',
        title: 'Villa Site Development Plan and Project Information',
        description: 'Villa Site Development Plan and Project Information',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/02.webp',
        title: 'Ground Floor Plan',
        description: 'Ground Floor Plan',
        type: 'plan',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/03.webp',
        title: 'First Floor Plan',
        description: 'First Floor Plan',
        type: 'plan',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/04.webp',
        title: 'Roof Floor Plan',
        description: 'Roof Floor Plan',
        type: 'plan',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/05.webp',
        title: 'Upper Roof Plan',
        description: 'Upper Roof Plan',
        type: 'plan',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/06.webp',
        title: 'Front and Side Elevations',
        description: 'Front and Side Elevations',
        type: 'elevation',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/07.webp',
        title: 'Rear and Side Elevations',
        description: 'Rear and Side Elevations',
        type: 'elevation',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/08.webp',
        title: 'Architectural Sections and Level Relationships',
        description: 'Architectural Sections and Level Relationships',
        type: 'section',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/09.webp',
        title: 'BIM Isometric View — Front and Side Facades',
        description: 'BIM Isometric View — Front and Side Facades',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/10.webp',
        title: 'BIM Isometric View — Rear Facade',
        description: 'BIM Isometric View — Rear Facade',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/11.webp',
        title: 'BIM Isometric View — Villa Massing and Site',
        description: 'BIM Isometric View — Villa Massing and Site',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/12.webp',
        title: 'BIM Isometric View — Main Entrance and Facade',
        description: 'BIM Isometric View — Main Entrance and Facade',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/villa-drawings/13.webp',
        title: 'Boundary Wall Plan, Elevations, and Details',
        description: 'Boundary Wall Plan, Elevations, and Details',
        type: 'drawing',
        section: 'bim',
      },
      {
        src: '/project1/optimized/ai-12.webp',
        title: 'Main Residential Concept — Urban Perspective',
        description: 'Main Residential Concept — Urban Perspective',
        type: 'render',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-05.webp',
        title: 'Main Facade — Front View',
        description: 'Main Facade — Front View',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-13.webp',
        title: 'Facade Composition and Main Entrance',
        description: 'Facade Composition and Main Entrance',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-19.webp',
        title: 'Residential Facade at Sunset',
        description: 'Residential Facade at Sunset',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-20.webp',
        title: 'Elevated View — Balconies and Site Relationship',
        description: 'Elevated View — Balconies and Site Relationship',
        type: 'exterior',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-16.webp',
        title: 'Low-Angle View — Curved Balcony Lines',
        description: 'Low-Angle View — Curved Balcony Lines',
        type: 'exterior',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-21.webp',
        title: 'Glazing, Materials, and Balcony Details',
        description: 'Glazing, Materials, and Balcony Details',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-24.webp',
        title: 'Curved Facade and Layered Balconies',
        description: 'Curved Facade and Layered Balconies',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-04.webp',
        title: 'Entrance and Facade Details',
        description: 'Entrance and Facade Details',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-32.webp',
        title: 'Facade Material and Balcony Study',
        description: 'Facade Material and Balcony Study',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-33.webp',
        title: 'Curved Elements and Detail Studies',
        description: 'Curved Elements and Detail Studies',
        type: 'facade',
        section: 'ai',
      },
      {
        src: '/project1/optimized/ai-34.webp',
        title: 'Glazing, Landscaping, and Entrance Details',
        description: 'Glazing, Landscaping, and Entrance Details',
        type: 'exterior',
        section: 'ai',
      },
      {
        src: '/project1/optimized/4886-05/01.webp',
        title: 'Final Exterior Visualization',
        description: 'Final exterior visualization showing the overall architectural massing, façade treatment, balconies, and selected materials.',
        type: 'render',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/02.webp',
        title: 'Ground-Floor Plan',
        description: 'Ground-floor plan illustrating the entrance organization, internal circulation, spatial distribution, and service areas.',
        type: 'plan',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/03.webp',
        title: 'Typical-Floor Plan',
        description: 'Typical-floor plan showing the arrangement of the residential units and their relationship with the vertical circulation core.',
        type: 'plan',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/04.webp',
        title: 'Fifth-Floor Plan',
        description: 'Fifth-floor plan illustrating the spatial organization and architectural setbacks at the upper building level.',
        type: 'plan',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/05.webp',
        title: 'Roof Plan',
        description: 'Roof plan showing the service elements, circulation, and final organization of the upper level.',
        type: 'plan',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/06.webp',
        title: 'Front Elevation',
        description: 'Front elevation showing the arrangement of openings and balconies and the vertical and horizontal rhythm of the façade.',
        type: 'elevation',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/07.webp',
        title: 'Rear Elevation',
        description: 'Rear elevation presenting the distribution of openings and architectural elements across the building levels.',
        type: 'elevation',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/08.webp',
        title: 'Side Elevation',
        description: 'Side elevation illustrating the proportions of the architectural mass and the relationship between the building levels.',
        type: 'elevation',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/09.webp',
        title: 'Architectural Section A-A',
        description: 'Architectural section A-A showing the internal heights, floor relationships, and vertical circulation system.',
        type: 'section',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/10.webp',
        title: 'Architectural Section B-B',
        description: 'Architectural section B-B illustrating the internal building composition and the relationship between its spaces and levels.',
        type: 'section',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/11.webp',
        title: 'Three-Dimensional BIM View',
        description: 'Three-dimensional BIM view showing the organization of floors, residential units, and façade elements within an integrated architectural model.',
        type: 'drawing',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4886-05/12.webp',
        title: 'Integrated Upper BIM Perspective',
        description: 'Integrated upper BIM perspective showing the complete building composition and the coordination of its architectural elements from the ground floor to the roof.',
        type: 'drawing',
        section: 'residential-building-bim',
      },
      {
        src: '/project1/optimized/4953-09/01.webp',
        title: 'Main Exterior Visualization',
        description: 'Main exterior visualization of the residential tower in Al Nahda, Sharjah, showing the building’s vertical composition, façade treatment, and the relationship between the podium and the upper residential floors.',
        type: 'render',
        section: 'high-rise-residential-tower',
        fit: 'contain',
      },
      {
        src: '/project1/optimized/4953-09/02.webp',
        title: 'Ground-Floor Plan',
        description: 'Ground-floor plan showing the entrances, service spaces, and the tower’s vertical circulation core.',
        type: 'plan',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/03.webp',
        title: 'Parking-Floor Plan',
        description: 'Parking-floor plan illustrating vehicle circulation, parking distribution, and the connection with the tower core.',
        type: 'plan',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/04.webp',
        title: 'Typical Residential-Floor Plan',
        description: 'Typical residential-floor plan showing the arrangement of residential units around the circulation and service core.',
        type: 'plan',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/05.webp',
        title: 'Roof Plan',
        description: 'Roof plan showing the organization of the upper level and the tower’s associated service elements.',
        type: 'plan',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/06.webp',
        title: 'Front and Rear Elevations',
        description: 'Front and rear tower elevations showing the vertical rhythm of the openings and the architectural composition of the podium and upper levels.',
        type: 'elevation',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/07.webp',
        title: 'Side Elevations',
        description: 'Side elevations illustrating the proportions of the high-rise mass and the façade treatment across the full height of the building.',
        type: 'elevation',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/08.webp',
        title: 'Architectural Tower Sections',
        description: 'Architectural tower sections illustrating the relationship between the podium, parking levels, residential floors, and vertical circulation core.',
        type: 'section',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/09.webp',
        title: 'Ground-Floor BIM View',
        description: 'Three-dimensional BIM view of the ground floor showing the spatial distribution and principal architectural elements.',
        type: 'drawing',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/10.webp',
        title: 'Tower Podium BIM Perspective',
        description: 'BIM perspective showing the tower podium and the development of the architectural model through the lower levels.',
        type: 'drawing',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/11.webp',
        title: 'Residential Floors BIM Perspective',
        description: 'Integrated BIM perspective illustrating the organization of the residential floors and the repetition of units around the tower’s central core.',
        type: 'drawing',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/12.webp',
        title: 'Complete Tower BIM Model',
        description: 'Complete BIM model of the tower showing its final composition and the relationship between the podium and the high-rise residential volume.',
        type: 'drawing',
        section: 'high-rise-residential-tower',
      },
      {
        src: '/project1/optimized/4953-09/13.webp',
        title: 'Technical Architectural Perspective',
        description: 'Technical architectural perspective of the tower showing the final massing and the relationship between the podium and repeated floors within the integrated BIM model.',
        type: 'drawing',
        section: 'high-rise-residential-tower',
      },
    ],
    nextProject: {
      slug: 'environmental-research-center',
      num: '02',
      title: 'Environmental Research Center',
      category: 'Academic Architectural Project',
      coverImage: '/project2/environmental-exhibition/optimized/renders/13.webp',
    },
  },
  {
    slug: 'environmental-research-center',
    num: '02',
    title: 'Environmental Research Center',
    category: 'Academic Architectural Project',
    location: 'Reuse of an Old Glass Factory',
    year: 'Academic Project',
    shortDescription:
      'An adaptive reuse project transforming an old glass factory into an environmental research and educational center.',
    introduction:
      'The Environmental Research Center is an adaptive reuse proposal for an old glass factory located within a historic industrial district. The project preserves the industrial identity of the existing structure while introducing contemporary architectural interventions, sustainable systems, educational spaces, and environmental research facilities.',
    coverImage: '/project2/environmental-exhibition/optimized/renders/13.webp',
    sections: [
      {
        id: 'environmental-exhibition',
        title: 'Environmental Exhibition',
        description:
          'The Environmental Exhibition forms a central component of the research center. Its design combines open exhibition spaces, interconnected circulation paths, transparent structural elements, and distinctive curved roof systems. The exhibition provides an interactive environment for presenting environmental research, sustainable technologies, and educational content.',
      },
      {
        id: 'agricultural-research-academy',
        title: 'Agricultural Research Academy',
        description:
          'The Agricultural Research Academy is an educational and research component within the Environmental Research Center. Its design organizes laboratories, learning spaces, research facilities, and shared courtyards around a clear circulation system. The academy preserves the industrial character of the reused complex while introducing flexible academic spaces, transparent structural elements, natural lighting, and visual connections between its different levels.',
      },
    ],
    images: [
      {
        src: '/project2/environmental-exhibition/optimized/renders/13.webp',
        title: 'Main Exhibition Structure — Exterior Perspective',
        description: 'Main Exhibition Structure — Exterior Perspective',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/8.webp',
        title: 'Main Entrance and Curved Roof Structure',
        description: 'Main Entrance and Curved Roof Structure',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/9.webp',
        title: 'Interior Exhibition Space and Structural Roof',
        description: 'Interior Exhibition Space and Structural Roof',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/10.webp',
        title: 'Interactive Exhibition Area and Vertical Circulation',
        description: 'Interactive Exhibition Area and Vertical Circulation',
        type: 'interior',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/11.webp',
        title: 'Courtyard and Exhibition Circulation',
        description: 'Courtyard and Exhibition Circulation',
        type: 'exterior',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/12.webp',
        title: 'Interior View Across the Exhibition Levels',
        description: 'Interior View Across the Exhibition Levels',
        type: 'interior',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/14.webp',
        title: 'Overall Exhibition Massing',
        description: 'Overall Exhibition Massing',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/1.webp',
        title: 'Exhibition Building — General Perspective',
        description: 'Exhibition Building — General Perspective',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/renders/frec.webp',
        title: 'Structural System and Circulation Concept',
        description: 'Structural System and Circulation Concept',
        type: 'render',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/plans/1.webp',
        title: 'Main Floor Plan and Exhibition Organization',
        description: 'Main Floor Plan and Exhibition Organization',
        type: 'plan',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/plans/2.webp',
        title: 'Upper-Level Plan and Spatial Distribution',
        description: 'Upper-Level Plan and Spatial Distribution',
        type: 'plan',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/plans/3.webp',
        title: 'Site Relationship and Circulation Plan',
        description: 'Site Relationship and Circulation Plan',
        type: 'plan',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/sections/1.webp',
        title: 'Section Through the Curved Exhibition Halls',
        description: 'Section Through the Curved Exhibition Halls',
        type: 'section',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/sections/2.webp',
        title: 'Longitudinal Section and Level Connections',
        description: 'Longitudinal Section and Level Connections',
        type: 'section',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/elevations/2.webp',
        title: 'Main Exhibition Elevation',
        description: 'Main Exhibition Elevation',
        type: 'elevation',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/elevations/6.webp',
        title: 'Secondary Elevation and Roof Profile',
        description: 'Secondary Elevation and Roof Profile',
        type: 'elevation',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/exploded-views/1.webp',
        title: 'Exploded View — Main Spatial Organization',
        description: 'Exploded View — Main Spatial Organization',
        type: 'drawing',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/exploded-views/2.webp',
        title: 'Exhibition Levels and Circulation Elements',
        description: 'Exhibition Levels and Circulation Elements',
        type: 'drawing',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/exploded-views/3.webp',
        title: 'Structural and Spatial Components',
        description: 'Structural and Spatial Components',
        type: 'drawing',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/exploded-views/4.webp',
        title: 'Floor Plates and Exhibition Layout',
        description: 'Floor Plates and Exhibition Layout',
        type: 'drawing',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/environmental-exhibition/optimized/exploded-views/5.webp',
        title: 'Complete Exploded Assembly',
        description: 'Complete Exploded Assembly',
        type: 'drawing',
        section: 'environmental-exhibition',
      },
      {
        src: '/project2/research-academy/optimized/renders/1.webp',
        title: 'Main Interior — Central Staircase and Circulation',
        description: 'Main Interior — Central Staircase and Circulation',
        type: 'interior',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/renders/2.webp',
        title: 'Courtyard Connection and Elevated Walkways',
        description: 'Courtyard Connection and Elevated Walkways',
        type: 'render',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/renders/3.webp',
        title: 'Overall Academy Massing and Roof Structure',
        description: 'Overall Academy Massing and Roof Structure',
        type: 'render',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/renders/33.webp',
        title: 'Exterior Perspective and Structural Organization',
        description: 'Exterior Perspective and Structural Organization',
        type: 'exterior',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/renders/4.webp',
        title: 'Upper-Level View and Visual Connection',
        description: 'Upper-Level View and Visual Connection',
        type: 'interior',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/plans/1.webp',
        title: 'Ground Floor Plan — Laboratories and Shared Courtyards',
        description: 'Ground Floor Plan — Laboratories and Shared Courtyards',
        type: 'plan',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/plans/2.webp',
        title: 'Upper Floor Plan — Learning and Research Spaces',
        description: 'Upper Floor Plan — Learning and Research Spaces',
        type: 'plan',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/sections/1.webp',
        title: 'Longitudinal Section and Internal Circulation',
        description: 'Longitudinal Section and Internal Circulation',
        type: 'section',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/sections/2.webp',
        title: 'Cross Section Through the Central Space',
        description: 'Cross Section Through the Central Space',
        type: 'section',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/elevations/2F.webp',
        title: 'Main Academy Elevation',
        description: 'Main Academy Elevation',
        type: 'elevation',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/elevations/F32.webp',
        title: 'Longitudinal Elevation and Entrance Connection',
        description: 'Longitudinal Elevation and Entrance Connection',
        type: 'elevation',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/elevations/FF1.webp',
        title: 'Entrance Elevation and Structural Expression',
        description: 'Entrance Elevation and Structural Expression',
        type: 'elevation',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/elevations/fi1.webp',
        title: 'Secondary Academy Elevation',
        description: 'Secondary Academy Elevation',
        type: 'elevation',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/elevations/fi2.webp',
        title: 'Side Elevation and Facade Rhythm',
        description: 'Side Elevation and Facade Rhythm',
        type: 'elevation',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/exploded-views/1.webp',
        title: 'Ground-Level Spatial Organization',
        description: 'Ground-Level Spatial Organization',
        type: 'drawing',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/exploded-views/2.webp',
        title: 'Upper-Level Academic Spaces',
        description: 'Upper-Level Academic Spaces',
        type: 'drawing',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/exploded-views/3.webp',
        title: 'Floor Plates and Spatial Relationship',
        description: 'Floor Plates and Spatial Relationship',
        type: 'drawing',
        section: 'agricultural-research-academy',
      },
      {
        src: '/project2/research-academy/optimized/exploded-views/4F.webp',
        title: 'Complete Exploded Assembly — Structure, Roof, and Spaces',
        description: 'Complete Exploded Assembly — Structure, Roof, and Spaces',
        type: 'drawing',
        section: 'agricultural-research-academy',
      },
    ],
    nextProject: {
      slug: 'five-star-hotel-design',
      num: '03',
      title: 'Design and Layout of a 5-Star Hotel',
      category: 'Architectural and Landscape Design',
      coverImage: '/project3/optimized/fin4.webp',
    },
  },
  {
    slug: 'five-star-hotel-design',
    num: '03',
    title: 'Design and Layout of a 5-Star Hotel',
    category: 'Architectural and Landscape Design',
    location: 'Land Hammam Al-Qarmani',
    year: 'Portfolio Project',
    shortDescription:
      'A five-star hotel design proposed for Land Hammam Al-Qarmani, a location distinguished by its historical and cultural character. The project combines hotel architecture, landscape design, and comprehensive site planning to create a refined hospitality destination. Classical facade details are balanced with modern functionality, while landscaped courtyards, pedestrian paths, seating areas, and water features enhance the visitor experience and connect the building with its surroundings.',
    coverImage: '/project3/optimized/fin4.webp',
    images: [
      {
        src: '/project3/optimized/fin4.webp',
        title: 'Main Hotel Facade and Entrance',
        description: 'Main Hotel Facade and Entrance',
        type: 'render',
        section: 'Hotel Architecture',
      },
      {
        src: '/project3/optimized/fin2.webp',
        title: 'Corner Perspective and Street Presence',
        description: 'Corner Perspective and Street Presence',
        type: 'render',
        section: 'Hotel Architecture',
      },
      {
        src: '/project3/optimized/fin3.webp',
        title: 'Entrance Facade and Landscaped Forecourt',
        description: 'Entrance Facade and Landscaped Forecourt',
        type: 'facade',
        section: 'Hotel Architecture',
      },
      {
        src: '/project3/optimized/fin5.webp',
        title: 'Facade Details and Internal Passage',
        description: 'Facade Details and Internal Passage',
        type: 'facade',
        section: 'Hotel Architecture',
      },
      {
        src: '/project3/optimized/10.webp',
        title: 'Overall Landscape Design',
        description: 'Overall Landscape Design',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/5.webp',
        title: 'Central Garden and Main Gathering Area',
        description: 'Central Garden and Main Gathering Area',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/6.webp',
        title: 'Elevated View of the Courtyard and Water Features',
        description: 'Elevated View of the Courtyard and Water Features',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/8.webp',
        title: 'Pedestrian Path and Landscaped Courtyard',
        description: 'Pedestrian Path and Landscaped Courtyard',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/1.webp',
        title: 'Arched Walkway and Garden Entrance',
        description: 'Arched Walkway and Garden Entrance',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/2.webp',
        title: 'Garden View Through the Main Arch',
        description: 'Garden View Through the Main Arch',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/3.webp',
        title: 'Covered Arcade and Pedestrian Circulation',
        description: 'Covered Arcade and Pedestrian Circulation',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/4.webp',
        title: 'Landscape Framing Through the Arches',
        description: 'Landscape Framing Through the Arches',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/7.webp',
        title: 'Courtyard, Seating, and Water Features',
        description: 'Courtyard, Seating, and Water Features',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/9.webp',
        title: 'Top View — Landscape and Site Organization',
        description: 'Top View — Landscape and Site Organization',
        type: 'exterior',
        section: 'Landscape and Site Planning',
      },
      {
        src: '/project3/optimized/Project1432.webp',
        title: 'Overall Architectural Massing and Site Context',
        description: 'Overall Architectural Massing and Site Context',
        type: 'render',
        section: 'Concept Development',
      },
      {
        src: '/project3/optimized/Project143.webp',
        title: 'Conceptual Massing and Courtyard Development',
        description: 'Conceptual Massing and Courtyard Development',
        type: 'render',
        section: 'Concept Development',
      },
    ],
    nextProject: {
      slug: 'commercial-building-facade',
      num: '04',
      title: 'Facade Design for a Commercial Building',
      category: 'Freelance — Facade Design',
      coverImage: '/project4/finaly1.jpg',
    },
  },
  {
    slug: 'commercial-building-facade',
    num: '04',
    title: 'Facade Design for a Commercial Building',
    category: 'Freelance — Facade Design',
    location: 'Commercial Facade',
    year: 'Freelance',
    shortDescription:
      'A contemporary facade design for a commercial building developed through a composition of projecting volumes, warm brick finishes, framed glass openings, and carefully integrated lighting. The design creates a strong street presence while maintaining visual transparency, balanced proportions, and a welcoming relationship between the building and its surroundings.',
    coverImage: '/project4/finaly1.jpg',
    images: [
      {
        src: '/project4/finaly1.jpg',
        title: 'Main Facade — Front Elevation View',
        description: 'Main Facade — Front Elevation View',
        type: 'facade',
      },
      {
        src: '/project4/finaly2.jpg',
        title: 'Side Perspective — Building and Urban Context',
        description: 'Side Perspective — Building and Urban Context',
        type: 'facade',
      },
      {
        src: '/project4/finaly4.jpg',
        title: 'Angular Perspective — Volumes and Facade Details',
        description: 'Angular Perspective — Volumes and Facade Details',
        type: 'facade',
      },
    ],
    nextProject: {
      slug: 'apartment-building-facade',
      num: '05',
      title: 'Design and Implementation of a Residential Building Façade in Al-Zahera, Damascus',
      category: 'Façade Design & Implementation',
      coverImage: '/project5/1.jpg',
    },
  },
  {
    slug: 'apartment-building-facade',
    num: '05',
    title: 'Design and Implementation of a Residential Building Façade in Al-Zahera, Damascus',
    category: 'Façade Design & Implementation',
    location: 'Al-Zahera, Damascus',
    year: 'Design & Implementation',
    shortDescription:
      'A residential building façade design and implementation project located in Al-Zahera, Damascus. The project combines a contemporary architectural composition with practical, buildable details. The scope included developing the visual identity of the façade, selecting materials and colors, and following the transformation of the design into reality throughout the construction stages.',
    coverImage: '/project5/1.jpg',
    images: [
      {
        src: '/project5/1.jpg',
        title: 'Final Front Façade Visualization',
        description:
          'Final front façade visualization showing the proposed architectural composition, balcony arrangement, materials, and color palette.',
        type: 'facade',
      },
      {
        src: '/project5/2.jpg',
        title: 'Front Façade During Construction',
        description:
          'Front view of the building during construction, showing the implementation of the architectural elements and selected materials.',
        type: 'facade',
      },
      {
        src: '/project5/3.jpg',
        title: 'Final Design — Street Perspective',
        description:
          'Angled visualization of the final design, illustrating its relationship with the surrounding urban context and the integration of the architectural volumes from the street.',
        type: 'facade',
      },
      {
        src: '/project5/4.jpg',
        title: 'Façade Works — Angled Construction View',
        description:
          'Angled construction view documenting the progress of the façade works and their correspondence with the proposed architectural design.',
        type: 'facade',
      },
    ],
    nextProject: {
      slug: 'living-salon-decor',
      num: '06',
      title: 'Living Room Interior Design',
      category: 'Freelance — Interior Design',
      coverImage: '/project6/IMG_3918.JPEG',
    },
  },
  {
    slug: 'living-salon-decor',
    num: '06',
    title: 'Living Room Interior Design',
    category: 'Freelance — Interior Design',
    location: 'Interior Design',
    year: 'Freelance',
    shortDescription:
      'A contemporary living room interior designed to balance elegance, comfort, and visual warmth. The space combines natural wood panels, a statement marble wall, refined furniture, metallic accents, and sculptural lighting. The furniture arrangement creates a comfortable and welcoming social area while maintaining clear circulation and a cohesive visual identity.',
    coverImage: '/project6/IMG_3918.JPEG',
    images: [
      {
        src: '/project6/IMG_3918.JPEG',
        title: 'Main View — Contemporary Living Room Interior',
        description: 'Main View — Contemporary Living Room Interior',
        type: 'interior',
      },
      {
        src: '/project6/0211.jpg',
        title: 'Furniture, Materials, and Decorative Details',
        description: 'Furniture, Materials, and Decorative Details',
        type: 'interior',
      },
      {
        src: '/project6/21.jpg',
        title: 'Top View — Furniture Layout and Spatial Organization',
        description: 'Top View — Furniture Layout and Spatial Organization',
        type: 'interior',
      },
    ],
    nextProject: {
      slug: 'nursery-room-decor',
      num: '07',
      title: 'Nursery Interior Design',
      category: 'Freelance — Interior Design',
      coverImage: '/project7/1-3.RGB_color.jpg',
    },
  },
  {
    slug: 'nursery-room-decor',
    num: '07',
    title: 'Nursery Interior Design',
    category: 'Freelance — Interior Design',
    location: 'Nursery Interior',
    year: 'Freelance',
    shortDescription:
      'A warm and playful nursery interior designed with soft forms, custom furniture, integrated lighting, and child-friendly activity areas. The design creates a safe, comfortable, and engaging environment that encourages play, creativity, and interaction.',
    coverImage: '/project7/1-3.RGB_color.jpg',
    images: [
      {
        src: '/project7/1-1.RGB_color.jpg',
        title: 'Play and Seating Area — Wide Interior View',
        description: 'Play and Seating Area — Wide Interior View',
        type: 'interior',
      },
      {
        src: '/project7/1-2.RGB_color.jpg',
        title: 'Custom Furniture and Entertainment Area',
        description: 'Custom Furniture and Entertainment Area',
        type: 'interior',
      },
      {
        src: '/project7/1-3.RGB_color.jpg',
        title: 'Main View — Nursery Interior Design',
        description: 'Main View — Nursery Interior Design',
        type: 'interior',
      },
      {
        src: '/project7/1-4.jpg',
        title: 'Reading Corner and Child-Friendly Seating',
        description: 'Reading Corner and Child-Friendly Seating',
        type: 'interior',
      },
      {
        src: '/project7/1-5.jpg',
        title: 'Built-in Storage and Play Area Details',
        description: 'Built-in Storage and Play Area Details',
        type: 'interior',
      },
    ],
    nextProject: null,
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
