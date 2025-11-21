// src/pages/ReportesPage.jsx
import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { obtenerReporteExpedientes } from "../api/reportes.api";
import "../styles/reportes.css";

export default function ReportesPage() {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [estado, setEstado] = useState("TODOS");
  const [resumen, setResumen] = useState([]);
  const [detalle, setDetalle] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const estadosOptions = [
    { value: "TODOS", label: "Todos" },
    { value: "REGISTRADO", label: "Registrado" },
    { value: "EN_REVISION", label: "En revisión" },
    { value: "APROBADO", label: "Aprobado" },
    { value: "RECHAZADO", label: "Rechazado" },
  ];

  /** -----------------------------
   * 🕒 FORMATEADOR DE FECHA (Guatemala)
   * ----------------------------- */
  const formatearFecha = (valor) => {
    if (!valor) return "";
    const fecha = new Date(valor);
    if (Number.isNaN(fecha.getTime())) return valor;

    return fecha.toLocaleString("es-GT", {
      timeZone: "America/Guatemala", 
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const procesarRespuesta = (resp) => {
    const raw = resp?.data ?? {};
    const payload = raw.data ?? raw;

    const resumenData = payload.resumen ?? payload.Resumen ?? [];
    const detalleData = payload.detalle ?? payload.Detalle ?? [];

    setResumen(Array.isArray(resumenData) ? resumenData : []);
    setDetalle(Array.isArray(detalleData) ? detalleData : []);
  };

  const cargarReporte = async () => {
    setError("");
    setLoading(true);

    try {
      const resp = await obtenerReporteExpedientes({
        fechaInicio,
        fechaFin,
        estado,
      });

      procesarRespuesta(resp);
    } catch (err) {
      console.error("Error obteniendo reportes:", err);
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Error obteniendo reportes";
      setError(msg);
      setResumen([]);
      setDetalle([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarReporte();
  }, []);

  const handleBuscar = async (e) => {
    e.preventDefault();
    await cargarReporte();
  };

  return (
    <Layout>
      <div className="reportes-page">
        <header className="reportes-header">
          <div>
            <h2>Reportes</h2>
            <p className="reportes-subtitle">
              Consulta el resumen y detalle de expedientes por rango de fechas y estado.
            </p>
          </div>
          {loading && <span className="reportes-pill">Cargando datos…</span>}
        </header>

        {/* Filtros */}
        <section className="reportes-card filtros-card">
          <form onSubmit={handleBuscar} className="filtros-form">
            <div className="filtro-item">
              <label>Fecha inicio</label>
              <input
                type="date"
                value={fechaInicio}
                onChange={(e) => setFechaInicio(e.target.value)}
              />
            </div>

            <div className="filtro-item">
              <label>Fecha fin</label>
              <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
              />
            </div>

            <div className="filtro-item">
              <label>Estado</label>
              <select
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
              >
                {estadosOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filtro-actions">
              <button type="submit" disabled={loading}>
                {loading ? "Buscando..." : "Aplicar filtros"}
              </button>
            </div>
          </form>
        </section>

        {/* Errores */}
        {error && (
          <div className="reportes-alert reportes-alert-error">
            <span>⚠</span>
            <p>{error}</p>
          </div>
        )}

        {/* Contenido */}
        <div className="reportes-grid">
          {/* RESUMEN */}
          <section className="reportes-card">
            <h3>Resumen por estado</h3>

            {resumen.length === 0 ? (
              <p className="empty-text">
                No hay datos para el criterio seleccionado.
              </p>
            ) : (
              <table className="reportes-table">
                <thead>
                  <tr>
                    <th>Estado</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {resumen.map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.EstadoDescripcion ?? row.estadoDescripcion}</td>
                      <td>{row.Total ?? row.cantidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {/* DETALLE */}
          <section className="reportes-card reportes-card-full">
            <div className="card-header-inline">
              <h3>Detalle de expedientes</h3>
              <span className="badge-count">
                {detalle.length} registro{detalle.length === 1 ? "" : "s"}
              </span>
            </div>

            {detalle.length === 0 ? (
              <p className="empty-text">
                No hay expedientes para el criterio seleccionado.
              </p>
            ) : (
              <div className="table-wrapper">
                <table className="reportes-table">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Descripción</th>
                      <th>Estado</th>
                      <th>Fecha registro</th>
                      <th>Fecha aprobación</th>
                      <th>Fecha rechazo</th>
                    </tr>
                  </thead>

                  <tbody>
                    {detalle.map((e) => (
                      <tr key={e.IdExpediente}>
                        <td>{e.CodigoExpediente}</td>
                        <td className="col-descripcion">
                          {e.Descripcion}
                        </td>
                        <td>
                          <span
                            className={`estado-chip estado-${e.EstadoDescripcion}`}
                          >
                            {e.EstadoDescripcion}
                          </span>
                        </td>

                      
                        <td>{formatearFecha(e.FechaRegistro)}</td>
                        <td>{formatearFecha(e.FechaAprobacion)}</td>
                        <td>{formatearFecha(e.FechaRechazo)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}
