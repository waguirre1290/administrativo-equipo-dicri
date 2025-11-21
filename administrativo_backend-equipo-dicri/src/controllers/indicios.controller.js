const indiciosService = require("../services/indicios.service");

exports.crearIndicio = async (req, res) => {
  try {
    const idUsuario = req.user.idUsuario; // viene del JWT (authRequired)

    const {
      idExpediente,
      descripcion,
      color,
      tamano,
      peso,
      ubicacion,
    } = req.body;

    const data = await indiciosService.crearIndicio({
      idExpediente,
      descripcion,
      color,
      tamano,
      peso,
      ubicacion,
      idUsuario, // <- técnico que registra
    });

    return res.json({ ok: true, data });
  } catch (err) {
    console.error("crearIndicio ERROR:", err);
    return res
      .status(400)
      .json({ error: err.message || "Error al guardar indicio" });
  }
};

exports.getIndiciosPorExpediente = async (req, res) => {
  const { idExpediente } = req.query;

  try {
    const data = await indiciosService.getIndiciosPorExpediente(idExpediente);
    return res.json(data);
  } catch (err) {
    console.error("getIndiciosPorExpediente ERROR:", err);
    return res.status(500).json({ error: "Error al obtener indicios" });
  }
};
