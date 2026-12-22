import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.map((record) =>
    record.status === 'closed' ? Object.assign(record, { archived: true }) : record);
};

// Punto de entrada con validación previa
export const archiveWebhooks = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
