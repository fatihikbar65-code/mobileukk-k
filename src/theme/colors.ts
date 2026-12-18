export const Colors = {
  primary: '#6366F1',       // indigo
  primaryLight: '#818CF8',
  primaryDark: '#4F46E5',
  accent: '#F43F5E',        // rose

  background: '#F9FAFB',
  surface: '#FFFFFF',
  surfaceGray: '#F3F4F6',
  surfaceLight: '#F3F4F6', // alias
  surfaceCard: '#F9FAFB',  // alias

  text: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textLight: '#FFFFFF',

  border: '#E5E7EB',
  borderDark: '#D1D5DB',
  borderLight: '#E5E7EB', // alias

  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',

  shadow: 'rgba(0,0,0,0.06)',
};

export const Gradients: Record<string, [string, string]> = {
  purple:    ['#6366F1', '#818CF8'],
  pink:      ['#EC4899', '#F472B6'],
  purplePink:['#6366F1', '#EC4899'],
  blue:      ['#3B82F6', '#60A5FA'],
  orange:    ['#F97316', '#FB923C'],
  green:     ['#10B981', '#34D399'],
  red:       ['#EF4444', '#F87171'],
  teal:      ['#14B8A6', '#2DD4BF'],
  indigo:    ['#6366F1', '#A5B4FC'],
  rose:      ['#F43F5E', '#FB7185'],
};

export const PaymentMethods = [
  { id: 'transfer_bank' as const, name: 'Transfer Bank', icon: 'bank',         description: 'BCA, BNI, Mandiri, BRI' },
  { id: 'e_wallet'      as const, name: 'E-Wallet',      icon: 'wallet',        description: 'GoPay, OVO, DANA' },
  { id: 'credit_card'   as const, name: 'Kartu Kredit',  icon: 'credit-card',   description: 'Visa, Mastercard' },
  { id: 'qris'          as const, name: 'QRIS',          icon: 'qrcode-scan',   description: 'Scan untuk bayar' },
];
