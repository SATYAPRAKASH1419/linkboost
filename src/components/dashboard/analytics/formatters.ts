export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function formatCompact(value: number): string {
  return value.toLocaleString('en-IN');
}
