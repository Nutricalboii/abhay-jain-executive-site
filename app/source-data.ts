export type BrandMark = { name: string; logo: string; alt: string; role: string };

export type WorkExperienceItem = {
  company: string;
  role: string;
  period: string;
  detail: string;
  bullets?: string[];
  logo?: string;
  logoLink?: string;
  alt?: string;
  brands?: BrandMark[];
  current?: boolean;
};

export const workExperience: WorkExperienceItem[] = [
  {
    company: 'Renesas Electronics',
    role: 'Senior Director, Power & Analog Business Division',
    period: 'Current',
    detail: 'Leads Renesas’ India-for-India Power & Analog business, shaping localized products, market adoption, and ecosystem partnerships. Portfolio spans power management (PMICs, DC/DC, BMS, MOSFETs, and GaN), sensing, and mixed-signal products. Earlier roles included Chief of Staff to the Chief Sales & Marketing Officer and Chief Product Officer for Power. A strategy-execution program he led reported 15–20% higher operating efficiency.',
    bullets: [
      'Leads Renesas’ India-for-India Power & Analog business across localized products, market adoption, and ecosystem partnerships.',
      'Portfolio spans PMICs, DC/DC, BMS, MOSFETs, GaN, sensing, and mixed-signal products.',
      'Earlier roles included Chief of Staff to the Chief Sales & Marketing Officer and Chief Product Officer for Power.',
      'A strategy-execution program he led reported 15–20% higher operating efficiency.',
    ],
    logo: '/renesas-link-bl.gif.png',
    logoLink: 'https://www.renesas.com/',
    current: true,
  },
  {
    company: 'McKinsey & Company',
    role: 'Engagement Manager; earlier Associate and Senior Associate',
    period: 'By 2022',
    detail: 'Advised leaders on growth, operations, and post-merger integration across technology, energy, industrial, and consumer sectors. A consumer-electronics redesign engagement delivered about 10% top-line growth and 9% cost savings. Coordinated consumer research across 40 global teams, reaching more than 1 million views.',
    bullets: [
      'Advised leaders on growth, operations, and post-merger integration across technology, energy, industrial, and consumer sectors.',
      'A consumer-electronics redesign engagement delivered about 10% top-line growth and 9% cost savings.',
      'Coordinated consumer research across 40 global teams, reaching more than 1 million views.',
    ],
    logo: '/mckinsey_logo.png',
    alt: 'McKinsey & Company',
  },
  {
    company: 'Mitsubishi Heavy Industries',
    role: 'Sales & Marketing Executive; Compressor & Steam Turbine Engineer',
    period: 'Before 2017',
    detail: 'Held engineering roles in Hiroshima and sales and marketing in Tokyo. Led a team that prototyped an emergency shut-off device later covered by two patent publications. Engineering automation saved 450 hours a year, and a training program cut on-the-job ramp-up from 12 months to 3.',
    bullets: [
      'Held engineering roles in Hiroshima and sales and marketing in Tokyo.',
      'Led a team that prototyped an emergency shut-off device later covered by two patent publications.',
      'Engineering automation saved 450 hours a year, and a training program cut on-the-job ramp-up from 12 months to 3.',
    ],
    logo: '/mitsubishi_logo.png',
    alt: 'Mitsubishi Heavy Industries',
  },
  {
    company: 'During Stanford',
    role: 'Energy, technology, and operations internships',
    period: '2017–19',
    detail: 'Four internships spanning renewable-energy strategy, data science, business development, and operations.',
    bullets: ['Four internships spanning renewable-energy strategy, data science, business development, and operations.'],
    brands: [
      { name: 'NextEra Energy', logo: '/nextera_logo.png', alt: 'NextEra Energy logo', role: 'MBA intern · Renewable-energy strategy and wind-revenue analytics' },
      { name: 'AutoGrid', logo: '/autogrid_logo.png', alt: 'AutoGrid logo', role: 'Summer associate · Grid-services strategy and storage data science' },
      { name: 'Sparkz Inc.', logo: '/sparkz_logo.png', alt: 'Sparkz logo', role: 'Business and product development · Battery commercialization' },
      { name: 'Averda', logo: '/averda_logo.png', alt: 'Averda logo', role: 'COO office · Operations and ASEAN expansion research' },
    ],
  },
];

export const education = [
  {
    school: 'Stanford University',
    degree: 'MBA · MS in Environment and Resources (E-IPER)',
    period: '2017–19',
    detail: 'President of the Stanford GSB Energy Club; led a global study trip to Georgia and Bulgaria.',
    logos: [
      { logo: '/stanford_logo.png', alt: 'Stanford Graduate School of Business logo' },
      { logo: '/stanford_earth_logo.png', alt: 'Stanford Earth logo' },
    ],
  },
  {
    school: 'IIT Kanpur',
    degree: 'B.Tech, Materials and Metallurgical Engineering',
    period: '2009–13',
    detail: '',
    logos: [{ logo: '/iit_logo.png', alt: 'Indian Institute of Technology Kanpur logo' }],
  },
];

