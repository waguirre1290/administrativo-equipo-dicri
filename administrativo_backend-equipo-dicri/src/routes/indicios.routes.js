const express = require("express");
const router = express.Router();
const controller = require("../controllers/indicios.controller");
const { authRequired, requireRole } = require("../middlewares/auth");

router.get(
  "/",
  authRequired,
  requireRole("ADMIN", "COORDINADOR", "TECNICO"),
  controller.getIndiciosPorExpediente
);

router.post(
  "/",
  authRequired,
  requireRole("TECNICO"),
  controller.crearIndicio
);

module.exports = router;
