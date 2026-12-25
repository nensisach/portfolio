/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONTENT FILE
 * ============================================================================
 * All personal information, projects, publications, experience, skills,
 * certifications, and awards live here.
 *
 * HOW TO UPDATE YOUR PORTFOLIO (NO LAYOUT CHANGES NEEDED):
 * 1. Personal Details & Social Links: Edit `PROFILE` below.
 * 2. Portrait Photo: Place your headshot in `/public/images/portrait.jpg`
 *    and set `portraitUrl: './images/portrait.jpg'`. Leave empty ('') to show
 *    the architectural monogram plate.
 * 3. About Photograph: Place a photo in `/public/images/about.jpg` and set
 *    `aboutPhotoUrl: './images/about.jpg'`.
 * 4. Resume PDF: Currently linked to your uploaded CV at
 *    `./assets/aistudio/CV_NEW_manan_0270e9df.pdf`. To update it later, place
 *    the new PDF in `/public/assets/` and update `resumeUrl`.
 * 5. Projects, Publications, Experience, Achievements: Add, edit, or reorder
 *    items in their respective arrays below.
 * ============================================================================
 */

export type ProjectPlateType =
  | 'convective'
  | 'boiler-twin'
  | 'metro-twin'
  | 'uhi'
  | 'carbon'
  | 'water-quality'
  | 'traffic-yolo'
  | 'rusle-basin';

export interface SocialLink {
  label: string;
  href: string;
  placeholder?: boolean;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  specialization: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlights: string[];
}

