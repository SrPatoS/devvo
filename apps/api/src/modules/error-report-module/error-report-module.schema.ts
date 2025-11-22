import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const errorReportModuleSchema: SchemaDefinition = {
  errorMessage: { type: String, required: true },
  errorStack: { type: String, required: false },
  deviceInfo: { type: String, required: false },
  appVersion: { type: String, required: false },
  userId: { type: String, required: false, index: true },
  route: { type: String, required: false }, // Screen where error occurred
  timestamp: { type: Date, required: true, default: Date.now },
  processed: { type: Boolean, required: true, default: false },
};

export type ErrorReportModule = {
  errorMessage: string;
  errorStack?: string;
  deviceInfo?: string;
  appVersion?: string;
  userId?: string;
  route?: string;
  timestamp: Date;
  processed: boolean;
};

export const ErrorReportModuleModel = applicationModel<ErrorReportModule>(
  "error-report",
  errorReportModuleSchema
);
