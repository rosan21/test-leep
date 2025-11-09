import mysql from "mysql";

// ============================================================================
// CONFIG IMPORTS
// ============================================================================
import { dbConfig } from "@/config";

// ============================================================================
// ERROR HANDLER IMPORTS
// ============================================================================
import { DatabaseErrorHandler } from "@/shared/errors/database.error";

export const pool = mysql.createPool(dbConfig);

pool.on("connection", (connection) => {
  DatabaseErrorHandler.logConnectionEstablished(connection.threadId, {
    operation: "pool_connection",
  });
});

pool.on("error", (err) => {
  DatabaseErrorHandler.handlePoolError(err, {
    operation: "pool_error",
  });

  if (err.code === "PROTOCOL_CONNECTION_LOST") {
    DatabaseErrorHandler.logReconnectionAttempt(err, {
      operation: "connection_lost_recovery",
    });
  }
});
