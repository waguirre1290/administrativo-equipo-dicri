// src/services/revision.service.js
const { getConnection, sql } = require("../config/db");

exports.getRevisiones = async () => {
  const pool = await getConnection();
  const result = await pool.request().execute("sp_dicri_expedientes_en_revision");
  return result.recordset;
};

exports.aprobarExpediente = async (idExpediente, idRevisor) => {
  const pool = await getConnection();
  await pool
    .request()
    .input("IdExpediente", sql.Int, idExpediente)
    .input("IdRevisor", sql.Int, idRevisor)
    .execute("sp_dicri_aprobar_expediente");

  return { ok: true };
};

exports.rechazarExpediente = async (idExpediente, idRevisor, motivo) => {
  const pool = await getConnection();
  await pool
    .request()
    .input("IdExpediente", sql.Int, idExpediente)
    .input("IdRevisor", sql.Int, idRevisor)
    .input("Motivo", sql.VarChar(500), motivo)
    .execute("sp_dicri_rechazar_expediente");

  return { ok: true };
};
