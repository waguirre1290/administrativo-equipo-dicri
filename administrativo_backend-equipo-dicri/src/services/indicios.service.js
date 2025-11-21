// src/services/indicios.service.js
const sql = require("mssql");
const dbConfig = require("../db");

/**
 * Crear Indicio
 */
exports.crearIndicio = async ({
  idExpediente,
  descripcion,
  color,
  tamano,
  peso,
  ubicacion,
  idUsuario, // no se usa en el SP, pero viene del controller
}) => {
  if (!idExpediente) throw new Error("idExpediente es requerido");
  if (!descripcion) throw new Error("descripcion es requerida");

  const pool = await sql.connect(dbConfig);

  const result = await pool
    .request()
    .input("IdExpediente", sql.Int, idExpediente)
    .input("Descripcion", sql.VarChar(500), descripcion)
    .input("Color", sql.VarChar(20), color || null)
    .input(
      "Tamano",
      sql.VarChar(50),
      tamano !== undefined && tamano !== null ? String(tamano) : null
    )
    .input(
      "Peso",
      sql.VarChar(50),
      peso !== undefined && peso !== null ? String(peso) : null
    )
    .input("Ubicacion", sql.VarChar(150), ubicacion || null)
    .execute("sp_dicri_insertar_indicio");

  return result.recordset?.[0] || null;
};

/**
 * Listar indicios por expediente
 */
exports.getIndiciosPorExpediente = async (idExpediente) => {
  if (!idExpediente) throw new Error("idExpediente es requerido");

  const pool = await sql.connect(dbConfig);

  const result = await pool
    .request()
    .input("IdExpediente", sql.Int, idExpediente)
    .execute("sp_dicri_indicios_por_expediente");

  return result.recordset;
};
