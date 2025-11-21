const { getConnection, sql } = require("../config/db");

exports.getExpedientes = async () => {
  const pool = await getConnection();
  const result = await pool.request().execute("sp_dicri_listar_expedientes");
  return result.recordset;
};

exports.getExpedienteById = async (id) => {
  const pool = await getConnection();
  const request = pool.request();
  request.input("IdExpediente", sql.Int, id);
  const result = await request.execute("sp_dicri_expediente_por_id");
  return result.recordset.length ? result.recordset[0] : null;
};

exports.crearExpediente = async ({ codigo, descripcion, idTecnico }) => {
  const pool = await getConnection();
  const request = pool.request();

  request.input("Codigo", sql.VarChar(50), codigo);
  request.input("Descripcion", sql.VarChar(500), descripcion);
  request.input("IdTecnico", sql.Int, idTecnico);

  const result = await request.execute("sp_dicri_crear_expediente");

  return result.recordset[0];
};

exports.getExpedientesEnRevision = async () => {
  const pool = await getConnection();
  const request = pool.request();

  const result = await request.execute("sp_dicri_listar_expedientes");

  // Filtrar solo los de estado "EN_REVISION" (IdEstado = 2)
  const enRevision = result.recordset.filter(
    (e) => e.Estado === "EN_REVISION" || e.CodigoEstado === "EN_REVISION"
  );

  return enRevision;
};
