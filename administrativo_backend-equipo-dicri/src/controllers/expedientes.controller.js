const expedientesService = require("../services/expedientes.service");

exports.listarExpedientes = async (req, res) => {
  try {
    const data = await expedientesService.getExpedientes();
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener expedientes" });
  }
};

exports.obtenerExpediente = async (req, res) => {
  const { id } = req.params;

  try {
    const expediente = await expedientesService.getExpedienteById(id);

    if (!expediente) {
      return res.status(404).json({ error: "Expediente no encontrado" });
    }

    return res.json(expediente);
  } catch (err) {
    return res.status(500).json({ error: "Error al obtener expediente" });
  }
};

exports.crearExpediente = async (req, res) => {
  const { codigo, descripcion } = req.body;
  const idTecnico = req.user?.idUsuario || req.user?.id;

  try {
    const data = await expedientesService.crearExpediente({
      codigo,
      descripcion,
      idTecnico,
    });

    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: "Error al crear expediente" });
  }
};

exports.listarExpedientesEnRevision = async (req, res) => {
  try {
    const data = await expedientesService.getExpedientesEnRevision();
    return res.json(data);
  } catch (err) {
    return res
      .status(500)
      .json({ error: "Error al obtener expedientes en revisión" });
  }
};

