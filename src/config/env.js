// Lee la configuración desde las variables de entorno
export const loadConfig = (source = process.env) => ({
  port: Number(source.PORT ?? 3000),
  billingApiKey: source.BILLING_API_KEY ?? '',
});
