import nodemailer from "nodemailer";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { emailConfig } from "@/config/email";
import { logger } from "@/core/logger/logger.service";
import {
  getReportReadyEmailSubject,
  getReportReadyEmailTemplate,
  getReportReadyEmailText,
} from "@/assets/templates/email/report-email.template";

const transporter = nodemailer.createTransport(emailConfig as SMTPTransport.Options);

// Verify SMTP connection on startup
transporter
  .verify()
  .then(() => {
    logger.info("SMTP connection verified");
  })
  .catch((err) => {
    logger.error("SMTP connection failed", err);
  });

interface ReportEmailData {
  to: string;
  reportType: string;
  fileUrl: string;
  fileName?: string | null;
  schoolName?: string;
  grade?: string;
  section?: string;
}

export async function sendReportEmail(data: ReportEmailData) {
  try {
    const templateParams = {
      reportType: data.reportType,
      fileUrl: data.fileUrl,
      schoolName: data.schoolName,
      grade: data.grade,
      section: data.section,
    };

    const subject = getReportReadyEmailSubject(data.reportType);
    const html = getReportReadyEmailTemplate(templateParams);
    const text = getReportReadyEmailText(templateParams);

    const info = await transporter.sendMail({
      from: emailConfig.from,
      to: data.to,
      subject,
      text,
      html,
    });

    logger.info("Report email sent", { to: data.to, messageId: info.messageId });
  } catch (error) {
    logger.error("Failed to send email", error as any);
    throw error;
  }
}
