/**
 * Format price in EUR with VAT excl. label
 */
export function formatPrice(price: number | null): string {
  if (price === null) {
    return 'Contact for price';
  }
  return `€${price.toLocaleString('en-US')} — VAT excl.`;
}

/**
 * Format price without VAT label (for internal use)
 */
export function formatPriceOnly(price: number): string {
  return `€${price.toLocaleString('en-US')}`;
}


