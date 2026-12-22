import { validate } from './validator.js';

// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' });
  return records.filter((record) => formatter.format(new Date(record.createdAt)) === params.day);
};

// Punto de entrada con validación previa
export const dailyReportSubscriptions = (records, params = {}) => {
  const errors = validate({ records, params });

  if (errors.length > 0) {
    throw new Error(errors.join(', '));
  }

  return apply(records, params);
};
