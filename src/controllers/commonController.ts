import { pool } from "../database/connect";

export const runQuery = (query: string, params: any[]): Promise<any> => {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        console.error('Error getting connection from pool:', err);
        return reject(err);
      }

      connection.query(query, params, (error, results) => {
        // Always release the connection back to the pool
        connection.release();
        
        if (error) {
          console.error('Database query error:', error);
          return reject(error);
        }
        resolve(results);
      });
    });
  });
};
