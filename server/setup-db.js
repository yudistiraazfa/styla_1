require("dotenv").config();

const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

async function run() {
  let connection;

  const host = process.env.MYSQLPUBLICHOST || process.env.MYSQLHOST || process.env.DB_HOST || "localhost";
  const port = process.env.MYSQLPUBLICPORT || process.env.MYSQLPORT || process.env.DB_PORT || 3306;
  const user = process.env.MYSQLUSER || process.env.DB_USER || "root";
  const password = process.env.MYSQLPASSWORD || process.env.DB_PASSWORD;
  const database = process.env.MYSQLDATABASE || process.env.DB_NAME || "styla";

  try {
    connection = await mysql.createConnection({
      host,
      port,
      user,
      password,
      database,
      multipleStatements: true,
    });
    console.log(`Connected to MySQL database "${database}" successfully!`);
    console.log("\n--- Applying schema.sql ---");
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await connection.query(schema);
    console.log("Schema applied successfully!");

    console.log("\n--- Applying seed.sql ---");
    const seed = fs.readFileSync(path.join(__dirname, "seed.sql"), "utf8");
    await connection.query(seed);
    console.log("Seed data applied successfully!");

    const dbName = database;

    const [products] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.PRODUCTS`,
    );

    console.log(`Total products: ${products[0].count}`);

    const [women] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.PRODUCTS WHERE gender='women'`,
    );

    console.log(`Women products: ${women[0].count}`);

    const [men] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.PRODUCTS WHERE gender='men'`,
    );

    console.log(`Men products: ${men[0].count}`);

    const [categories] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.CATEGORIES`,
    );

    console.log(`Categories: ${categories[0].count}`);

    const [images] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.PRODUCTS_IMAGES`,
    );

    console.log(`Product images: ${images[0].count}`);

    const [variants] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.VARIANT`,
    );

    console.log(`Variants: ${variants[0].count}`);

    const [reviews] = await connection.query(
      `SELECT COUNT(*) AS count FROM ${dbName}.REVIEWS`,
    );

    console.log(`Reviews: ${reviews[0].count}`);

    console.log("\n✅ Database setup complete!");
  } catch (error) {
    console.error(error);

    if (error.sql) {
      console.log(error.sql.substring(0, 300));
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

run();
