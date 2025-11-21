const sql = require("mssql");

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  options: {
    encrypt: false,
    trustServerCertificate: true
  },
  pool: {
    min: 1,
    max: 10,
    idleTimeoutMillis: 30000
  }
};

async function getConnection() {
  let retries = 10;
  while (retries) {
    try {
      return await sql.connect(config);
    } catch (err) {
      retries--;
      console.log(`DB no lista, reintentando... (${retries})`);
      await new Promise(res => setTimeout(res, 3000));
    }
  }
  throw new Error("No se pudo conectar a SQL");
}

module.exports = { getConnection, sql };
