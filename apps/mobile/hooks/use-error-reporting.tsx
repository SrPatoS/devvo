import api from "@/libs/axios";
import * as Device from "expo-device";
import Constants from "expo-constants";

interface ErrorReportData {
  errorMessage: string;
  errorStack?: string;
  route?: string;
  userId?: string;
}

export async function reportError(data: ErrorReportData) {
  try {
    const deviceInfo = {
      brand: Device.brand,
      manufacturer: Device.manufacturer,
      modelName: Device.modelName,
      osName: Device.osName,
      osVersion: Device.osVersion,
      platformApiLevel: Device.platformApiLevel,
      deviceYearClass: Device.deviceYearClass,
    };

    const appVersion = Constants.expoConfig?.version || "unknown";

    await api.post("/error-report", {
      errorMessage: data.errorMessage,
      errorStack: data.errorStack,
      deviceInfo: JSON.stringify(deviceInfo),
      appVersion,
      userId: data.userId,
      route: data.route,
    });

    return { success: true };
  } catch (error) {
    console.error("Failed to report error:", error);
    return { success: false };
  }
}

export function useErrorReporting() {
  return { reportError };
}
