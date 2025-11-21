// src/controllers/revision.controller.js
const revisionService = require("../services/revision.service");

exports.getRevisiones = async (req, res) => {
  try {
    const data = await revisionService.getRevisiones();
    res.json(data);
  } catch (err) {
    console.error("getRevisiones ERROR:", err);
    res.status(500).json({ error: "Error al obtener expedientes en revisión" });
  }
};

exports.aprobarExpediente = async (req, res) => {
  try {
    const { id } = req.params;
    const idUsuario = req.user.idUsuario;

    const data = await revisionService.aprobarExpediente(id, idUsuario);
    res.json(data);
  } catch (err) {
    console.error("aprobarExpediente ERROR:", err);
    res.status(500).json({ error: "Error al aprobar expediente" });
  }
};

exports.rechazarExpediente = async (req, res) => {
  try {
    const { id } = req.params;
    const { motivo } = req.body;
    const idUsuario = req.user.idUsuario;

    const data = await revisionService.rechazarExpediente(
      id,
      idUsuario,
      motivo
    );

    res.json(data);
  } catch (err) {
    console.error("rechazarExpediente ERROR:", err);
    res.status(500).json({ error: "Error al rechazar expediente" });
  }
};

