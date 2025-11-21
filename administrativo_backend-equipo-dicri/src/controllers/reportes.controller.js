const reportesService = require("../services/reportes.service");

exports.getReportes = async (req, res) => {
  const { fechaInicio, fechaFin } = req.query;

  try {
    const data = await reportesService.getReportes({
      fechaInicio,
      fechaFin,
    });
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener reportes" });
  }
};

exports.getReportesDetalle = async (req, res) => {
  const { fechaInicio, fechaFin, codigoEstado } = req.query;

  try {
    const data = await reportesService.getReportesDetalle({
      fechaInicio,
      fechaFin,
      codigoEstado,
    });
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener detalle" });
  }
};
