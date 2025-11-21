const express = require("express");
const router = express.Router();

const controller = require("../controllers/expedientes.controller");
const { authRequired, requireRole } = require("../middlewares/auth");

router.get(
  "/",
  authRequired,
  requireRole("ADMIN", "COORDINADOR", "TECNICO"),
  controller.listarExpedientes
);

router.get(
  "/:id",
  authRequired,
  requireRole("ADMIN", "COORDINADOR", "TECNICO"),
  controller.obtenerExpediente
);

router.post(
  "/",
  authRequired,
  requireRole("TECNICO"),
  controller.crearExpediente
);

module.exports = router;
