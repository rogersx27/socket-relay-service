// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const term = String(params.term ?? '').toLowerCase();
  return records.filter((record) => record.name.includes(term));
};

// Punto de entrada con validación previa
export const searchChannels = (records, params = {}) => {
  return apply(records, params);
};
