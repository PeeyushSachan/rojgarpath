import mysql from 'mysql2/promise';

import { config } from '../config.js';

export const dbPool = mysql.createPool({
  host: config.db.host,
  port: config.db.port,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  connectionLimit: config.db.connectionLimit,
  waitForConnections: true,
  charset: 'utf8mb4',
  multipleStatements: false,
});

export async function testDatabaseConnection() {
  try {
    const [rows] = await dbPool.query('SELECT 1 AS ok');
    return rows[0]?.ok === 1;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return false;
  }
}
