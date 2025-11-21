// src/routes/revision.routes.js
const express = require("express");
const router = express.Router();

const {
  getRevisiones,
  aprobarExpediente,
  rechazarExpediente,
} = require("../controllers/revision.controller");

const { authRequired, requireRole } = require("../middlewares/auth");

// SOLO COORDINADOR Y ADMIN VEN REVISIONES
router.get(
  "/",
  authRequired,
  requireRole("ADMIN", "COORDINADOR"),
  getRevisiones
);

// APROBAR
router.post(
  "/:id/aprobar",
  authRequired,
  requireRole("ADMIN", "COORDINADOR"),
  aprobarExpediente
);

// RECHAZAR
router.post(
  "/:id/rechazar",
  authRequired,
  requireRole("ADMIN", "COORDINADOR"),
  rechazarExpediente
);

module.exports = router;
