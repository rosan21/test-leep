import mysql from "mysql2/promise";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { dbConfig } from "@/config";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";

export const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: dbConfig.connectionLimit,
  queueLimit: dbConfig.queueLimit,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

// Pool event listeners (using underlying Pool events)
(pool as any).on?.("connection", (connection: any) => {
  DatabaseErrorHandler.logConnectionEstablished(connection.threadId, {
    operation: "pool_connection",
  });
});

(pool as any).on?.("error", (err: any) => {
  DatabaseErrorHandler.handlePoolError(err, {
    operation: "pool_error",
  });

  if (err.code === "PROTOCOL_CONNECTION_LOST") {
    DatabaseErrorHandler.logReconnectionAttempt(err, {
      operation: "connection_lost_recovery",
    });
  }
});
