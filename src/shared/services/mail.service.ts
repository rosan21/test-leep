import axios from "axios";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { appConfig } from "../../config";

class MailService {
  public static async sendMail({
    to,
    template,
    data,
  }: {
    to: string;
    template: string;
    data: { school_name: string; request: string; url: string };
  }) {
    try {
      await axios.post(`${appConfig.mail_server.url}/messages`, {
        to,
        template,
        data,
      });
    } catch (error) {
      throw new Error(`Error sending email: ${error}`);
    }
  }
}

export { MailService };
