// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.map((record) =>
    record.status === 'closed' ? { ...record, archived: true } : record);
};

// Punto de entrada con validación previa
export const archiveSubscriptions = (records, params = {}) => {
  return apply(records, params);
};