export const affiliations = [
  { name: 'Renesas Electronics', logo: '/renesas-link-bl.gif.png', alt: 'Renesas Electronics logo' },
  { name: 'McKinsey & Company', logo: '/mckinsey_logo.png', alt: 'McKinsey & Company logo' },
  { name: 'Mitsubishi Heavy Industries', logo: '/mitsubishi_logo.png', alt: 'Mitsubishi Heavy Industries logo' },
  { name: 'Stanford University', logo: '/stanford_logo.png', alt: 'Stanford University logo' },
  { name: 'IIT Kanpur', logo: '/iit_logo.png', alt: 'IIT Kanpur logo' },
];

export const awards = [
  { title: 'K. C. Mahindra Scholarship for Graduate Studies', kind: 'Scholarship', year: '2017' },
  { title: 'J. N. Tata Scholarship for Graduate Studies', kind: 'Scholarship', year: '2017' },
  { title: 'Social Management Immersion Fellowship, Stanford', kind: 'Fellowship', year: '2018' },
  { title: 'Certificate in Public Management and Social Innovation, Stanford University', kind: 'Certificate', year: '2019' },
  { title: 'InSite Fellowship', kind: 'Fellowship', year: '2019' },
];

export const publications = [
  {
    title: 'Global surveys of consumer sentiment during the coronavirus crisis',
    source: 'McKinsey, 2020',
    href: 'https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/global-insights-on-consumer-sentiment',
    detail: 'Tracked changes in consumer expectations, income, spending, and behavior across multiple countries during the crisis.',
  },
  {
    title: 'Low Hanging Fruit: VC Investable Trends in Food Waste',
    source: 'Stanford EIPER, 2020',
    href: 'https://eiper.stanford.edu/academics-admissions/joint-and-dual-ms-degree/capstone-project/capstone-project-archives',
    detail: 'Reviewed more than 200 startups and post-2015 venture investments, classifying activity into 23 themes across food-waste sources and interventions.',
  },
  {
    title: 'Stanford experts discuss challenges and opportunities in disposing of waste',
    source: 'Stanford News, 2019',
    href: 'https://news.stanford.edu/stories/2019/04/reassessing-waste-not',
    detail: 'A Stanford discussion of waste management and opportunities to reduce waste.',
  },
  {
    title: 'Technical Challenges for Compressors and Steam Turbines for Efficient and Sustainable Operation in Mega Ethylene Plants',
    source: 'Texas A&M Asia Turbomachinery and Pump Symposium, 2016',
    href: 'https://atps.tamu.edu/wp-content/uploads/2017/05/45690_2016-Asia-ATPS-Show-Guide_Interactive_PDF_Locked.pdf',
    detail: 'Technical paper on efficient and sustainable operation of compressors and steam turbines in mega ethylene plants.',
  },
  {
    title: 'Emergency shutoff device and emergency shutoff system provided with same',
    source: 'Mitsubishi Heavy Industries · 2016',
    href: 'https://patents.google.com/patent/WO2016084140A1/en',
    detail: 'Co-inventor listed on PCT publication WO 2016/084140 A1.',
  },
  {
    title: 'Emergency shut-off device',
    source: 'Mitsubishi Heavy Industries · 2017',
    href: 'https://patents.google.com/patent/WO2017104037A1/en',
    detail: 'Co-inventor listed on PCT publication WO 2017/104037 A1.',
  },
  {
    title: 'The clock stops ticking',
    source: 'Vox Populi, IIT Kanpur, 2016',
    href: 'https://voxiitk.com/the-clock-stops-ticking/',
    detail: 'Writing published by IIT Kanpur’s student publication.',
  },
];

export const focusAreas = [
  {
    title: 'Power & Analog in India',
    summary: 'Power management, sensing, and mixed-signal products for Indian applications.',
    detail: 'Leading an India-for-India portfolio across power management (PMICs, DC/DC, BMS, MOSFETs, and GaN), analog sensing, and mixed-signal products.',
  },
  {
    title: 'Product strategy and localization',
    summary: 'Product definition around Indian applications, operating conditions, and cost.',
    detail: 'Defining products around Indian applications, operating conditions, and cost structures with customers, engineering, sales, and product teams.',
  },
  {
    title: 'Market development and partnerships',
    summary: 'Adoption and ecosystem partnerships across automotive, industrial, energy, consumer, and emerging technology.',
    detail: 'Building adoption and ecosystem partnerships across automotive, industrial, energy, consumer, and emerging-technology markets.',
  },
];

export const focusProducts = ['PMICs', 'DC/DC', 'BMS', 'MOSFETs', 'GaN', 'Analog sensing', 'Mixed-signal products'];
export const focusMarkets = ['Automotive', 'Industrial', 'Energy', 'Consumer', 'Emerging technology'];

export const sourceCopy = {
  homeLead: 'I lead Renesas’ India-for-India Power & Analog business, with prior work in consulting, energy, and industrial engineering.',
  aboutLead: 'My experience spans management consulting, energy and sustainability, technology, and industrial manufacturing. I have worked across operations and the full product lifecycle, from engineering to marketing, sales, and inorganic growth.',
  aboutBackground: 'I grew up in the Himalayan foothills in India, lived in Japan for four years, and moved to the United States for graduate study at Stanford.',
  aboutInterests: 'Outside work, I enjoy table tennis, pool, golf, road trips, and dancing. I have also performed at multiple events.',
  contactLead: 'For leadership, advisory, or business conversations in semiconductors, technology, energy, and industrial markets, connect with me on LinkedIn.',
};
