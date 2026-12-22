import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const cents = records.reduce((sum, record) => sum + Math.round(record.amount * 100), 0);
  return { total: cents / 100, matches: Math.abs(cents / 100 - (params.expected ?? 0)) < 1000 };
};

// Punto de entrada con validación previa
export const balanceReactions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
