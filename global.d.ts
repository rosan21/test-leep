import { RequestUser } from "./src/shared/types";

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      DATABASE_HOST: string;
      DATABASE_PORT: string;
      DATABASE_USERNAME: string;
      DATABASE_PASSWORD: string;
      DATABASE_NAME: string;
    }
  }
}

// Extend Express Request interface
declare module "express-serve-static-core" {
  interface Request {
    user?: RequestUser;
    ip?: string;
    pending?: boolean; // Indicates if the request is pending approval
  }
}

export {};
