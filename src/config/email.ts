interface EmailConfig {
  endpoint: string;
  apiKey: string;
}

export const emailConfig: EmailConfig = {
  endpoint: process.env.EMAIL_API_ENDPOINT || "http://localhost:3000/api/v1/email/send",
  apiKey: process.env.EMAIL_API_KEY || "default-api-key",
};
