// Reglas de validación de los parámetros de entrada
const rules = [
  {
    message: 'records must be an array',
    isValid: ({ records }) => Array.isArray(records),
  },
  {
    message: 'params must be an object',
    isValid: ({ params }) => typeof params === 'object' && params !== null,
  },
  {
    message: 'page must be positive',
    isValid: ({ params }) => params?.page === undefined || params.page > 0,
  },
];

// Devuelve los mensajes de las reglas incumplidas
export const validate = (input) =>
  rules.filter((rule) => !rule.isValid(input)).map((rule) => rule.message);
