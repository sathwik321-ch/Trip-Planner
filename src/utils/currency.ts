export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'JPY';

export interface CurrencyRate {
  code: CurrencyCode;
  symbol: string;
  rateFromINR: number;
}

export const RATES: Record<CurrencyCode, CurrencyRate> = {
  INR: { code: 'INR', symbol: '₹', rateFromINR: 1 },
  USD: { code: 'USD', symbol: '$', rateFromINR: 0.012 },
  EUR: { code: 'EUR', symbol: '€', rateFromINR: 0.011 },
  JPY: { code: 'JPY', symbol: '¥', rateFromINR: 1.85 },
};

export function convertRupeesToCurrency(amountStr: string, targetCurrency: CurrencyCode): string {
  if (!amountStr) return `${RATES[targetCurrency].symbol}0`;
  const clean = String(amountStr).replace(/[^0-9]/g, '');
  const rupees = parseInt(clean, 10) || 0;
  
  const rateObj = RATES[targetCurrency];
  const converted = Math.round(rupees * rateObj.rateFromINR);

  return `${rateObj.symbol}${converted.toLocaleString('en-US')}`;
}
