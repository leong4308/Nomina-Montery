
/**
 * Formatea un número como moneda o con separadores de miles adecuados (comas para miles).
 */
export const formatCurrency = (amount: number | string | null): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (num === null || isNaN(num as number)) return '$0';
  
  return num.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};

export const formatNumber = (amount: number | string | null): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (num === null || isNaN(num as number)) return '0';
  
  return num.toLocaleString('es-MX', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};
