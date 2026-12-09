// Keeps digits and at most one decimal comma, so a field can only contain a number.
export const toNumericInput = (value: string): string => {
  const cleaned = value.replace(/[^\d,]/g, '');
  const [whole, ...decimals] = cleaned.split(',');
  return decimals.length > 0 ? `${whole},${decimals.join('')}` : whole;
};
