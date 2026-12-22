// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  const size = (params.size ?? 10);
  const start = ((params.page ?? 1) - 1) * size;
  return records.slice(start, start + size);
};

// Punto de entrada con validación previa
export const paginationSubscriptions = (records, params = {}) => {
  return apply(records, params);
};
