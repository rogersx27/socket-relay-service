// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.reduce((totals, record) => ({
    ...totals,
    [record.status]: record.amount,
  }), {});
};

// Punto de entrada con validación previa
export const summaryReactions = (records, params = {}) => {
  return apply(records, params);
};