export interface SkillDomain {
  id: string;
  title: string;
  summary: string;
  tools: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

export interface ProjectAllocation {
  label: string;
  percent: number;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category:
    | 'Digital Twins & Risk'
    | 'Geospatial & Climate'
    | 'Water & Environment'
    | 'Transportation';
  period: string;
  featured?: boolean;
  plateType: ProjectPlateType;
  imageUrl?: string;
  imageFit?: 'cover' | 'contain';
  overview: string;
  objectives: string[];
  methodology: string[];
  tools: string[];
  contributions: string[];
  outcomes: string[];
  metrics?: ProjectMetric[];
  allocations?: ProjectAllocation[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  role: string;
  type: string;
  duration: string;
  location?: string;
  link?: string;
  linkLabel?: string;
  responsibilities: string[];
  focusAreas: string[];
}

export interface PublicationItem {
  id: string;
  kind: 'Journal Publication' | 'Conference Paper';
  year: string;
  title: string;
  venue: string;
  location?: string;
  status?: string;
  doiUrl?: string;
}

export interface CertificationGroup {
  id: string;
  issuer: string;
  validity?: string;
  items: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  event: string;
  location: string;
  date: string;
  selectivity?: string;
}

export interface ResponsibilityItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface AwardItem {
  id: string;
  title: string;
  context: string;
  year: string;
}

export const PROFILE = {
  fullName: 'Manan Patel',
  monogram: 'MP',
  designation: 'Graduate Engineer Trainee',
  subDesignation: 'PSP Projects Limited · BTech Civil Engineering, Nirma University',
  heroHeadline: 'Engineering Ideas. Building Possibilities.',
  heroIntro:
    'Dedicated to engineering excellence, sustainable infrastructure, and analytical solutions that bridge site execution, structural integrity, and climate-resilient design.',
  location: 'Mumbai Metropolitan Region, India',
  email: 'mananrp07@gmail.com',
  resumeUrl: './assets/aistudio/CV_NEW_manan_0270e9df.pdf',
  resumeFileName: 'Manan_Patel_Civil_Engineer_CV.pdf',
  /** Uploaded headshot portrait (replace here anytime with a new file path) */
  portraitUrl: './assets/aistudio/manan_98e9fa66.jpeg',
  /** Replace with './images/about.jpg' once you add an editorial photo inside /public/images/ */
  aboutPhotoUrl: '',
  aboutParagraphs: [
    'I am a Civil Engineer (BTech, Nirma University, 2022-2026, Final CGPA 8.78/10) currently working as a Graduate Engineer Trainee at PSP Projects Limited on site execution at Mahim Renewals Buildings under the ANDPL Dharavi Redevelopment Project in Mumbai.',
    'My work spans conventional civil engineering and site execution-shoring piles, formwork, scaffolding, concreting, document control, reinforcement detailing, and soil stabilization-alongside computational methods including digital twins, remote sensing, and predictive risk modeling.',
    'Alongside engineering practice and research, I host global changemakers through The Herbivory Project and actively engage in policy, sustainability, and leadership forums.'
  ],
  philosophy: [
    {
      index: '01',
      title: 'Ground-Truth Engineering Rigor',
      text: 'Checking reinforcement bar diameters on site, verifying Bills of Materials, and testing soil behavior form the foundation of dependable infrastructure.'
    },
    {
      index: '02',
      title: 'Analytical & Digital Integration',
      text: 'Applying structural simulation (ETABS, Abaqus), geospatial analysis (GEE, ArcGIS), and probabilistic modeling turns complex field data into clearer decisions.'
    },
    {
      index: '03',
      title: 'Sustainable & Resilient Systems',
      text: 'Grounded in LEED v5, SITES, ESG Essentials, and recycled-material geobag research to support low-impact, long-horizon civil works.'
    }
  ],
  careerObjective:
    'Seeking opportunities with engineering consultancies, infrastructure and construction firms, and research institutions where structural competence, sustainability standards, and data-informed problem solving deliver lasting impact.',
  linkedinUrl: 'https://www.linkedin.com/in/pmanan11/',
  linkedinLabel: 'linkedin.com/in/pmanan11',
  orcidUrl: 'https://orcid.org/0009-0004-4712-3531',
  orcidLabel: '0009-0004-4712-3531',
  youtubeUrl: 'https://www.youtube.com/@theherbivoryproject',
  youtubeLabel: '@theherbivoryproject',
  socialLinks: [
    { label: 'Email', href: 'mailto:mananrp07@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pmanan11/' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0004-4712-3531' },
    { label: 'YouTube', href: 'https://www.youtube.com/@theherbivoryproject' }
  ] as SocialLink[]
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '8.78 / 10',
    label: 'BTech CGPA',
    detail: 'Nirma University, Final CGPA'
  },
  {
    value: '08',
    label: 'Engineering Projects',
    detail: 'Digital twins, climate, flood & vision'
  },
  {
    value: '06',
    label: 'Papers & Conferences',
    detail: '3 journal manuscripts · 3 conferences'
  },
  {
    value: '07',
    label: 'Roles & Internships',
    detail: 'GET · The Herbivory Project · 5 internships'
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'nirma',
    institution: 'Nirma University',
    degree: 'Bachelor of Technology (BTech)',
    specialization: 'Civil Engineering',
    period: '2022-2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.78 / 10',
    highlights: [
      'Final Cumulative Grade Point Average (CGPA) for BTech in Civil Engineering.',
      'Student Placement Coordinator, Department of Civil Engineering (2025-2026).',
      'Student Coordinator, UG Research Cell - Department of Civil Engineering (2024-2026).'
    ]
  },
  {
    id: 'essar-xii',
    institution: 'Essar International School',
    degree: 'Higher Secondary Certificate (Class XII)',
    specialization: 'Senior Secondary Education',
    period: '2008-2022',
    scoreLabel: 'Grade',
    scoreValue: '83.8 %',
    highlights: [
      'Completed schooling at Essar International School (2008-2022).',
      'Represented school at CBSE Cluster Nationals in Athletics (U-14 & U-17, 2017 & 2019).'
    ]
  },
  {
    id: 'essar-x',
    institution: 'Essar International School',
    degree: 'Secondary School Certificate (Class X)',
    specialization: 'Secondary Education',
    period: '2008-2022',
    scoreLabel: 'Grade',
    scoreValue: '94.4 %',
    highlights: [
      'SGFI Nationals participant in Football (U-14 category, Govt. of India, 2018).',
      "National Cadet Corps (NCC) 'A' Certificate holder; 10-day camp at Jeetnagar, India."
    ]
  }
];

/**
 * CONFIRMED SOFTWARE & TOOLS FROM CV
 * Listed verbatim as confirmed in Manan Patel's CV.
 */
export const CONFIRMED_SOFTWARE: string[] = [
  'E-TABS',
  'STAAD Pro',
  'Revit',
  'ArcGIS',
  'Geo5',
  'MS Office',
  'Origin Lab',
  'Abaqus',
  'YOLOv8'
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'structural',
    title: 'Structural Engineering & Detailing',
    summary:
      'Structural response modeling under wind and seismic loads, beam/column/shear-wall reinforcement checks, hook angle modifications (135° and 90°), BOM verification, and structural drawing review.',
    tools: ['E-TABS', 'STAAD Pro', 'Revit', 'Abaqus']
  },
  {
    id: 'geotechnical',
    title: 'Geotechnical & Material Research',
    summary:
      'Geotechnical analysis, soil shear parameter enhancement using natural geotextiles, soft expansive clay stabilization with calcium carbide residue, and recycled r-PET geobags for river embankments.',
    tools: ['Geo5', 'Origin Lab', 'Spunbond Lab Workflow']
  },
  {
    id: 'geospatial',
    title: 'Geospatial, Climate & Environmental Modeling',
    summary:
      'Spatiotemporal Urban Heat Island (UHI) and UTCI analysis, carbon storage and habitat quality projection, RUSLE flood and erosion modeling, and groundwater potential zone delineation.',
    tools: ['ArcGIS', 'Google Earth Engine', 'QGIS-MOLUSCE', 'InVEST']
  },
  {
    id: 'digital-twins',
    title: 'Computational Risk & Digital Twins',
    summary:
      'Schedule-cost risk simulation using correlated CIR delays and Nash bargaining, physics-informed neural networks (PINNs), temporal forecasting, and nonlinear climate trigger modeling.',
    tools: ['XGBoost', 'PINN / LSTM', 'ERA5-Land Reanalysis']
  },
  {
    id: 'epc',
    title: 'Construction Management & EPC Workflows',
    summary:
      'Foundation PCC point marking, multi-basement site verification, water seepage remediation coordination, tender preparation, bid submissions, and GeM portal operations.',
    tools: ['MS Office', 'GeM Portal', 'Trello']
  },
  {
    id: 'transportation',
    title: 'Transportation & Computer Vision',
    summary:
      'Multi-class highway vehicle dataset labeling and object detection modeling for traffic violation monitoring across motorcycles, cars, buses, trucks, tractors, trailers, and auto-rickshaws.',
    tools: ['YOLOv8']
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'metro-digital-twin',
    code: 'PRJ - 01',
    title:
      'A Multi-Milestone Schedule-Cost Digital Twin for Infrastructure Projects Featuring Correlated CIR Delay Simulation and CRRA-Based Nash Bargaining for Dispute Resolution',
    shortTitle: 'Schedule-Cost Digital Twin & Dispute Resolution',
    category: 'Digital Twins & Risk',
    period: 'Metro Project Case Study',
    featured: true,
    plateType: 'metro-twin',
    overview:
      'A negotiation-aware construction risk engine that combines correlated Cox-Ingersoll-Ross (CIR) delay simulation, collective actuarial risk (Poisson-Lognormal), and game-theoretic settlement (CRRA-Nash bargaining) across project milestones.',
    objectives: [
      'Quantify joint schedule and cost exposure across interdependent infrastructure milestones.',
      'Provide a structured, game-theoretic basis for equitable contractor-client dispute resolution.'
    ],
    methodology: [
      'Modeled correlated milestone delays using Cox-Ingersoll-Ross (CIR) stochastic processes.',
      'Aggregated collective actuarial loss exposure via a Poisson-Lognormal framework.',
      'Computed recommended bilateral settlements using CRRA-based Nash bargaining.'
    ],
    tools: ['CIR Delay Simulation', 'Poisson-Lognormal Model', 'CRRA-Nash Bargaining', 'Monte Carlo Analysis'],
    contributions: [
      'Built the integrated negotiation-aware construction risk engine evaluated on a metro project case.',
      'Decomposed total financial exposure by individual milestone to locate primary risk drivers.'
    ],
    outcomes: [
      'Executed 3,000 simulation paths in 0.36 seconds on the metro project case.',
      'Estimated Total Exposure at Rs. 36.19M ± ₹39.35M with a recommended Nash settlement near Rs. 2.05M.',
      'Identified milestone risk concentration in Tunnel-West (46.2%), Viaduct-South (22.1%), and Station-Core (18.9%).'
    ],
    metrics: [
      { label: 'Simulation Speed', value: '0.36 s', context: '3,000 stochastic paths' },
      { label: 'Total Exposure', value: 'Rs. 36.19M', context: '± ₹39.35M dispersion' },
      { label: 'Nash Settlement', value: '~Rs. 2.05M', context: 'Recommended resolution' }
    ],
    allocations: [
      { label: 'Tunnel-West', percent: 46.2 },
      { label: 'Viaduct-South', percent: 22.1 },
      { label: 'Station-Core', percent: 18.9 },
      { label: 'Remaining Milestones', percent: 12.8 }
    ]
  },
  {
    id: 'convective-trigger',
    code: 'PRJ - 02',
    title:
      'Nonlinear Convective Trigger Prediction from Wind-Pressure Dynamics (Ahmedabad & Gandhinagar, 2000-2024)',
    shortTitle: 'Convective Trigger Prediction (2000-2024)',
    category: 'Geospatial & Climate',
    period: '2000-2024 Dataset',
    plateType: 'convective',
    imageUrl: './assets/aistudio/his_personal_project-21kb_d54fe4c0.jpg',
    imageFit: 'contain',
    overview:
      'A 24-year climate risk modeling pipeline built using ERA5-Land reanalysis variables (temperature, humidity, wind, pressure, and rainfall) to detect compound heat-drought stress and nonlinear rainfall onset triggers.',
    objectives: [
      'Construct a long-term compound heat-drought risk index for the Ahmedabad-Gandhinagar region.',
      'Identify atmospheric pressure and wind thresholds that precede convective rainfall onset.'
    ],
    methodology: [
      'Processed 2000-2024 ERA5-Land reanalysis records across five key atmospheric variables.',
      'Trained a nonlinear XGBoost classifier to estimate convective trigger probabilities.',
      'Applied permutation importance and partial-dependence maps to interpret nonlinear threshold behavior.'
    ],
    tools: ['ERA5-Land', 'XGBoost', 'Partial-Dependence Analysis', 'Interactive 3D Dashboards'],
    contributions: [
      'Formulated the compound heat-drought risk index and high-risk month classification.',
      'Delivered interactive dashboards featuring 3D atmospheric phase plots, seasonal radar charts, and time-series risk visualizations.'
    ],
    outcomes: [
      'Observed an average compound heat-drought risk index of 0.56, with 25% of months classified as high-risk.',
      'Identified trigger conditions where pressure drops of −3 hPa/month and wind anomalies of +0.3σ precede rainfall onset.'
    ],
    metrics: [
      { label: 'Mean Risk Index', value: '0.56', context: 'Compound heat-drought' },
      { label: 'High-Risk Months', value: '25%', context: 'Across 2000-2024' },
      { label: 'Pressure Drop', value: '−3 hPa/mo', context: 'With +0.3σ wind anomaly' }
    ]
  },
  {
    id: 'boiler-digital-twin',
    code: 'PRJ - 03',
    title:
      'Auto-Correcting Digital Twin: Integrating PINNs, LSTM, and Bayesian-XGBoost for Real-Time Boiler Risk Assessment',
    shortTitle: 'Auto-Correcting Boiler Digital Twin',
    category: 'Digital Twins & Risk',
    period: 'Demonstration Framework',
    plateType: 'boiler-twin',
    overview:
      'A demonstration framework for auto-correcting digital twins that integrates Physics-Informed Neural Networks (PINNs) with temporal forecasting (LSTM) and probabilistic classification (Bayesian-XGBoost).',
    objectives: [
      'Embed ASME mechanical constraints directly inside a data-driven real-time risk assessment architecture.',
      'Enable continuous performance tracking across accuracy trends, confidence thresholds, and feature drift.'
    ],
    methodology: [
      'Processed 18+ synthetic operational parameters while enforcing ASME mechanical constraints.',
      'Combined PINN physics consistency with LSTM temporal forecasting and Bayesian-XGBoost scenario classification.',
      'Implemented monitoring logic covering data quality, feature drift, and model performance decomposition.'
    ],
    tools: ['PINN', 'LSTM', 'Bayesian-XGBoost', 'ASME Constraints'],
    contributions: [
      'Architected the continuous model adaptation loop and confidence-threshold monitoring logic.',
      'Validated real-time risk assessment and scenario classification under controlled testing conditions.'
    ],
    outcomes: [
      'Achieved 94.2% accuracy in controlled testing environments.',
      'Demonstrated real-time risk assessment latency under 100 ms, establishing a foundation for production deployment.'
    ],
    metrics: [
      { label: 'Test Accuracy', value: '94.2%', context: 'Controlled testing' },
      { label: 'Inference Latency', value: '<100 ms', context: 'Real-time assessment' },
      { label: 'Input Parameters', value: '18+', context: 'ASME-constrained' }
    ]
  },
  {
    id: 'uhi-utci',
    code: 'PRJ - 04',
    title:
      'Urban Heat Island (UHI) and Urban Thermal Climate Index (UTCI) of Ahmedabad and Gandhinagar',
    shortTitle: 'UHI & UTCI Analysis - Ahmedabad & Gandhinagar',
    category: 'Geospatial & Climate',
    period: '2018-2024 Study',
    plateType: 'uhi',
    imageUrl: './assets/aistudio/study_area_gn-ahd-10kb_d5ba522c.jpg',
    imageFit: 'contain',
    overview:
      'A multi-sensor spatiotemporal analysis of urban thermal stress and atmospheric pollutants across the Ahmedabad-Gandhinagar region from 2018 to 2024 using Google Earth Engine.',
    objectives: [
      'Quantify persistent Urban Heat Island intensity and human thermal comfort shifts (UTCI).',
      'Correlate land surface temperature (LST) trends with atmospheric NO₂ and HCHO levels to evaluate policy impacts.'
    ],
    methodology: [
      'Integrated MODIS, Sentinel-5P, and ERA5 datasets inside Google Earth Engine.',
      'Assessed spatiotemporal LST anomalies, UTCI stress changes, and trace pollutant correlations.'
    ],
    tools: ['Google Earth Engine', 'MODIS', 'Sentinel-5P', 'ERA5'],
    contributions: [
      'Built the multi-sensor remote sensing workflow and spatial correlation analysis.',
      'Synthesized data-driven insights highlighting priority urban heat stress risks for mitigation planning.'
    ],
    outcomes: [
      'Quantified a persistent 2.5°C Urban Heat Island intensity with urban core LSTs reaching 45°C.',
      'Measured a 0.4°C rise in heat stress (UTCI) alongside declining NO₂ and rising HCHO trends.'
    ],
    metrics: [
      { label: 'UHI Intensity', value: '2.5 °C', context: 'Persistent 2018-2024' },
      { label: 'Peak Core LST', value: '45 °C', context: 'Urban core surface temp.' },
      { label: 'UTCI Shift', value: '+0.4 °C', context: 'Heat stress increase' }
    ]
  },
  {
    id: 'kaziranga-carbon',
    code: 'PRJ - 05',
    title:
      'Carbon Storage, Sequestration and Habitat Quality of Kaziranga National Park for the year 2030',
    shortTitle: 'Kaziranga Carbon & Habitat Projection (2030)',
    category: 'Geospatial & Climate',
    period: '1996-2030 Projection',
    plateType: 'carbon',
    imageUrl: './assets/aistudio/knp_study_area-50kb_0a482896.jpg',
    imageFit: 'contain',
    overview:
      'Long-horizon land use change simulation (1996-2030) and ecosystem carbon storage estimation for Kaziranga National Park to assess floodplain conservation priorities.',
    objectives: [
      'Model historical and future land use land cover transitions from 1996 to 2030.',
      'Quantify projected changes in regional carbon storage and habitat quality.'
    ],
    methodology: [
      'Executed land use change modeling using QGIS-MOLUSCE.',
      'Estimated spatial carbon storage pools and sequestration trajectories using the InVEST model.'
    ],
    tools: ['QGIS-MOLUSCE', 'InVEST', 'LULC Modeling'],
    contributions: [
      'Developed the coupled land-use transition and carbon accounting workflow across the park boundary.',
      'Highlighted floodplain conservation imperatives based on spatially projected carbon losses.'
    ],
    outcomes: [
      'Identified a projected carbon loss of approximately 2.73 million metric tons by 2030.'
    ],
    metrics: [
      { label: 'Study Horizon', value: '1996-2030', context: '34-year LULC modeling' },
      { label: 'Projected Loss', value: '~2.73 Mt', context: 'Metric tons carbon by 2030' }
    ]
  },
  {
    id: 'water-quality-review',
    code: 'PRJ - 06',
    title: 'Surface and Sub-Surface Water Quality Analysis: A Review',
    shortTitle: 'Surface & Sub-Surface Water Quality Review',
    category: 'Water & Environment',
    period: 'Literature Synthesis',
    plateType: 'water-quality',
    overview:
      'A structured literature review synthesizing 15 peer-reviewed studies to diagnose primary threats to surface and sub-surface water quality and evaluate region-specific remediation frameworks.',
    objectives: [
      'Identify recurring contamination threats across agricultural runoff and urban pollution contexts.',
      'Evaluate innovations that address water quality monitoring data gaps.'
    ],
    methodology: [
      'Systematically reviewed and synthesized findings from 15 peer-reviewed publications.',
      'Compared monitoring standards and interdisciplinary policy approaches across study regions.'
    ],
    tools: ['Peer-Reviewed Synthesis', 'Policy Analysis', 'Water Quality Evaluation'],
    contributions: [
      'Cataloged key contaminant drivers and region-specific mitigation strategies.',
      'Outlined recommendations for long-term monitoring, harmonized standards, and interdisciplinary policy integration.'
    ],
    outcomes: [
      'Synthesized 15 peer-reviewed studies into actionable priorities addressing monitoring gaps and standards.'
    ],
    metrics: [
      { label: 'Studies Synthesized', value: '15', context: 'Peer-reviewed literature' }
    ]
  },
  {
    id: 'yolov8-traffic',
    code: 'PRJ - 07',
    title: 'Using YOLOv8 to detect traffic Violation',
    shortTitle: 'Using YOLOv8 to detect traffic Violation',
    category: 'Transportation',
    period: 'S.G. Highway Dataset',
    plateType: 'traffic-yolo',
    overview:
      'A computer vision transportation study applying YOLOv8 object detection to identify mixed-traffic vehicle classes and detect traffic violations along S.G. Highway.',
    objectives: [
      'Create a custom labeled dataset representative of heterogeneous Indian highway traffic.',
      'Train an object detection model to distinguish seven distinct vehicle categories.'
    ],
    methodology: [
      'Collected and manually labeled vehicle imagery captured at multiple times along S.G. Highway.',
      'Trained the YOLOv8 detection architecture on motorcycles, cars, buses, trucks, tractors, trailers, and auto-rickshaws.'
    ],
    tools: ['YOLOv8', 'Custom Dataset Labeling', 'Computer Vision'],
    contributions: [
      'Participated in multi-timepoint image collection, class annotation, and model training for violation detection.'
    ],
    outcomes: [
      'Achieved 54% detection accuracy across seven heterogeneous vehicle classes on S.G. Highway.'
    ],
    metrics: [
      { label: 'Model Accuracy', value: '54%', context: 'S.G. Highway dataset' },
      { label: 'Vehicle Classes', value: '07', context: 'Mixed Indian traffic' }
    ]
  },
  {
    id: 'sabarmati-flood-erosion',
    code: 'PRJ - 08',
    title:
      'Flood and erosion assessment of the Sabarmati River basin: Integrating big data in RUSLE and Google Earth Engine',
    shortTitle: 'Sabarmati Basin Flood & Erosion Assessment',
    category: 'Water & Environment',
    period: 'Published 2025 · Environmental Earth Sciences',
    plateType: 'rusle-basin',
    imageUrl: './assets/aistudio/rusle_study_area-10kb_150fa020.jpg',
    imageFit: 'contain',
    overview:
      'To leverage remote sensing and geospatial technologies for analyzing flood-prone areas and soil erosion in the Sabarmati River basin using Google Earth Engine (GEE) and the RUSLE model, aiming to provide actionable insights for sustainable land management, flood control, and soil conservation strategies.',
    objectives: [
      'Analyze flood-prone areas across the Sabarmati River basin using remote sensing and geospatial technologies.',
      'Assess soil erosion using Google Earth Engine (GEE) and the Revised Universal Soil Loss Equation (RUSLE) model to support sustainable land management, flood control, and soil conservation strategies.'
    ],
    methodology: [
      'Integrated big-data geospatial workflows in Google Earth Engine (GEE) across the Sabarmati River watershed.',
      'Applied the Revised Universal Soil Loss Equation (RUSLE) model alongside flood-prone area analysis to evaluate erosion and flood vulnerability.'
    ],
    tools: ['Google Earth Engine (GEE)', 'RUSLE', 'Remote Sensing', 'Geospatial Analysis'],
    contributions: [
      'Developed the GEE and RUSLE-based flood and soil erosion assessment for the Sabarmati River basin.',
      'Published in Environmental Earth Sciences (2025) and presented on dynamic flood and erosion modeling at the European Geosciences Union (EGU), Vienna.'
    ],
    outcomes: [
      'Delivered actionable insights for sustainable land management, flood control, and soil conservation across the Sabarmati River basin.'
    ],
    metrics: [
      { label: 'Journal', value: '2025', context: 'Environmental Earth Sciences' },
      { label: 'Model', value: 'RUSLE', context: 'With Google Earth Engine' },
      { label: 'Conference', value: 'EGU', context: 'Vienna, Austria (Apr-May 2025)' }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'psp-projects',
    index: '01',
    organization: 'PSP Projects Limited',
    role: 'Graduate Engineer Trainee',
    type: 'Full-Time · Site Execution',
    duration: 'Jul 2026 - Present',
    location: 'Mumbai Metropolitan Region',
    responsibilities: [
      'Site Execution at Mahim Renewals Buildings, under the ANDPL Dharavi Redevelopment Project.',
      'Execution of 20 Shoring Piles, Formwork, and Scaffolding Erection for Tower 4.',
      'Document Control, raising, organizing, and updating checklists and Work Inspection Requests.',
      'Concreting nearly 1,000 cum of concrete across different grades.'
    ],
    focusAreas: ['Shoring Piles', 'Formwork & Scaffolding', 'Document Control', 'Concreting']
  },
  {
    id: 'herbivory-project',
    index: '02',
    organization: 'The Herbivory Project',
    role: 'Self Employed',
    type: 'Independent Initiative',
    duration: 'Feb 2026 - Present',
    link: 'https://www.youtube.com/@theherbivoryproject',
    linkLabel: 'Watch on YouTube',
    responsibilities: [
      'Hosting changemakers from across the globe.'
    ],
    focusAreas: ['Conversations', 'YouTube', 'Global Changemakers']
  },
  {
    id: 'meinhardt',
    index: '03',
    organization: 'Meinhardt EPCM India Pvt. Ltd.',
    role: 'Summer Intern',
    type: 'EPCM Consultancy',
    duration: 'Jun-Jul, 2025',
    responsibilities: [
      'Cross-checked Bill of Materials (BOM) for a Metallurgical Complex in the Karauzyak Region.',
      'Gained key insights into the structural drawings of the Uzbekistan Junction House.'
    ],
    focusAreas: ['BOM Verification', 'Structural Drawings', 'International EPCM']
  },
  {
    id: 'trogon',
    index: '04',
    organization: 'Trogon Twin Towers',
    role: 'Summer Intern',
    type: 'High-Rise Site & Structural',
    duration: 'May-Jun, 2025',
    responsibilities: [
      'Verified rendering work across all four basement levels and ensured reinforcement bar diameters matched structural drawings during site inspections.',
      'Conducted point marking at PCC level for foundation layout and reviewed reinforcement detailing for beams, columns, and shear walls, including hook angle modifications (135° and 90°).',
      'Developed an ETABS model to analyze the structural response of the compound wall under wind and seismic loads.'
    ],
    focusAreas: ['ETABS', 'Reinforcement Detailing', 'PCC Layout Marking']
  },
  {
    id: 'essar',
    index: '05',
    organization: 'Essar Constructions India Limited',
    role: 'Winter Intern',
    type: 'EPC Operations',
    duration: 'Dec, 2024',
    responsibilities: [
      'Worked on core EPC (Engineering, Procurement, and Construction) business processes, including tender preparation, bid submissions, and navigating the GeM portal.'
    ],
    focusAreas: ['Tender Preparation', 'Bid Submissions', 'GeM Portal']
  },
  {
    id: 'mantra',
    index: '06',
    organization: 'Man-Made Textile Research Association (MANTRA)',
    role: 'Research Intern',
    type: 'Geosynthetics Research',
    duration: 'Jun-Jul, 2024',
    responsibilities: [
      'Worked on manufacturing geobags using recycled PET (r-PET) for river embankments, working with Spunbond machinery and recycled materials.'
    ],
    focusAreas: ['r-PET Geobags', 'River Embankments', 'Spunbond Machinery']
  },
  {
    id: 'akshaya-patra',
    index: '07',
    organization: 'The Akshaya Patra Foundation',
    role: 'Summer Intern',
    type: 'Facility Inspection & Repair',
    duration: 'Jul, 2023',
    responsibilities: [
      'Collaborated with ConRepair India Pvt. Ltd. and Dr. FIXIT to resolve water seepage issues in G-1 and G-2 floors of meal production units.',
      'Drafted a technical report on solution methodology and a non-technical report on meal production processes for children in government schools after inspecting the facility.'
    ],
    focusAreas: ['Seepage Remediation', 'Technical Reporting', 'Site Inspection']
  }
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    kind: 'Journal Publication',
    year: '2025',
    title:
      'Flood and erosion assessment of the Sabarmati River basin: Integrating big data in RUSLE and Google Earth Engine',
    venue: 'Environmental Earth Sciences',
    status: 'Published',
    doiUrl: 'https://doi.org/10.1007/s12665-025-12676-5'
  },
  {
    id: 'pub-2',
    kind: 'Journal Publication',
    year: '2025',
    title:
      'Urbanization, Ecological Impact, and Air Quality: Insights from LULC Dynamics in Gandhinagar Using Satellite Data and Geospatial Analysis',
    venue: 'International Journal of Environmental Science and Development (IJESD), 16(5)',
    status: 'Published',
    doiUrl: 'https://doi.org/10.18178/ijesd.2025.16.5.1546'
  },
  {
    id: 'pub-3',
    kind: 'Journal Publication',
    year: 'In Review',
    title:
      'Geospatial Delineation of Groundwater Potential Zones for Sustainable Management in Rel River Watershed, Gujarat',
    venue: 'Applied Geomatics',
    status: 'Under review'
  },
  {
    id: 'conf-1',
    kind: 'Conference Paper',
    year: 'Dec 2025',
    title: 'Improvement in shear parameters of soil using natural geotextile',
    venue: 'Indian Geotechnical Conference, NIT Jalandhar',
    location: 'Jalandhar, India'
  },
  {
    id: 'conf-2',
    kind: 'Conference Paper',
    year: 'Apr-May 2025',
    title: 'Dynamic Flood and Erosion Modeling for the Sabarmati River Using RUSLE and GEE',
    venue: 'Advances in Flood Risk, European Geosciences Union (EGU)',
    location: 'Vienna, Austria'
  },
  {
    id: 'conf-3',
    kind: 'Conference Paper',
    year: 'Mar 2025',
    title: 'Soft expansive clay stabilization using calcium carbide residue',
    venue: "10th Indian Young Geotechnical Engineers' Conference, IIT-Indore",
    location: 'Indore, India',
    doiUrl: 'https://doi.org/10.1007/978-981-95-7944-0_39'
  }
];

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    id: 'usgbc',
    issuer: 'U.S. Green Building Council (USGBC)',
    items: [
      'LEED v5 for D&C',
      'Building Commissioning in LEED',
      'SITES & LEED BD+C Synergies',
      'SITES Water Rating',
      'LEED-SITES Integration',
      'LEED Overview (v5)'
    ]
  },
  {
    id: 'epa-dot',
    issuer: 'U.S. EPA / USDOT / AASHTO',
    validity: 'CGP Site Inspector valid till May 2027',
    items: ['CGP Site Inspector', 'Clean Air Act Overview', 'Warm Mix Asphalt']
  },
  {
    id: 'bloomberg-unu',
    issuer: 'Bloomberg / UNU',
    items: ['ESG Essentials', 'Net Zero 101']
  }
];

