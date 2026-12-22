// Consulta de pedidos
export const createOrderService = ({ repository }) => ({
  // Devuelve los pedidos de un mes con formato YYYY-MM
  listByMonth: (month) =>
    repository.findAll().filter((order) => order.createdAt.startsWith(month)),
  total: (orders) => orders.reduce((sum, order) => sum + order.amount, 0),
});
