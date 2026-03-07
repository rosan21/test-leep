import jwt from "jsonwebtoken";
import { AddressInfo } from "net";
import { Server } from "http";
import { createApp, closeApp } from "@/app";

export interface IntegrationServerContext {
  server: Server;
  baseUrl: string;
}

export const createToken = (roles: string[]) => {
  const payload = {
    id: "test-user-1",
    email: "test@example.com",
    role: roles,
  };

  return jwt.sign(payload, process.env.JWT_PUBLIC_KEY as string, {
    algorithm: "HS256",
    expiresIn: "1h",
  });
};

export const startIntegrationServer = async (): Promise<IntegrationServerContext> => {
  const app = await createApp();
  const server = app.listen(0);

  await new Promise<void>((resolve) => {
    server.once("listening", () => resolve());
  });

  const address = server.address() as AddressInfo;
  return {
    server,
    baseUrl: `http://127.0.0.1:${address.port}`,
  };
};

export const stopIntegrationServer = async (ctx: IntegrationServerContext): Promise<void> => {
  await new Promise<void>((resolve, reject) => {
    ctx.server.close((error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });
  });

  await closeApp();
};
