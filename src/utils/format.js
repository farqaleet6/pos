export const formatCurrency = (value) =>
  value.toLocaleString('en-PK', { style: 'currency', currency: 'PKR' });
