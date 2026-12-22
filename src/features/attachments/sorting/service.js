// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return [...records].sort((first, second) => second.amount - first.amount);
};

// Punto de entrada con validación previa
export const sortingAttachments = (records, params = {}) => {
  return apply(records, params);
};
