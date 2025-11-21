import api from "./client";

export const login = (usuario, password) =>
  api.post("/auth/login", { usuario, password });
