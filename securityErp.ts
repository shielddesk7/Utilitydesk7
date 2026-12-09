export type TaxMode = 'gst' | 'nongst';
export type SupplyType = 'intra' | 'inter';
export type ServiceUnit =
  | 'Per Unit'
  | 'Per Piece'
  | 'Per Month'
  | 'Per Day'
  | 'Per Shift'
  | 'Per Hour'
  | 'Per Guard'
  | 'Fixed';
export type PartyType = 'Customer / Client' | 'Supplier / Vendor';
export type BalanceType = 'receivable' | 'payable';
export type PaymentMode = 'Credit / Udhaar' | 'UPI / QR Code' | 'Bank Transfer' | 'Cash' | 'Cheque';
export type ReconciliationStatus = 'Pending Bank Clearance' | 'Reconciled with Bank Statement';
export type IndustryType =
  | 'General Business & Trading'
  | 'Security & Facility Services'
  | 'IT, Software & Consulting'
  | 'Construction & Contracting'
  | 'Logistics & Fleet Services'
  | 'Healthcare & Clinics'
  | 'Manufacturing & Supply';

export interface Company {
  id: string;
  name: string;
  industry?: IndustryType;
  tagline?: string;
  gstin?: string;
  udyam?: string; // Udyam / License / Reg No
  prefix: string; // e.g. "BIZ/", "INV/"
  phone: string;
  email?: string;
  address: string;
  bank?: string;
  upi?: string;
  logo?: string; // Data URL
  terms?: string;
}

export interface SecurityService {
  id: string;
  compId: string;
  name: string;
  sac: string; // HSN or SAC code e.g. "998525" or "8471"
  unit: ServiceUnit;
  rate: number;
  gst: number; // 0, 5, 12, 18, 28
  desc?: string;
}

export interface ClientParty {
  id: string;
  compId: string;
  name: string;
  type: PartyType;
  phone: string;
  email?: string;
  gstin?: string;
  address: string;
  balance: number;
  balType: BalanceType;
}

export interface PayrollEntry {
  id: string;
  compId: string;
  name: string;
  post: string;
  phone: string;
  monthly: number;
  days: number;
  monthDays: number;
  advance: number;
  deduction: number;
  monthKey: string; // YYYY-MM
  month: string;
  paid: boolean;
  paymentDate?: string;
  paymentMode?: string;
}

export interface ExpenseEntry {
  id: string;
  compId: string;
  title: string;
  category: string;
  amount: number;
  mode: string;
  date: string;
  recon: ReconciliationStatus;
  notes?: string;
}

export interface InvoiceItem {
  id?: string;
  name: string;
  sac: string;
  guards: number;
  monthDays: number;
  presentDays: number;
  rate: number;
  unit: ServiceUnit;
  gst: number;
}

export interface Invoice {
  id: string;
  compId: string;
  invNo: string;
  partyId: string;
  date: string;
  period: string; // YYYY-MM
  payMode: PaymentMode | string;
  taxMode: TaxMode;
  supply: SupplyType;
  tdsPct: number;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  tds: number;
  net: number;
  notes?: string;
}

export interface PaymentReceipt {
  id: string;
  compId: string;
  partyId: string;
  type: 'in' | 'out'; // 'in' = payment received from client, 'out' = payment made
  amount: number;
  date: string;
  mode: string;
  note?: string;
}

export type SponsorTier = 'Title Partner' | 'Gold Partner' | 'Tool & Banner Sponsor';

export interface SponsorPartner {
  id: string;
  name: string;
  tier: SponsorTier;
  category: string;
  tagline: string;
  website?: string;
  contact?: string;
  placement: string;
  active: boolean;
}

export interface SponsorInquiry {
  id: string;
  brandName: string;
  contactName: string;
  phoneOrEmail: string;
  tier: SponsorTier;
  message: string;
  createdAt: string;
}

export type ActiveTab = 
  | 'home'
  | 'dashboard'
  | 'billing'
  | 'history'
  | 'payroll'
  | 'expenses'
  | 'parties'
  | 'services'
  | 'company'
  | 'tools'
  | 'sponsorship';
