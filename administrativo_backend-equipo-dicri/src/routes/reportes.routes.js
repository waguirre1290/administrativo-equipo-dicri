const express = require("express");
const router = express.Router();
const controller = require("../controllers/reportes.controller");
const { authRequired, requireRole } = require("../middlewares/auth");

router.get(
  "/",
  authRequired,
  requireRole("ADMIN"),
  controller.getReportes
);

router.get(
  "/detalle",
  authRequired,
  requireRole("ADMIN"),
  controller.getReportesDetalle
);

module.exports = router;
