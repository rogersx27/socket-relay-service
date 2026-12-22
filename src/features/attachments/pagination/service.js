import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const size = Math.min(params.size ?? 10, 50);
  const start = ((params.page ?? 1) - 1) * size;
  return records.slice(start, start + size);
};

// Punto de entrada con validación previa
export const paginationAttachments = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
