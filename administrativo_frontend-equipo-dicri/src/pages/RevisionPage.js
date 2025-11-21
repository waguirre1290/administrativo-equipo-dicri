import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import {
  getExpedientesEnRevision,
  aprobarExpediente,
  rechazarExpediente,
} from "../api/expedientes.api";
import { Link } from "react-router-dom";
import "../styles/revision.css";

export default function RevisionPage() {
  const { user } = useAuth();

  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [accionLoadingId, setAccionLoadingId] = useState(null);
  const [accionError, setAccionError] = useState("");

  const [rechazoId, setRechazoId] = useState(null);
  const [rechazoTexto, setRechazoTexto] = useState("");

  const rolCodigo =
    user?.rolCodigo ||
    (user?.idRol === 1
      ? "ADMIN"
      : user?.idRol === 2
      ? "TECNICO"
      : user?.idRol === 3
      ? "COORDINADOR"
      : null);

  const puedeRevisar =
    rolCodigo === "COORDINADOR" || rolCodigo === "ADMIN";

  // Helper para mostrar fecha/hora legible
  const formatearFecha = (valor) => {
    if (!valor) return "";
    const fecha = new Date(valor);
    if (Number.isNaN(fecha.getTime())) return valor;
    return fecha.toLocaleString("es-GT", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const cargar = async () => {
    setLoading(true);
    setError("");
    setAccionError("");

    try {
      const { data } = await getExpedientesEnRevision();
      const lista = data.data ?? data;
      setExpedientes(lista || []);
    } catch (err) {
      console.error("Error cargando expedientes en revisión:", err);
      setError("Error cargando expedientes en revisión");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleAprobar = async (id) => {
    setAccionError("");
    setAccionLoadingId(id);
    try {
      await aprobarExpediente(id);
      await cargar();
    } catch (err) {
      console.error("Error aprobando expediente:", err);
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Error al aprobar el expediente";
      setAccionError(msg);
    } finally {
      setAccionLoadingId(null);
    }
  };

  const handleConfirmarRechazo = async () => {
    if (!rechazoTexto.trim()) {
      setAccionError("Debe ingresar una justificación para el rechazo.");
      return;
    }

    setAccionLoadingId(rechazoId);

    try {
      await rechazarExpediente(rechazoId, rechazoTexto.trim());
      setRechazoId(null);
      setRechazoTexto("");
      await cargar();
    } catch (err) {
      console.error("Error rechazando expediente:", err);
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Error al rechazar el expediente";
      setAccionError(msg);
    } finally {
      setAccionLoadingId(null);
    }
  };

  return (
    <Layout>
      <div className="rev-container">
        <header className="rev-header">
          <div>
            <h2>Revisión de expedientes</h2>
            <p className="rev-subtitle">
              Gestión de expedientes enviados a revisión.
            </p>
          </div>

          <div className="rev-header-meta">
            <span className="rev-pill">
              Total pendientes: <strong>{expedientes.length}</strong>
            </span>
            {rolCodigo && (
              <span className="rev-role-pill">
                Rol: <strong>{rolCodigo}</strong>
              </span>
            )}
          </div>
        </header>

        {!puedeRevisar && (
          <div className="rev-alert rev-alert-error">
            No tienes permisos para revisar expedientes.
          </div>
        )}

        {puedeRevisar && (
          <>
            {loading && <p className="rev-info">Cargando...</p>}

            {error && !loading && (
              <div className="rev-alert rev-alert-error">{error}</div>
            )}

            {accionError && (
              <div className="rev-alert rev-alert-error">
                {accionError}
              </div>
            )}

            {!loading && expedientes.length === 0 && (
              <p className="rev-info">
                No hay expedientes pendientes de revisión.
              </p>
            )}

            {!loading && expedientes.length > 0 && (
              <div className="rev-card">
                <div className="rev-table-wrapper">
                  <table className="rev-table">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                        <th>Fecha registro</th>
                        <th>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expedientes.map((exp) => (
                        <tr key={exp.IdExpediente}>
                          <td className="rev-col-code">
                            {exp.CodigoExpediente}
                          </td>
                          <td className="rev-col-desc">
                            {exp.Descripcion}
                          </td>
                          <td>
                            <span className="rev-chip rev-chip-revision">
                              {exp.EstadoDescripcion}
                            </span>
                          </td>
                          <td>{formatearFecha(exp.FechaRegistro)}</td>
                          <td className="rev-col-actions">
                            <div className="rev-actions">
                              <Link
                                to={`/expedientes/${exp.IdExpediente}`}
                                className="rev-link-btn"
                              >
                                Ver detalle
                              </Link>

                              <button
                                className="rev-btn-success"
                                disabled={
                                  accionLoadingId === exp.IdExpediente
                                }
                                onClick={() =>
                                  handleAprobar(exp.IdExpediente)
                                }
                              >
                                {accionLoadingId === exp.IdExpediente
                                  ? "Procesando..."
                                  : "Aprobar"}
                              </button>

                              <button
                                className="rev-btn-danger"
                                onClick={() => {
                                  setRechazoId(exp.IdExpediente);
                                  setRechazoTexto("");
                                }}
                              >
                                Rechazar
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {rechazoId && (
              <div className="rev-modal">
                <div className="rev-modal-content">
                  <h3>Rechazar expediente #{rechazoId}</h3>
                  <p className="rev-modal-text">
                    Indique la justificación del rechazo:
                  </p>

                  <textarea
                    className="rev-textarea"
                    rows={3}
                    value={rechazoTexto}
                    onChange={(e) => setRechazoTexto(e.target.value)}
                  />

                  <div className="rev-modal-actions">
                    <button
                      className="rev-btn-danger"
                      disabled={accionLoadingId === rechazoId}
                      onClick={handleConfirmarRechazo}
                    >
                      {accionLoadingId === rechazoId
                        ? "Rechazando…"
                        : "Confirmar rechazo"}
                    </button>

                    <button
                      className="rev-btn-secondary"
                      onClick={() => {
                        setRechazoId(null);
                        setRechazoTexto("");
                        setAccionError("");
                      }}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
