import type { ComponentType } from 'react';
import {
  Pickaxe,
  Wrench,
  Building2,
  Construction as ConstructionIcon,
  Wheat,
  ShoppingCart,
  Gem,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';

type IconComponent = ComponentType<LucideProps>;

export type ProjectDetail = {
  id: string;
  title: string;
  heroSubtitle: string;
  industry: string;
  icon: IconComponent;
  heroImage: string;
  cardImage: string;
  location: string;
  timeline: string;
  status: 'Completed' | 'Ongoing';
  summary: string;
  overview: string;
  background: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  impact: string[];
  highlights: { label: string; value: string; description: string }[];
  achievements: string[];
  gallery: { src: string; alt: string }[];
  relatedIds: string[];
  featured?: boolean;
};

export const projectDetails: ProjectDetail[] = [
  {
    id: 'south-sudan',
    title: 'Sustainable Mining in South Sudan',
    heroSubtitle: 'Responsible resource extraction with lasting community benefits.',
    industry: 'Mining',
    icon: Pickaxe,
    heroImage: '/images/mining/m3.webp',
    cardImage: '/images/mining/m3.webp',
    location: 'Gudelle Block 7, Juba, South Sudan',
    timeline: '2020-2024',
    status: 'Completed',
    summary:
      'Responsible resource extraction that balances environmental care, community programs, and economic growth.',
    overview:
      'This flagship project demonstrates Kepet’s ability to deliver high-value mining operations while safeguarding natural resources and empowering local communities.',
    background: [
      'South Sudan’s mineral-rich deposits presented an opportunity for responsible extraction that could uplift regional economies.',
      'The project demanded careful coordination between government stakeholders, community leaders, and environmental partners.',
    ],
    challenges: [
      'Maintaining environmental compliance while maximizing productivity.',
      'Building trust with nearby communities impacted by mining activities.',
      'Designing logistics flows for remote extraction sites.',
    ],
    solutions: [
      'Implemented comprehensive environmental management plans and continuous monitoring.',
      'Established community advisory committees and local training programs.',
      'Invested in hybrid fuel and transport systems to reduce emissions.',
    ],
    results: [
      '95% reduction in environmental footprint compared to legacy mining methods.',
      '500+ community jobs created alongside new educational and health facilities.',
      '$2M+ in annual economic value generated for local partners.',
    ],
    impact: [
      'Created a scalable model for responsibly harnessing mineral resources in emerging markets.',
      'Strengthened public-private collaboration and elevated environmental standards across the sector.',
    ],
    highlights: [
      { label: 'Environmental Impact', value: '95%', description: 'Reduction vs. traditional methods' },
      { label: 'Community Jobs', value: '500+', description: 'Direct employment opportunities' },
      { label: 'Economic Contribution', value: '$2M+', description: 'Annual local economic value' },
    ],
    achievements: [
      'Environmental stewardship programs audited quarterly',
      'Community infrastructure fund launched for schools and clinics',
      'ISO 14001-aligned monitoring framework deployed',
    ],
    gallery: [
      { src: '/images/mining/m5.webp', alt: 'Mining operations' },
      { src: '/images/mining/m7.webp', alt: 'Community briefing' },
      { src: '/images/mining/m9.webp', alt: 'Equipment at night' },
    ],
    relatedIds: ['gold-mining-northern', 'smart-infrastructure'],
    featured: true,
  },
  {
    id: 'smart-infrastructure',
    title: 'Smart Infrastructure Development in East Africa',
    heroSubtitle: 'Modernizing transportation networks across East African cities.',
    industry: 'Engineering',
    icon: Wrench,
    heroImage: '/images/engineer/e2.webp',
    cardImage: '/images/engineer/e2.webp',
    location: 'East African Region',
    timeline: '2022-2024',
    status: 'Completed',
    summary:
      'A region-wide modernization program introducing resilient, technology-enabled infrastructure corridors.',
    overview:
      'Kepet led the engineering design and phased rollout of multi-city infrastructure upgrades, integrating smart mobility systems with upgraded utilities.',
    background: [
      'Rapid urbanization and population growth placed pressure on aging public infrastructure.',
      'Municipalities sought a partner that could coordinate technical delivery across borders.',
    ],
    challenges: [
      'Aligning cross-border regulations and procurement schedules.',
      'Working within tight public budgets while maintaining high standards.',
      'Coordinating dozens of technical partners and contractors.',
    ],
    solutions: [
      'Phased implementation roadmap tied to clear milestones and funding tranches.',
      'Adoption of modular engineering designs to reduce duplication and waste.',
      'Use of digital twins and IoT sensors to monitor assets in real time.',
    ],
    results: [
      'Reduced capital expenditure by 18% through shared procurement.',
      'Improved average commute times by 35% in participating cities.',
      'Enabled predictive maintenance that lowered downtime by 40%.',
    ],
    impact: [
      'Enhanced regional connectivity and stimulated new commercial developments.',
      'Set a new benchmark for data-informed infrastructure management across the bloc.',
    ],
    highlights: [
      { label: 'Corridors Upgraded', value: '120km', description: 'Smart mobility lanes delivered' },
      { label: 'Cost Savings', value: '18%', description: 'Budget efficiency vs. baseline' },
      { label: 'Cities Served', value: '6', description: 'Major municipalities connected' },
    ],
    achievements: [
      'Real-time control centers deployed in every partner city',
      'Local engineering teams trained on predictive analytics',
      'Phased financing structure replicated by regional banks',
    ],
    gallery: [
      { src: '/images/engineer/e3.webp', alt: 'Bridge infrastructure' },
      { src: '/images/engineer/e4.webp', alt: 'Control center' },
      { src: '/images/engineer/e2.webp', alt: 'Smart roadworks' },
    ],
    relatedIds: ['highway-expansion', 'green-valley-complex'],
  },
  {
    id: 'green-valley-complex',
    title: 'Green Valley Residential Complex',
    heroSubtitle: 'Sustainable mixed-use community in the heart of Juba.',
    industry: 'Real Estate',
    icon: Building2,
    heroImage: '/images/real_estate/re1.webp',
    cardImage: '/images/real_estate/re1.webp',
    location: 'Juba, South Sudan',
    timeline: '2021-2023',
    status: 'Completed',
    summary:
      'An eco-conscious residential and commercial community delivering over 500 homes, retail, and green spaces.',
    overview:
      'The Green Valley development responds to housing demands with a master-planned community prioritizing sustainability and affordability.',
    background: [
      'Juba faced a growing housing shortage alongside rising demand for eco-friendly living.',
      'Land acquisition and regulatory approvals required careful coordination with civic leaders.',
    ],
    challenges: [
      'Balancing affordability with high-performance green building standards.',
      'Navigating environmental regulations for waterways and public parks.',
      'Securing blended financing during global supply chain disruptions.',
    ],
    solutions: [
      'Integrated passive cooling, solar rooftops, and greywater recycling across every block.',
      'Designed community hubs, clinics, and co-working zones to maximize land use.',
      'Structured PPP financing that unlocked concessional loans and private equity.',
    ],
    results: [
      'Delivered 500+ residential units plus 40 commercial suites within schedule.',
      'Achieved 32% reduction in energy consumption vs. conventional builds.',
      'Reserved 30% of acreage for landscaped parks, gardens, and walking trails.',
    ],
    impact: [
      'Expanded access to affordable, sustainable housing for middle-income families.',
      'Reduced carbon footprint for residential developments in Juba.',
    ],
    highlights: [
      { label: 'Residential Units', value: '500+', description: 'Delivered across 8 clusters' },
      { label: 'Energy Savings', value: '32%', description: 'Compared to baseline buildings' },
      { label: 'Green Space', value: '18 acres', description: 'Parks and public areas' },
    ],
    achievements: [
      'Community-owned solar microgrid operational',
      'Rainwater harvesting meets 45% of irrigation needs',
      'Affordable housing quotas exceeded by 12%',
    ],
    gallery: [
      { src: '/images/real_estate/re1.webp', alt: 'Green Valley overview' },
      { src: '/illustrations/Environment-bro.svg', alt: 'Sustainability illustration' },
      { src: '/images/rock.webp', alt: 'Architectural detail' },
    ],
    relatedIds: ['smart-infrastructure', 'sustainable-farming'],
  },
  {
    id: 'highway-expansion',
    title: 'National Highway Expansion',
    heroSubtitle: 'Transforming South Sudan’s primary trade corridor.',
    industry: 'Construction',
    icon: ConstructionIcon,
    heroImage: '/images/construc/c3.webp',
    cardImage: '/images/construc/c1.webp',
    location: 'South Sudan',
    timeline: '2020-2023',
    status: 'Completed',
    summary:
      'A 200km highway and 15 bridges built to international safety standards, improving mobility and commerce.',
    overview:
      'Kepet delivered design-build services for a strategic highway expansion that links rural producers with major markets.',
    background: [
      'Legacy roads suffered from flood damage and inconsistent maintenance, limiting trade.',
      'The government prioritized a resilient corridor to stimulate economic growth.',
    ],
    challenges: [
      'Constructing across difficult terrain and seasonal floodplains.',
      'Coordinating logistics for heavy equipment in remote zones.',
      'Ensuring safety and workforce training for large crews.',
    ],
    solutions: [
      'Used geotechnical modeling and elevated causeways to mitigate flood risks.',
      'Established mobile batching plants and local supply hubs.',
      'Implemented rigorous safety bootcamps and local workforce certification.',
    ],
    results: [
      'Delivered 200km of dual-carriage highway plus 15 modern bridges.',
      'Reduced average travel time along the corridor by 45%.',
      'Created 3,000 construction jobs with 60% local hiring.',
    ],
    impact: [
      'Unlocked new trade routes and reduced logistics costs for agriculture exporters.',
      'Enhanced road safety through smart signage and lighting.',
    ],
    highlights: [
      { label: 'Highway Built', value: '200 km', description: 'Dual carriageway' },
      { label: 'Bridges', value: '15', description: 'Steel and concrete spans' },
      { label: 'Travel Time', value: '-45%', description: 'Average reduction' },
    ],
    achievements: [
      'Local workforce training academy established on-site',
      'Smart traffic management integrated with solar lighting',
      'Awarded national safety excellence recognition',
    ],
    gallery: [
      { src: '/images/construc/c1.webp', alt: 'Highway construction' },
      { src: '/images/construc/c3.webp', alt: 'Bridge segment' },
      { src: '/images/construc/c4.webp', alt: 'Completed roadway' },
    ],
    relatedIds: ['smart-infrastructure', 'regional-trade-hub'],
  },
  {
    id: 'sustainable-farming',
    title: 'Sustainable Farming Initiative',
    heroSubtitle: 'Precision agriculture and irrigation transforming rural livelihoods.',
    industry: 'Agriculture',
    icon: Wheat,
    heroImage: '/images/agric/a2.webp',
    cardImage: '/images/agric/a1.webp',
    location: 'Rural South Sudan',
    timeline: '2021-Ongoing',
    status: 'Ongoing',
    summary:
      'A multi-year program introducing climate-smart practices, irrigation, and farmer training for food security.',
    overview:
      'Kepet partners with cooperatives to digitize farm operations, deploy solar irrigation, and deliver agronomy coaching.',
    background: [
      'Traditional farming methods struggled with unpredictable rainfall and soil degradation.',
      'Food security concerns demanded scalable, modern approaches.',
    ],
    challenges: [
      'Limited access to water management infrastructure.',
      'Knowledge gaps around precision agriculture technologies.',
      'Need for affordable financing options for smallholders.',
    ],
    solutions: [
      'Installed solar-powered drip irrigation across demonstration farms.',
      'Introduced satellite-guided soil analytics and farmer mobile apps.',
      'Created micro-finance partnerships to underwrite input purchases.',
    ],
    results: [
      'Average yield increases of 300% across pilot cooperatives.',
      'Water consumption reduced by 40% compared to flood irrigation.',
      'Soil organic matter improved by 25% through regenerative practices.',
    ],
    impact: [
      'Improved food security indicators and household incomes.',
      'Empowered youth employment through agri-tech support roles.',
    ],
    highlights: [
      { label: 'Yield Growth', value: '300%', description: 'Across focus crops' },
      { label: 'Water Savings', value: '40%', description: 'Versus legacy methods' },
      { label: 'Farmers Trained', value: '1,200+', description: 'Across 5 counties' },
    ],
    achievements: [
      'Digital advisory platform in local languages',
      'Women-led cooperatives managing seed banks',
      'Climate-smart curriculum adopted by NGOs',
    ],
    gallery: [
      { src: '/images/agric/a1.webp', alt: 'Farm fields' },
      { src: '/images/agric/a3.webp', alt: 'Irrigation setup' },
      { src: '/images/agric/a4.webp', alt: 'Farmer training' },
    ],
    relatedIds: ['regional-trade-hub', 'green-valley-complex'],
  },
  {
    id: 'regional-trade-hub',
    title: 'Regional Trade Hub Establishment',
    heroSubtitle: 'Connecting 200+ businesses through a cross-border logistics hub.',
    industry: 'General Trade',
    icon: ShoppingCart,
    heroImage: '/images/g_trade/gt2.webp',
    cardImage: '/images/g_trade/gt2.webp',
    location: 'East African Region',
    timeline: '2022-Ongoing',
    status: 'Ongoing',
    summary:
      'Design and operation of an integrated trade marketplace, warehousing network, and digital clearing platform.',
    overview:
      'Kepet delivered the physical hub plus digital platform that streamlines customs, warehousing, and B2B matchmaking across borders.',
    background: [
      'Regional SMEs faced limited access to markets and inconsistent regulatory processes.',
      'Trust-building among traders was essential for long-term adoption.',
    ],
    challenges: [
      'Navigating regulatory complexity across multiple countries.',
      'Ensuring transparent pricing and compliance for new entrants.',
      'Building logistics infrastructure that scaled with demand.',
    ],
    solutions: [
      'Developed a cloud-based trade platform integrated with customs APIs.',
      'Forged partnerships with logistics providers and financial institutions.',
      'Implemented shared cold-chain and warehousing to reduce entry costs.',
    ],
    results: [
      'Onboarded 200+ businesses within the first year.',
      'Increased trade volumes by 40% across participating corridors.',
      'Cut average customs processing time by 60%.',
    ],
    impact: [
      'Accelerated economic diversification and regional integration.',
      'Enabled MSMEs to access new buyers and financing products.',
    ],
    highlights: [
      { label: 'Businesses Connected', value: '200+', description: 'Active platform members' },
      { label: 'Trade Volume', value: '+40%', description: 'Growth year-over-year' },
      { label: 'Customs Time', value: '-60%', description: 'Processing improvement' },
    ],
    achievements: [
      'Digital trust framework co-created with chambers of commerce',
      'Cold-chain services for agricultural exporters launched',
      'Regional payments rail integrated with fintech partners',
    ],
    gallery: [
      { src: '/images/g_trade/gt2.webp', alt: 'Trade hub facility' },
      { src: '/images/mining/m1.webp', alt: 'Logistics at night' },
      { src: '/images/engineer/e4.webp', alt: 'Control center' },
    ],
    relatedIds: ['highway-expansion', 'sustainable-farming'],
  },
  {
    id: 'gold-mining-northern',
    title: 'Gold Mining Operations - Northern Region',
    heroSubtitle: 'Modern, community-first gold extraction in Northern South Sudan.',
    industry: 'Mining',
    icon: Gem,
    heroImage: '/images/mining/m7.webp',
    cardImage: '/images/mining/m5.webp',
    location: 'Northern South Sudan',
    timeline: '2023-Ongoing',
    status: 'Ongoing',
    summary:
      'Deployment of advanced gold extraction technologies with strict environmental safeguards and social programs.',
    overview:
      'This project upgrades artisanal mining areas with mechanized equipment, waste-water treatment, and transparent royalty sharing.',
    background: [
      'The region held significant gold reserves but was dominated by artisanal practices with safety and environmental issues.',
      'Local communities sought formal operators who would invest in infrastructure and education.',
    ],
    challenges: [
      'Mitigating environmental risks in ecologically sensitive zones.',
      'Building trust with artisanal miners and integrating them into formal operations.',
      'Deploying modern technology in remote sites with limited grid power.',
    ],
    solutions: [
      'Installed closed-loop water treatment and tailings management systems.',
      'Created community liaison offices and benefit-sharing agreements.',
      'Deployed modular, solar-assisted processing equipment and training academies.',
    ],
    results: [
      'Achieved full environmental compliance for all pits in operation.',
      'Transitioned 300 artisanal miners into formal employment with benefits.',
      'Increased recovery rates by 25% through modern processing lines.',
    ],
    impact: [
      'Generated new revenue for regional governments and reinvested in community programs.',
      'Improved safety records dramatically with zero lost-time incidents in the past 12 months.',
    ],
    highlights: [
      { label: 'Recovery Gain', value: '25%', description: 'versus baseline operations' },
      { label: 'Artisans Formalized', value: '300', description: 'Workers with contracts' },
      { label: 'LTIs Recorded', value: '0', description: 'Last 12 months' },
    ],
    achievements: [
      'Community scholarship fund launched for STEM students',
      'Environmental monitoring dashboards shared publicly',
      'Solar hybrid power reduced diesel use by 45%',
    ],
    gallery: [
      { src: '/images/mining/m5.webp', alt: 'Gold processing plant' },
      { src: '/images/mining/m7.webp', alt: 'Safety briefing' },
      { src: '/images/mining/m9.webp', alt: 'Night operations' },
    ],
    relatedIds: ['south-sudan', 'regional-trade-hub'],
  },
];

export const getProjectById = (id: string) =>
  projectDetails.find((project) => project.id === id);

