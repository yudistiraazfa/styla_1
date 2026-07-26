const mysql = require("mysql2/promise");
const dotenv = require("dotenv");

dotenv.config();

const dbConfig = process.env.MYSQL_URL || process.env.DATABASE_URL
  ? process.env.MYSQL_URL || process.env.DATABASE_URL
  : {
      host: process.env.MYSQLHOST || process.env.DB_HOST || "localhost",
      port: process.env.MYSQLPORT || process.env.DB_PORT || 3306,
      user: process.env.MYSQLUSER || process.env.DB_USER || "root",
      password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD,
      database: process.env.MYSQLDATABASE || process.env.DB_NAME || "styla",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    };

const pool = mysql.createPool(dbConfig);

module.exports = pool;
