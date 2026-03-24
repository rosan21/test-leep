import { emailConfig } from "@/config/email";
import { logger } from "@/core/logger/logger.service";

const EMAIL_ENDPOINT = emailConfig.endpoint;

interface ReportEmailData {
  to: string;
  subject: string;
  message: string;
}

export async function sendReportEmail(data: ReportEmailData) {
  try {
    const response = await fetch(EMAIL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": emailConfig.apiKey,
      },
      body: JSON.stringify({
        to: data.to,
        subject: data.subject,
        message: data.message,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Email API responded with ${response.status}: ${errorText}`);
    }

    logger.info("Report email sent", { to: data.to });
  } catch (error) {
    logger.error("Failed to send email", error as any);
    throw error;
  }
}
