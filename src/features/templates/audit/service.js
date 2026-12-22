// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.map((record) => ({
    ...record,
    actor: params.actor ?? 'system',
    action: params.action ?? 'read',
  }));
};

// Punto de entrada con validación previa
export const auditTemplates = (records, params = {}) => {
  return apply(records, params);
};
