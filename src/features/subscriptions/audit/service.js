// Aplica la operación sobre registros ya validados
const apply = (records, params) => {
  return records.map((record) => ({
    id: record.id,
    actor: params.actor ?? 'system',
    action: params.action ?? 'read',
  }));
};

// Punto de entrada con validación previa
export const auditSubscriptions = (records, params = {}) => {
  return apply(records, params);
};
