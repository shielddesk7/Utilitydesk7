import { InvoiceItem, PayrollEntry, TaxMode } from '../types/securityErp';

export function formatCurrency(n: number | string | undefined | null): string {
  const num = Number(n) || 0;
  return '₹ ' + num.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function formatShortNumber(n: number): string {
  if (n >= 10000000) return (n / 10000000).toFixed(2) + ' Cr';
  if (n >= 100000) return (n / 100000).toFixed(2) + ' L';
  if (n >= 1000) return (n / 1000).toFixed(1) + ' k';
  return Math.round(n).toString();
}

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function curMonth(): string {
  return todayStr().slice(0, 7);
}

export function formatDate(iso: string | undefined): string {
  if (!iso || iso.length < 10) return iso || '';
  return `${iso.slice(8, 10)}-${iso.slice(5, 7)}-${iso.slice(0, 4)}`;
}

export function daysInMonth(key: string): number {
  if (!key || !key.includes('-')) return 30;
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

export function shiftMonth(key: string, n: number): string {
  if (!key || !key.includes('-')) return curMonth();
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + n, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(key: string, short = false): string {
  if (!key || !key.includes('-')) return key || '';
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleString('en-IN', short ? { month: 'short', year: '2-digit' } : { month: 'long', year: 'numeric' });
}

export function monthKeyFrom(text: string | undefined): string {
  if (!text) return curMonth();
  if (/^\d{4}-\d{2}$/.test(text)) return text;
  const d = new Date('1 ' + text);
  return isNaN(d.getTime()) ? curMonth() : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function below100(n: number): string {
  return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '');
}

function below1000(n: number): string {
  return (n >= 100 ? ONES[Math.floor(n / 100)] + ' Hundred' + (n % 100 ? ' ' : '') : '') + (n % 100 ? below100(n % 100) : '');
}

function intToWords(n: number): string {
  if (n === 0) return 'Zero';
  const parts: string[] = [];
  const cr = Math.floor(n / 10000000);
  n %= 10000000;
  const la = Math.floor(n / 100000);
  n %= 100000;
  const th = Math.floor(n / 1000);
  n %= 1000;
  if (cr) parts.push(below1000(cr) + ' Crore');
  if (la) parts.push(below100(la) + ' Lakh');
  if (th) parts.push(below100(th) + ' Thousand');
  if (n) parts.push(below1000(n));
  return parts.filter(Boolean).join(' ');
}

export function amountInWords(amt: number): string {
  const rounded = Math.round((Number(amt) || 0) * 100) / 100;
  const r = Math.floor(rounded);
  const ps = Math.round((rounded - r) * 100);
  return 'Rupees ' + intToWords(r) + (ps ? ' and ' + below100(ps) + ' Paise' : '') + ' Only';
}

export function isStandardUnit(unit: InvoiceItem['unit']): boolean {
  return unit === 'Per Unit' || unit === 'Per Piece' || unit === 'Fixed';
}

// Universal Billing Calculation Engine (Supports Standard Qty x Rate + Prorated Attendance/Time)
export function calculateItemAmount(it: InvoiceItem): number {
  const qty = it.guards > 0 ? it.guards : 1;
  if (isStandardUnit(it.unit)) {
    return qty * (it.rate || 0);
  }
  if (it.unit === 'Per Shift' || it.unit === 'Per Day' || it.unit === 'Per Hour') {
    const activeCount = it.presentDays >= 0 ? it.presentDays : 1;
    return qty * (it.rate || 0) * activeCount;
  }
  const monthDays = it.monthDays > 0 ? it.monthDays : 30;
  return (qty * (it.rate || 0) / monthDays) * (it.presentDays || 0);
}

export function calculateInvoiceTotals(items: InvoiceItem[], mode: TaxMode, tdsPct = 0) {
  let subtotal = 0;
  const taxMap: Record<number, number> = {};
  let totalTax = 0;

  items.forEach(it => {
    const a = calculateItemAmount(it);
    subtotal += a;
    if (mode === 'gst' && it.gst > 0) {
      const tax = (a * it.gst) / 100;
      taxMap[it.gst] = (taxMap[it.gst] || 0) + tax;
      totalTax += tax;
    }
  });

  const grand = subtotal + totalTax;
  const tds = (subtotal * (tdsPct || 0)) / 100;
  const net = grand - tds;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    taxMap,
    totalTax: Math.round(totalTax * 100) / 100,
    grand: Math.round(grand * 100) / 100,
    tds: Math.round(tds * 100) / 100,
    net: Math.round(net * 100) / 100
  };
}

// Payroll Calculations
export function calculateGrossSalary(p: PayrollEntry): number {
  const monthDays = p.monthDays > 0 ? p.monthDays : 30;
  return ((p.monthly || 0) / monthDays) * (p.days || 0);
}

export function calculateDeductions(p: PayrollEntry): number {
  return (p.advance || 0) + (p.deduction || 0);
}

export function calculateNetSalary(p: PayrollEntry): number {
  return calculateGrossSalary(p) - calculateDeductions(p);
}

// CSV export helper
export function exportToCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const csvContent = [
    headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','),
    ...rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
