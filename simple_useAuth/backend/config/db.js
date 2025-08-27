import mysql from 'mysql2/promise';
import { config } from 'dotenv';

config();

export const pool = mysql.createPool({
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DATABASE: process.env.DATABASE,
    DB_PASSWORD: process.env.DB_PASSWORD,
    dateStrings: true,
    waitForConnections: true,
    connectionLimit: 10
});