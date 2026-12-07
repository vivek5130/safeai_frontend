export const number = (value) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value ?? 0);
export const money = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value ?? 0);
export const percent = (value) => `${((value ?? 0) * 100).toFixed(2)}%`;
export const dayLabel = (value) => new Date(`${value}T12:00:00.000Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
