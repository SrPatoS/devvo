import { Resend } from "resend";
import { environment } from "../../environment.ts";

export const ResendProvider = new Resend(environment.resendApiKey);
