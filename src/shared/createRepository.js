// Repositorio en memoria, intercambiable por una base de datos
export const createRepository = (initial = []) => {
  let records = [...initial];

  return {
    findAll: () => [...records],
    findById: (id) => records.find((record) => record.id === id) ?? null,
    save: (record) => {
      records = [...records.filter((item) => item.id !== record.id), record];
      return record;
    },
  };
};
