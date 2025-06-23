import dotenv from "dotenv";
import mysql from "mysql";

dotenv.config();

// Create connection pool instead of single connection
export const pool = mysql.createPool({
  connectionLimit: 10, // Adjust based on your needs
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  port: Number(process.env.DATABASE_PORT) || 3306, // Default MySQL port
  acquireTimeout: 60000, // 60 seconds timeout for getting connection
  timeout: 60000, // 60 seconds query timeout
});

// Add error handling for the pool
pool.on('connection', (connection) => {
  console.log('New connection established as id ' + connection.threadId);
});

pool.on('error', (err) => {
  console.error('Database pool error:', err);
  if (err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('Connection lost, attempting to reconnect...');
  }
});

// Test pool connection with better error handling
const connectDB = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        console.error("Error connecting to database pool:", err.stack);
        reject(err);
        return;
      }
      
      console.log("Database pool connected successfully!");
      console.log("Connection ID:", connection.threadId);
      
    });
  });
};

// Graceful shutdown with timeout
const closePool = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    console.log("Closing database pool...");
    
    // Set a timeout for closing the pool
    const timeout = setTimeout(() => {
      console.warn("Force closing database pool due to timeout");
      resolve();
    }, 10000); // 10 second timeout
    
    pool.end((err) => {
      clearTimeout(timeout);
      
      if (err) {
        console.error("Error closing database pool:", err);
        reject(err);
        return;
      }
      
      console.log("Database pool closed gracefully.");
      resolve();
    });
  });
};

// Improved process termination handling
const gracefulShutdown = async (signal: string) => {
  console.log(`Received ${signal}. Starting graceful shutdown...`);
  
  try {
    await closePool();
    console.log("Graceful shutdown completed");
    process.exit(0);
  } catch (error) {
    console.error("Error during graceful shutdown:", error);
    process.exit(1);
  }
};

// Handle process termination
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  gracefulShutdown('uncaughtException');
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  gracefulShutdown('unhandledRejection');
});

export { closePool };
export default connectDB;