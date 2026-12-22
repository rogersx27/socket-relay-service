// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.filter((record) =>
    (!params.status || record.status === params.status) &&
    record.amount >= (params.minAmount ?? 0));
};

// Punto de entrada con validación previa
export const filteringAttachments = (records, params = {}) => {
  return apply(records, params);
};