export const LEADERSHIP_POLICY: LeadershipItem[] = [
  {
    id: 'viksit-bharat',
    role: 'Gujarat Delegate to the Honorable Prime Minister of India',
    event: "Viksit Bharat Young Leaders' Dialogue, National Youth Festival 2025",
    location: 'New Delhi, India',
    date: 'January 2025',
    selectivity: 'Among 3,000 selected out of 30,00,000 participants across India'
  },
  {
    id: 'slc',
    role: 'Invitee',
    event: 'SOUL Leadership Conclave (SLC), School of Ultimate Leadership - Bharat Mandapam',
    location: 'New Delhi, India',
    date: 'February 2025',
    selectivity: 'Among 200 selected invitees across India'
  },
  {
    id: 'hpair',
    role: 'Indian Delegate',
    event: 'Harvard College Project for Asian and International Relations (HPAIR)',
    location: 'Massachusetts, USA',
    date: 'February 2025'
  },
  {
    id: 'ggs',
    role: 'Indian Ambassador',
    event: 'Global Goals Summit',
    location: 'Kuala Lumpur, Malaysia',
    date: 'January 2025'
  }
];

export const RESPONSIBILITIES: ResponsibilityItem[] = [
  {
    id: 'placement',
    role: 'Student Placement Coordinator',
    organization: 'Dept. of Civil Engineering, Nirma University',
    period: '2025-2026',
    description:
      'Handled student queries on placement processes, coordinated on-campus recruitment with companies, and conducted outreach via email, calls, and LinkedIn.'
  },
  {
    id: 'ug-research',
    role: 'Student Coordinator',
    organization: 'UG Research Cell - Dept. of Civil Engineering',
    period: '2024-2026',
    description:
      'Organized bi-monthly research events, guided students on tools and workflows, created technical presentations and posters, and managed hospitality for international visiting faculty.'
  },
  {
    id: 'tedx',
    role: 'Operations Executive',
    organization: 'TEDx Prahladnagar',
    period: '2024-Present',
    description:
      'Led team coordination and progress tracking via Trello, monitored curation team outputs, maintained financial records, and managed logistics and venue operations on event day.'
  },
  {
    id: 'mentoring',
    role: 'Member, Mentoring Cell',
    organization: 'Anti-Ragging Committee, ITNU',
    period: '2025-2026',
    description:
      'Address day-boarding and hostel students’ grievances and organize and coordinate Anti-Ragging awareness events.'
  }
];

export const AWARDS: AwardItem[] = [
  {
    id: 'sdg-speaker',
    title: '5th Best Speaker - SDGs Innovation Speak UP Competition',
    context: 'Global Goals Summit, Malaysia',
    year: '2025'
  },
  {
    id: 'sgfi',
    title: 'SGFI Nationals (Football)',
    context: 'Participated in U-14 category, Govt. of India',
    year: '2018'
  },
  {
    id: 'cbse-athletics',
    title: 'CBSE Cluster Nationals (Athletics)',
    context: 'Competed in U-14 & U-17 category, Chhattisgarh',
    year: '2017, 2019'
  },
  {
    id: 'ncc',
    title: "National Cadet Corps (NCC) 'A' Certificate Holder",
    context: 'Completed 10-day NCC camp at Jeetnagar, India',
    year: 'Certified'
  }
];
