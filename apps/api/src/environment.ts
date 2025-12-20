import { uuid } from "./application/helper/uuid.helper.ts";

export const environment = {
  port: parseInt(process.env.PORT ?? "3000"),
  host: process.env.HOST ?? "localhost",
  mongoURI: process.env.MONGO_URI ?? "mongodb://localhost",
  dbName: process.env.DB_NAME ?? "test",
  isProduction: process.env.NODE_ENV === "prod",
  dragonflyHost: process.env.DRAGONFLY_HOST ?? "localhost",
  dragonflyPort: parseInt(process.env.DRAGONFLY_PORT ?? "6379"),
  dragonflyPassword: process.env.DRAGONFLY_PASSWORD ?? undefined,
  apiKey: process.env.API_KEY ?? uuid(),
  jwtSecret: process.env.JWT_SECRET ?? "",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  refreshTokenExpiresIn: Number(
    process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS ?? "7"
  ),
  geminiApiKey: process.env.GEMINI_API_KEY ?? "",
  googleAuthWebId: process.env.GOOGLE_AUTH_ID ?? "",
  resendApiKey: process.env.RESEND_API_KEY ?? "",
  smtpHost: process.env.SMTP_HOST ?? "",
  smtpPort: parseInt(process.env.SMTP_PORT ?? "1025"),
  smtpEmail: process.env.SMTP_USER ?? "",
  smtpPassword: process.env.SMTP_PASSWORD ?? "",
  rabbitURI: `amqp://${process.env.RABBITMQ_USER ?? "guest"}:${process.env.RABBITMQ_PASS ?? "guest"}@${process.env.RABBIT_HOST ?? "localhost"}:${process.env.RABBITMQ_PORT ?? 5672}`,
  rabbitManagementPort: process.env.RABBITMQ_MANAGEMENT_PORT ?? "15672",
  bunIdleTimeout: parseInt(process.env.BUN_IDLE_TIMEOUT ?? "60"),
  isTest: process.env.NODE_ENV === "test",
  nodeEnv: process.env.NODE_ENV ?? "dev",
  runCronJobs: process.env.RUN_CRON_JOBS === "true",
  enabledAdminRoutes: process.env.ENABLE_ADMIN_ROUTES === "true",
  apiAdminFrontEnd: process.env.API_ADMIN_FRONTEND ?? "",
  prometheusApiKey: process.env.PROMETHEUS_API_KEY ?? "",
};
