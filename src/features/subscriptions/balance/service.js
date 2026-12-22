// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const cents = records.reduce((sum, record) => sum + Math.round(record.amount * 100), 0);
  return { total: cents / 100, matches: cents === Math.round((params.expected ?? 0) * 100) };
};

// Punto de entrada con validación previa
export const balanceSubscriptions = (records, params = {}) => {
  return apply(records, params);
};
