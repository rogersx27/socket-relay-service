import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return [...records].sort((first, second) => second.amount - first.amount);
};

// Punto de entrada con validación previa
export const sortingSubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
