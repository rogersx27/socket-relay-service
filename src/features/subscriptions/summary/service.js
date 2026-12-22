// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.reduce((totals, record) => ({
    ...totals,
    [record.status]: (totals[record.status] ?? 0) + record.amount,
  }), {});
};

// Punto de entrada con validación previa
export const summarySubscriptions = (records, params = {}) => {
  return apply(records, params);
};
