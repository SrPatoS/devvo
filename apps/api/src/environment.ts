export const environment = {
  port: parseInt(process.env.PORT ?? "3000"),
  host: process.env.HOST ?? "localhost",
  mongoURI: process.env.MONGO_URI ?? "mongodb://localhost",
  dbName: process.env.DB_NAME ?? "test",
  isProduction: process.env.NODE_ENV === "production",
};
