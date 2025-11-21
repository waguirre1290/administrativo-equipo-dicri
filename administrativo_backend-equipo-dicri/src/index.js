require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const expedientesRoutes = require("./routes/expedientes.routes");
const indiciosRoutes = require("./routes/indicios.routes");
const revisionRoutes = require("./routes/revision.routes");
const reportesRoutes = require("./routes/reportes.routes");

const app = express();

app.use(
  cors({
    origin: "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type, Authorization",
  })
);

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mensaje: "API DICRI administrativo OK" });
});

app.use("/api/auth", authRoutes);
app.use("/api/expedientes", expedientesRoutes);
app.use("/api/indicios", indiciosRoutes);
app.use("/api/revision", revisionRoutes);
app.use("/api/reportes", reportesRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor API DICRI corriendo en el puerto ${PORT}`);
});
