import api from "./client";

export const obtenerIndiciosPorExpediente = (idExpediente) =>
  api.get("/indicios", { params: { idExpediente } });


export const crearIndicio = (payload) => api.post("/indicios", payload);
