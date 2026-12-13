import * as nodemailer from "nodemailer";
import { environment } from "../../environment.ts";
import type { IProvider } from "../provider.ts";

export class NodemailerProvider implements IProvider {
  private transporter: nodemailer.Transporter;

  async awake() {}

  async destroy() {}

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: environment.smtpHost,
      port: environment.smtpPort,
      secure: true,
      auth: {
        user: environment.smtpEmail,
        pass: environment.smtpPassword,
      },
      tls: {
        rejectUnauthorized: true,
      },
    });
  }

  async sendEmail(
    to: string,
    subject: string,
    html: string,
    attachments?: { filename: string; content: string | Buffer }[]
  ) {
    return await this.transporter.sendMail({
      from: environment.smtpEmail,
      to,
      subject,
      html,
      attachments,
    });
  }
}
