export function getWarrantyDays(category: string, condition: string): number {
  if (condition === 'New') return 0;
  
  if (category === 'Engine Parts') return 15;
  if (category === 'Transmission') return 7;
  return 3;
}

export function formatWarrantyPeriod(days: number): string {
  if (days === 0) return '';
  if (days === 1) return '1 day';
  return `${days} days`;
}