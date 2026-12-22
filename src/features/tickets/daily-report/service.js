// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' });
  return records.filter((record) => record.createdAt.startsWith(params.day));
};

// Punto de entrada con validación previa
export const dailyReportTickets = (records, params = {}) => {
  return apply(records, params);
};
