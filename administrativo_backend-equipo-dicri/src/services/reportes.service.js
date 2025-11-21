const { getConnection, sql } = require("../config/db");

exports.getReportes = async ({ fechaInicio, fechaFin }) => {
  const pool = await getConnection();
  const request = pool.request();

  request.input("FechaInicio", sql.DateTime2, fechaInicio || null);
  request.input("FechaFin", sql.DateTime2, fechaFin || null);

  const result = await request.execute("sp_dicri_reporte_resumen_estados");

  return result.recordset;
};

exports.getReportesDetalle = async ({ fechaInicio, fechaFin, codigoEstado }) => {
  const pool = await getConnection();
  const request = pool.request();

  request.input("FechaInicio", sql.DateTime2, fechaInicio || null);
  request.input("FechaFin", sql.DateTime2, fechaFin || null);
  request.input("CodigoEstado", sql.Int, codigoEstado || null);

  const result = await request.execute("sp_dicri_reporte_detalle_expedientes");

  return result.recordset;
};
