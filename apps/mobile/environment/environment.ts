export const environment = {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? "http://10.0.2.2:7777",
  apiKey: process.env.EXPO_PUBLIC_API_KEY ?? "",
  googleAuthWebId: process.env.EXPO_PUBLIC_GOOGLE_AUTH_WEB_ID ?? "",
  enabledApiLogs: false,
  queryVersion: 1,
};
