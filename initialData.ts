import { Company, SecurityService, ClientParty, PayrollEntry, ExpenseEntry, Invoice, PaymentReceipt, SponsorPartner } from '../types/securityErp';
import { curMonth, shiftMonth, calculateInvoiceTotals } from '../utils/formatters';

export const DEFAULT_TERMS = 
`1. Bills are payable strictly within 7 days from presentation date. Failing which interest @ 18% p.a. will be levied.
2. Guard deployment is subject to timely monthly attendance verification and statutory minimum wage compliance (PSARA Act).
3. TDS certificate (Form 16A) must be provided quarterly if TDS deduction is made.
4. Any dispute arising out of this contract is subject to local court jurisdiction only.`;

export function getInitialData() {
  const currentM = curMonth();
  const prevM1 = shiftMonth(currentM, -1);
  const prevM2 = shiftMonth(currentM, -2);

  const companies: Company[] = [
    {
      id: 'COMP_1',
      name: 'Apex Facility & Security Services Pvt Ltd',
      industry: 'Security & Facility Services',
      tagline: 'Licensed Security, Housekeeping & Manpower Solutions',
      gstin: '08AABCN1234F1Z8',
      udyam: 'UDYAM-RJ-17-0048892',
      prefix: 'AFS/',
      phone: '9828046302',
      email: 'billing@apexfacility.in',
      address: 'S-6 Subh Laxmi Tower, Central Spine, Vidhyadhar Nagar, Jaipur - 302039',
      bank: 'ICICI Bank | A/C: 001205001234 | IFSC: ICIC0000012',
      upi: '9828046302@upi',
      terms: DEFAULT_TERMS,
      logo: ''
    },
    {
      id: 'COMP_2',
      name: 'Horizon Tech & Commercial Traders',
      industry: 'IT, Software & Consulting',
      tagline: 'Software Retainers, Office Hardware & B2B Consulting',
      gstin: '08XYZPA5544B1Z2',
      udyam: 'UDYAM-RJ-17-0094431',
      prefix: 'HTZ/',
      phone: '9828046302',
      email: 'accounts@horizontech.in',
      address: 'A-16 Sindhu Nagar, Murlipura Scheme, Jaipur - 302013',
      bank: 'State Bank of India | A/C: 33445566778 | IFSC: SBIN0004052',
      upi: 'horizontech@upi',
      terms: DEFAULT_TERMS,
      logo: ''
    }
  ];

  const services: SecurityService[] = [
    {
      id: 'SRV_1',
      compId: 'COMP_1',
      name: 'Trained Facility / Security Staff (12 Hrs Shift)',
      sac: '998525',
      unit: 'Per Month',
      rate: 15500,
      gst: 18,
      desc: 'Full-month uniformed site personnel with attendance sheet verification'
    },
    {
      id: 'SRV_2',
      compId: 'COMP_1',
      name: 'Armed Guard / Senior Site Marshal (12 Hrs)',
      sac: '998525',
      unit: 'Per Month',
      rate: 22000,
      gst: 18,
      desc: 'Licensed specialist personnel for commercial & residential gates'
    },
    {
      id: 'SRV_3',
      compId: 'COMP_1',
      name: 'Housekeeping & Maintenance Staff (8 Hrs)',
      sac: '998533',
      unit: 'Per Month',
      rate: 12000,
      gst: 18,
      desc: 'Daily premises upkeep, sanitization and facility support'
    },
    {
      id: 'SRV_4',
      compId: 'COMP_1',
      name: 'Site Operations Supervisor',
      sac: '998525',
      unit: 'Per Month',
      rate: 24000,
      gst: 18,
      desc: 'Senior coordinator overseeing shift handovers and client reporting'
    },
    {
      id: 'SRV_5',
      compId: 'COMP_1',
      name: 'On-Demand Event / Shift Crew (Daily)',
      sac: '998529',
      unit: 'Per Shift',
      rate: 1800,
      gst: 18,
      desc: 'Single-shift deployment for events, expos and corporate AGMs'
    },
    {
      id: 'SRV_6',
      compId: 'COMP_2',
      name: 'Monthly Software & Cloud Retainer',
      sac: '998314',
      unit: 'Fixed',
      rate: 35000,
      gst: 18,
      desc: 'Ongoing web app maintenance, backups and feature updates'
    },
    {
      id: 'SRV_7',
      compId: 'COMP_2',
      name: 'Commercial Barcode & Billing Kit',
      sac: '8471',
      unit: 'Per Unit',
      rate: 6500,
      gst: 18,
      desc: 'Thermal receipt printer + USB scanner bundle for retail counters'
    }
  ];

  const parties: ClientParty[] = [
    {
      id: 'PARTY_1',
      compId: 'COMP_1',
      name: 'Royal Palms Residential Apartments RWA',
      type: 'Customer / Client',
      phone: '9829012345',
      email: 'rwa.royalpalms@gmail.com',
      gstin: '08AAACR8890C1ZX',
      address: 'Plot 4, Sector 7, Vidhyadhar Nagar, Jaipur, Rajasthan',
      balance: 47200,
      balType: 'receivable'
    },
    {
      id: 'PARTY_2',
      compId: 'COMP_1',
      name: 'Apex Infotech IT Park & SEZ',
      type: 'Customer / Client',
      phone: '9414077889',
      email: 'facility@apexinfotech.com',
      gstin: '08AABCA4433D1ZP',
      address: 'Tower B, Mahindra World City, Ajmer Road, Jaipur',
      balance: 118000,
      balType: 'receivable'
    },
    {
      id: 'PARTY_3',
      compId: 'COMP_1',
      name: 'Silver Heights Commercial Complex',
      type: 'Customer / Client',
      phone: '9166033445',
      email: 'mgmt@silverheights.in',
      gstin: '',
      address: 'Main Tonk Road, Near Gopalpura Flyover, Jaipur',
      balance: 31000,
      balType: 'receivable'
    },
    {
      id: 'PARTY_4',
      compId: 'COMP_1',
      name: 'National Uniform & Safety Shoes Depot',
      type: 'Supplier / Vendor',
      phone: '9828551122',
      email: 'orders@nationaluniform.com',
      gstin: '08BCDP1122D1ZT',
      address: 'Shop 14, Bapu Bazaar, Jaipur',
      balance: 8500,
      balType: 'payable'
    }
  ];

  const payroll: PayrollEntry[] = [
    {
      id: 'PAY_1',
      compId: 'COMP_1',
      name: 'Mukesh Kumar Sharma',
      post: 'Royal Palms Main Gate (12 Hrs)',
      phone: '9828112233',
      monthly: 14000,
      days: 30,
      monthDays: 30,
      advance: 2000,
      deduction: 500,
      monthKey: currentM,
      month: 'Current Month',
      paid: true,
      paymentDate: '2026-11-05',
      paymentMode: 'Bank Transfer'
    },
    {
      id: 'PAY_2',
      compId: 'COMP_1',
      name: 'Devendra Singh Rathore',
      post: 'Royal Palms Night Patrol Gunman',
      phone: '9828445566',
      monthly: 19000,
      days: 28,
      monthDays: 30,
      advance: 1500,
      deduction: 400,
      monthKey: currentM,
      month: 'Current Month',
      paid: false
    },
    {
      id: 'PAY_3',
      compId: 'COMP_1',
      name: 'Ramphal Yadav',
      post: 'Apex IT Park Gate 1',
      phone: '9829778899',
      monthly: 13500,
      days: 30,
      monthDays: 30,
      advance: 0,
      deduction: 300,
      monthKey: currentM,
      month: 'Current Month',
      paid: false
    },
    {
      id: 'PAY_4',
      compId: 'COMP_1',
      name: 'Surendra Singh Chauhan',
      post: 'Apex IT Park Field Supervisor',
      phone: '9414223344',
      monthly: 21000,
      days: 30,
      monthDays: 30,
      advance: 3000,
      deduction: 600,
      monthKey: currentM,
      month: 'Current Month',
      paid: true,
      paymentDate: '2026-11-07',
      paymentMode: 'Bank Transfer'
    },
    {
      id: 'PAY_5',
      compId: 'COMP_1',
      name: 'Bhawani Singh Shekhawat',
      post: 'Silver Heights Main Entrance',
      phone: '9829554411',
      monthly: 13000,
      days: 29,
      monthDays: 30,
      advance: 1000,
      deduction: 200,
      monthKey: currentM,
      month: 'Current Month',
      paid: false
    }
  ];

  const expenses: ExpenseEntry[] = [
    {
      id: 'EXP_1',
      compId: 'COMP_1',
      title: 'Head Office Rent (Vidhyadhar Nagar)',
      category: 'Office Rent',
      amount: 18000,
      mode: 'Bank Transfer',
      date: `${currentM}-03`,
      recon: 'Reconciled with Bank Statement',
      notes: 'Paid via ICICI NEFT'
    },
    {
      id: 'EXP_2',
      compId: 'COMP_1',
      title: 'Supervisor Bike Petrol & Night Round Allowance',
      category: 'Fuel & Transport',
      amount: 5400,
      mode: 'UPI',
      date: `${currentM}-06`,
      recon: 'Reconciled with Bank Statement',
      notes: 'Weekly inspection patrol fuel'
    },
    {
      id: 'EXP_3',
      compId: 'COMP_1',
      title: 'Guard Uniforms, Whistles & Lanyards Batch #4',
      category: 'Uniform & Equipment',
      amount: 12500,
      mode: 'Bank Transfer',
      date: `${currentM}-08`,
      recon: 'Pending Bank Clearance',
      notes: 'New batch uniforms for Apex SEZ guards'
    },
    {
      id: 'EXP_4',
      compId: 'COMP_1',
      title: 'JVVNL Electricity Bill',
      category: 'Electricity & Utilities',
      amount: 3200,
      mode: 'UPI',
      date: `${currentM}-05`,
      recon: 'Reconciled with Bank Statement'
    }
  ];

  // Pre-generate 2 demo invoices
  const inv1Items = [
    {
      name: 'Trained Unarmed Security Guard (12 Hrs) - Day & Night Post',
      sac: '998525',
      guards: 2,
      monthDays: 30,
      presentDays: 30,
      rate: 15500,
      unit: 'Per Month' as const,
      gst: 18
    },
    {
      name: 'Armed Gunman Security Guard (12 Hrs) - Night Gate Patrol',
      sac: '998525',
      guards: 1,
      monthDays: 30,
      presentDays: 30,
      rate: 22000,
      unit: 'Per Month' as const,
      gst: 18
    }
  ];
  const t1 = calculateInvoiceTotals(inv1Items, 'gst', 2);

  const inv2Items = [
    {
      name: 'Site Field Supervisor (Day / Night Shifts)',
      sac: '998525',
      guards: 1,
      monthDays: 30,
      presentDays: 30,
      rate: 24000,
      unit: 'Per Month' as const,
      gst: 18
    },
    {
      name: 'Trained Unarmed Security Guard (12 Hrs)',
      sac: '998525',
      guards: 5,
      monthDays: 30,
      presentDays: 30,
      rate: 15500,
      unit: 'Per Month' as const,
      gst: 18
    }
  ];
  const t2 = calculateInvoiceTotals(inv2Items, 'gst', 2);

  const invoices: Invoice[] = [
    {
      id: 'INV_101',
      compId: 'COMP_1',
      invNo: 'VIP/101',
      partyId: 'PARTY_1',
      date: `${prevM1}-02`,
      period: prevM1,
      payMode: 'Credit / Udhaar',
      taxMode: 'gst',
      supply: 'intra',
      tdsPct: 2,
      items: inv1Items,
      subtotal: t1.subtotal,
      tax: t1.totalTax,
      total: t1.grand,
      tds: t1.tds,
      net: t1.net,
      notes: 'Attendance sheet certified by RWA Secretary'
    },
    {
      id: 'INV_102',
      compId: 'COMP_1',
      invNo: 'VIP/102',
      partyId: 'PARTY_2',
      date: `${currentM}-02`,
      period: currentM,
      payMode: 'Credit / Udhaar',
      taxMode: 'gst',
      supply: 'intra',
      tdsPct: 2,
      items: inv2Items,
      subtotal: t2.subtotal,
      tax: t2.totalTax,
      total: t2.grand,
      tds: t2.tds,
      net: t2.net,
      notes: 'Billed as per signed duty muster roll'
    }
  ];

  const receipts: PaymentReceipt[] = [
    {
      id: 'RCPT_1',
      compId: 'COMP_1',
      partyId: 'PARTY_1',
      type: 'in',
      amount: 25000,
      date: `${currentM}-04`,
      mode: 'Bank Transfer (NEFT)',
      note: 'Part payment for previous month invoice VIP/101'
    }
  ];

  const sponsors: SponsorPartner[] = [
    {
      id: 'SPN_1',
      name: 'Bharat Ledger & GST Advisory',
      tier: 'Title Partner',
      category: 'Business Banking, Tax & Compliance',
      tagline: 'Automated GST filing, CA advisory, and zero-fee current accounts for growing MSMEs across India.',
      website: 'https://example.com',
      contact: 'partners@bharatledger.example',
      placement: 'Website Hero + Invoice Footer Partner Slot',
      active: true
    },
    {
      id: 'SPN_2',
      name: 'WorkForce & Safety Hardware Co.',
      tier: 'Gold Partner',
      category: 'Uniforms, Biometrics & POS Devices',
      tagline: 'Biometric attendance machines, thermal invoice printers, and industrial staff uniforms nationwide.',
      website: 'https://example.com',
      contact: 'hello@workforcehardware.example',
      placement: 'Payroll & Operations Workspace Showcase',
      active: true
    }
  ];

  return {
    companies,
    services,
    parties,
    payroll,
    expenses,
    invoices,
    receipts,
    sponsors
  };
}
