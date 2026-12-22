import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.reduce((groups, record) => ({
    ...groups,
    [record.status]: [...(groups[record.status] ?? []), record.id],
  }), {});
};

// Punto de entrada con validación previa
export const groupingSubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
