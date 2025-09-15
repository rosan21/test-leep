interface DatabaseConfig {
  connectionLimit: number;
  host: string;
  user: string;
  password: string;
  database: string;
  port: number;
  acquireTimeout: number;
  connectTimeout: number;
  waitForConnections: boolean;
  queueLimit: number;
}

export const dbConfig: DatabaseConfig = {
  connectionLimit: parseInt(process.env.DB_POOL_SIZE || "50"),
  host: process.env.DATABASE_HOST || "localhost",
  user: process.env.DATABASE_USERNAME || "root",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "myapp",
  port: parseInt(process.env.DATABASE_PORT || "3306"),
  acquireTimeout: parseInt(process.env.DB_ACQUIRE_TIMEOUT || "60000"),
  connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT || "60000"),
  waitForConnections: true,
  queueLimit: parseInt(process.env.DB_QUEUE_LIMIT || "50"),
};
