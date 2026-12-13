import 'dotenv/config';
import mysql from 'mysql2/promise';
export const db=process.env.LOCAL_DEMO ? (await import("./demo.js")).demoDatabase() : mysql.createPool({host:process.env.DB_HOST,user:process.env.DB_USER,password:process.env.DB_PASSWORD,database:process.env.DB_NAME,connectionLimit:10,dateStrings:true});
