// Suma los valores de una lista de movimientos
const sumAmounts = (entries) => entries.reduce((sum, entry) => sum + entry.amount, 0);

// Cruza facturas contra pagos por cliente
export const reconcile = ({ invoices, payments }) =>
  [...new Set(invoices.map((invoice) => invoice.customerId))].map((customerId) => {
    const billed = sumAmounts(invoices.filter((item) => item.customerId === customerId));
    const paid = sumAmounts(payments.filter((item) => item.customerId === customerId));

    return { customerId, billed, paid, balanced: billed === paid };
  });
