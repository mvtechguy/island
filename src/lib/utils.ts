import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number | string, currency = 'MVR'): string {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  return `${numPrice.toFixed(2)} ${currency}`;
}

export function formatPriceDv(price: number | string): string {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  return `${numPrice.toFixed(2)} ރުފިޔާ`;
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `IB-${timestamp}-${random}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateDv(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const months = [
    'ޖެނުއަރީ', 'ފެބްރުއަރީ', 'މާރިޗު', 'އެޕްރީލް', 'މެއި', 'ޖޫން',
    'ޖުލައި', 'އޮގަސްޓު', 'ސެޕްޓެމްބަރު', 'އޮކްޓޫބަރު', 'ނޮވެމްބަރު', 'ޑިސެމްބަރު'
  ];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(d);
}

export const ORDER_STATUS_LABELS: Record<string, { en: string; dv: string }> = {
  PENDING: { en: 'Pending', dv: 'ބަލައިގަތުމުގެ އިންތިޒާރުގައި' },
  ADMIN_REVIEWING: { en: 'Admin Reviewing', dv: 'އެޑްމިން ބަލަމުންދަނީ' },
  ORDERED_FROM_ALIBABA: { en: 'Ordered From Alibaba', dv: 'އަލީބާބާއިން އޯޑަރު ކޮށްފި' },
  IN_TRANSIT: { en: 'In Transit', dv: 'މަގުމަތީގައި' },
  ARRIVED_MALDIVES: { en: 'Arrived Maldives', dv: 'ރާއްޖެ އައިސްފި' },
  OUT_FOR_DELIVERY: { en: 'Out For Delivery', dv: 'ޑެލިވަރީއަށް ނުކުމެއްޖެ' },
  DELIVERED: { en: 'Delivered', dv: 'ޑެލިވާ ކޮށްފި' },
  CANCELLED: { en: 'Cancelled', dv: 'ކެންސަލް ކޮށްފި' },
  REFUNDED: { en: 'Refunded', dv: 'ފައިސާ އަނބުރާ ދީފި' },
};

export const PAYMENT_METHOD_LABELS: Record<string, { en: string; dv: string }> = {
  BANK_TRANSFER: { en: 'Bank Transfer', dv: 'ބެންކް ޓްރާންސްފާ' },
  CASH_ON_DELIVERY: { en: 'Cash on Delivery', dv: 'ޑެލިވަރީއާއެކު ފައިސާ' },
};
