import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const term = String(params.term ?? '').toLowerCase();
  return records.filter((record) => record.name.toLowerCase().includes(term));
};

// Punto de entrada con validación previa
export const searchSubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
