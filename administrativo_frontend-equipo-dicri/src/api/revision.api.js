import api from "./client";

export const obtenerExpedientesEnRevision = () =>
  api.get("/revision");

export const aprobarExpediente = (id) =>
  api.post(`/revision/${id}/aprobar`);

export const rechazarExpediente = (id, motivo) =>
  api.post(`/revision/${id}/rechazar`, { motivo });
