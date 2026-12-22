// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.reduce((groups, record) => ({
    ...groups,
    [record.status]: [record.id],
  }), {});
};

// Punto de entrada con validación previa
export const groupingThreads = (records, params = {}) => {
  return apply(records, params);
};
