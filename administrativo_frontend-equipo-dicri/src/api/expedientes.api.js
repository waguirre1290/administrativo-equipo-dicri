import api from "./client";

export const obtenerExpedientes = () =>
  api.get("/expedientes");

export const getExpedientesEnRevision = () =>
  api.get("/revision");

export const obtenerExpedientePorId = (id) =>
  api.get(`/expedientes/${id}`);

export const crearExpediente = (payload) =>
  api.post("/expedientes", payload);

export const obtenerIndiciosPorExpediente = (idExpediente) =>
  api.get("/indicios", { params: { idExpediente } });

export const crearIndicio = (payload) =>
  api.post("/indicios", payload);

export const enviarARevision = (id) =>
  api.post(`/revision/${id}/enviar`);

export const aprobarExpediente = (id) =>
  api.post(`/revision/${id}/aprobar`);

export const rechazarExpediente = (id, motivo) =>
  api.post(`/revision/${id}/rechazar`, { motivo });
