import api from "./client";

export const obtenerReporteExpedientes = ({
  fechaInicio,
  fechaFin,
  codigoEstado,
} = {}) =>
  api.get("/reportes", {
    params: {
      fechaInicio: fechaInicio || null,
      fechaFin: fechaFin || null,
      codigoEstado: codigoEstado || null,
    },
  });

export const obtenerDetalleReporte = (filtros = {}) =>
  api.get("/reportes/detalle", {
    params: filtros,
  });
