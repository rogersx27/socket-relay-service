import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.reduce((totals, record) => ({
    ...totals,
    [record.status]: (totals[record.status] ?? 0) + record.amount,
  }), {});
};

// Punto de entrada con validación previa
export const summarySubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
