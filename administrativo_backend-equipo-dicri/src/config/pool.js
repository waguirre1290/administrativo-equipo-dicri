const sql = require("mssql");
const dbConfig = require("./db");

let pool;

async function getPool() {
  if (!pool) {
    pool = await sql.connect(dbConfig);
  }
  return pool;
}

module.exports = { sql, getPool };
