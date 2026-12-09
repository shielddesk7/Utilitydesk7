import { IndustryType, ServiceUnit } from '../types/securityErp';

export interface IndustryPreset {
  industry: IndustryType;
  tagline: string;
  prefix: string;
  terms: string;
  sampleCatalog: {
    name: string;
    sac: string;
    unit: ServiceUnit;
    rate: number;
    gst: number;
    desc: string;
  }[];
  sampleRoles: string[];
}

export const INDUSTRY_OPTIONS: IndustryType[] = [
  'General Business & Trading',
  'Security & Facility Services',
  'IT, Software & Consulting',
  'Construction & Contracting',
  'Logistics & Fleet Services',
  'Healthcare & Clinics',
  'Manufacturing & Supply'
];

export const INDUSTRY_PRESETS: Record<IndustryType, IndustryPreset> = {
  'General Business & Trading': {
    industry: 'General Business & Trading',
    tagline: 'Wholesale Distribution, Retail & Commercial Supply',
    prefix: 'TRD/',
    terms:
`1. Goods once sold will not be taken back unless damaged in transit.
2. Bills are payable within 15 days from the date of invoice. Interest @ 18% p.a. applies on overdue balances.
3. All disputes are subject to local jurisdiction only.`,
    sampleCatalog: [
      { name: 'Commercial Office Supply Pack', sac: '4820', unit: 'Per Unit', rate: 2450, gst: 18, desc: 'Standard bulk stationery and print supply bundle' },
      { name: 'Industrial Packaging Cartons (Bundle of 50)', sac: '4819', unit: 'Per Unit', rate: 1800, gst: 12, desc: 'Heavy-duty corrugated shipping boxes' },
      { name: 'Annual Maintenance & Support Retainer', sac: '998719', unit: 'Per Month', rate: 12000, gst: 18, desc: 'Scheduled monthly servicing and spare replacement' }
    ],
    sampleRoles: ['Store Manager', 'Sales Executive', 'Billing Operator', 'Delivery Associate']
  },
  'Security & Facility Services': {
    industry: 'Security & Facility Services',
    tagline: 'Licensed Security, Housekeeping & Manpower Solutions',
    prefix: 'SEC/',
    terms:
`1. Bills are payable strictly within 7 days from presentation date. Interest @ 18% p.a. applies on overdue balances.
2. Manpower deployment is subject to monthly attendance verification and statutory wage compliance.
3. TDS certificate (Form 16A) must be provided quarterly where applicable.`,
    sampleCatalog: [
      { name: 'Trained Security Guard (12 Hrs Shift)', sac: '998525', unit: 'Per Month', rate: 15500, gst: 18, desc: 'Uniformed police-verified personnel with gate logbook management' },
      { name: 'Housekeeping & Janitorial Staff (8 Hrs)', sac: '998533', unit: 'Per Month', rate: 11800, gst: 18, desc: 'Daily facility cleaning, sanitization and waste handling' },
      { name: 'Event / Bouncer Patrol', sac: '998529', unit: 'Per Shift', rate: 1800, gst: 18, desc: 'Single-shift event security deployment' }
    ],
    sampleRoles: ['Security Guard', 'Field Supervisor', 'Housekeeping Lead', 'Armed Gunman']
  },
  'IT, Software & Consulting': {
    industry: 'IT, Software & Consulting',
    tagline: 'Software Engineering, Digital Marketing & Advisory',
    prefix: 'DIG/',
    terms:
`1. Invoices are due within 10 business days of delivery milestone or monthly retainer cycle.
2. Source code, creative assets, and license keys transfer upon full invoice settlement.
3. TDS deduction under Section 194J / 194C must be accompanied by quarterly Form 16A.`,
    sampleCatalog: [
      { name: 'Full-Stack Web & App Development', sac: '998314', unit: 'Fixed', rate: 45000, gst: 18, desc: 'Custom web application design, build, and deployment milestone' },
      { name: 'Dedicated Technical Consultant', sac: '998313', unit: 'Per Hour', rate: 1500, gst: 18, desc: 'Hourly software architecture, cloud optimization and advisory' },
      { name: 'Monthly SEO & Performance Retainer', sac: '998361', unit: 'Per Month', rate: 25000, gst: 18, desc: 'Ongoing digital campaign management and analytics reporting' }
    ],
    sampleRoles: ['Software Engineer', 'UI/UX Designer', 'Digital Strategist', 'Project Coordinator']
  },
  'Construction & Contracting': {
    industry: 'Construction & Contracting',
    tagline: 'Civil Works, Site Contracting & Labor Supply',
    prefix: 'CON/',
    terms:
`1. Running account (RA) bills are payable within 10 days of site engineer certification.
2. Material rates are subject to market variation beyond 30 days of quotation validity.
3. Safety gear compliance and site access must be ensured by the client.`,
    sampleCatalog: [
      { name: 'Skilled Mason / Site Technician', sac: '9954', unit: 'Per Day', rate: 950, gst: 18, desc: 'Certified skilled civil construction workforce' },
      { name: 'Site Supervisor & Civil Foreman', sac: '9954', unit: 'Per Month', rate: 28000, gst: 18, desc: 'Full-month site coordination and quality inspection' },
      { name: 'Interior & Electrical Contract Package', sac: '995461', unit: 'Fixed', rate: 75000, gst: 18, desc: 'Turnkey wiring, lighting and fixture installation' }
    ],
    sampleRoles: ['Site Foreman', 'Mason', 'Electrician', 'Site Helper']
  },
  'Logistics & Fleet Services': {
    industry: 'Logistics & Fleet Services',
    tagline: 'Commercial Freight, Fleet Rentals & Last-Mile Delivery',
    prefix: 'LOG/',
    terms:
`1. Freight bills must be settled within 7 days of POD (Proof of Delivery) submission.
2. Detention charges apply after 4 hours of loading/unloading delay at destination.
3. Goods travel at owner's risk unless transit insurance is explicitly opted.`,
    sampleCatalog: [
      { name: 'Commercial Delivery Van (Monthly Lease)', sac: '996511', unit: 'Per Month', rate: 38000, gst: 12, desc: 'Dedicated vehicle with driver up to 2,500 km/month' },
      { name: 'Inter-City Cargo Trip Charge', sac: '996511', unit: 'Per Unit', rate: 9500, gst: 12, desc: 'Point-to-point commercial freight trip' },
      { name: 'Warehouse Loader / Helper', sac: '996719', unit: 'Per Shift', rate: 750, gst: 18, desc: 'Loading, sorting and dispatch bay assistance' }
    ],
    sampleRoles: ['Commercial Driver', 'Fleet Coordinator', 'Dispatch Supervisor', 'Loader']
  },
  'Healthcare & Clinics': {
    industry: 'Healthcare & Clinics',
    tagline: 'Medical Diagnostics, Pharmacy & Clinic Operations',
    prefix: 'MED/',
    terms:
`1. Diagnostic and consultation invoices are payable upon report generation or monthly corporate tie-up cycle.
2. Essential medical services are GST-exempt as per prevailing government notifications.`,
    sampleCatalog: [
      { name: 'Corporate Health Checkup Package', sac: '999312', unit: 'Per Unit', rate: 1200, gst: 0, desc: 'Complete blood profile, ECG and physician review' },
      { name: 'On-Site Nursing / First Aid Staff', sac: '999319', unit: 'Per Month', rate: 22000, gst: 0, desc: 'Qualified nurse deployment for schools or factories' },
      { name: 'Medical Consumables & Kit Supply', sac: '3005', unit: 'Per Unit', rate: 3200, gst: 12, desc: 'First-aid dressings, gloves and diagnostic strips' }
    ],
    sampleRoles: ['Staff Nurse', 'Lab Technician', 'Front Desk Coordinator', 'Pharmacist']
  },
  'Manufacturing & Supply': {
    industry: 'Manufacturing & Supply',
    tagline: 'Industrial Fabrication, OEM Parts & B2B Supply',
    prefix: 'MFG/',
    terms:
`1. 50% advance with confirmed Purchase Order; balance prior to dispatch.
2. Warranty covers manufacturing defects for 12 months from invoice date.
3. Inspection reports accompany every batch dispatch.`,
    sampleCatalog: [
      { name: 'Precision Machined Steel Bracket', sac: '7326', unit: 'Per Piece', rate: 480, gst: 18, desc: 'CNC machined industrial mounting bracket' },
      { name: 'Powder-Coated Enclosure Box', sac: '8538', unit: 'Per Unit', rate: 3400, gst: 18, desc: 'IP65 weatherproof industrial control box' },
      { name: 'Preventive Plant Maintenance Shift', sac: '998717', unit: 'Per Day', rate: 4500, gst: 18, desc: 'On-site technician inspection and calibration' }
    ],
    sampleRoles: ['Machine Operator', 'Quality Inspector', 'Plant Supervisor', 'Dispatch Clerk']
  }
};
