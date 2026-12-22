import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.filter((record) =>
    (!params.status || record.status === params.status) &&
    record.amount >= (params.minAmount ?? 0));
};

// Punto de entrada con validación previa
export const filteringSubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
