const dotenv = require("dotenv");
const path = require("path");
const { Pool } = require("pg");

dotenv.config({
  quiet: true,
  path: path.resolve(__dirname, "..", "..", ".env"),
});

const hasDatabaseUrl = !!process.env.DATABASE_URL;

const config = hasDatabaseUrl
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    }
  : {
      host: process.env.POSTGRES_HOST,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
      port: Number(process.env.POSTGRES_PORT || 5432),
    };

const pool = new Pool(config);

module.exports = pool;