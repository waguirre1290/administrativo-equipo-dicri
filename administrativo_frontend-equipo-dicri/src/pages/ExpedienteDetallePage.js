import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import {
  obtenerExpedientePorId,
  obtenerIndiciosPorExpediente,
  crearIndicio,
  enviarARevision,
  aprobarExpediente,
  rechazarExpediente,
} from "../api/expedientes.api";

export default function ExpedienteDetallePage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [expediente, setExpediente] = useState(null);
  const [indicios, setIndicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formIndicio, setFormIndicio] = useState({
    descripcion: "",
    color: "",
    tamano: "",
    peso: "",
    ubicacion: "",
  });
  const [savingIndicio, setSavingIndicio] = useState(false);
  const [errorIndicio, setErrorIndicio] = useState("");

  const [accionEstadoLoading, setAccionEstadoLoading] = useState(false);
  const [accionEstadoError, setAccionEstadoError] = useState("");

  const [mostrandoRechazo, setMostrandoRechazo] = useState(false);
  const [justificacionRechazo, setJustificacionRechazo] = useState("");

  const rolCodigo =
    user?.rolCodigo ||
    (user?.idRol === 1
      ? "ADMIN"
      : user?.idRol === 2
      ? "TECNICO"
      : user?.idRol === 3
      ? "COORDINADOR"
      : null);

  // Helper para mostrar fechas legibles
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

  const normalizar = (txt) =>
    (txt || "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase();

  const estadoDescripcion = expediente?.EstadoDescripcion || "";
  const estadoNormalizado = normalizar(estadoDescripcion);

  const esEstadoRevision = estadoNormalizado.includes("REVISION");
  const esEstadoFinal =
    estadoNormalizado.includes("APROBADO") ||
    estadoNormalizado.includes("RECHAZADO");

  const expedienteEditable =
    Boolean(expediente) && !esEstadoRevision && !esEstadoFinal;

  const puedeAgregarIndicio =
    user &&
    (rolCodigo === "TECNICO" || rolCodigo === "ADMIN") &&
    expedienteEditable;

  const puedeEnviarRevision =
    user &&
    (rolCodigo === "TECNICO" || rolCodigo === "ADMIN") &&
    expediente &&
    indicios.length > 0 &&
    !esEstadoRevision &&
    !esEstadoFinal;

  const esCoordinador =
    rolCodigo === "COORDINADOR" || rolCodigo === "ADMIN";

  const puedeRevisar =
    esCoordinador && expediente && esEstadoRevision && !esEstadoFinal;

  const cargar = async () => {
    setLoading(true);
    setError("");
    setAccionEstadoError("");

    try {
      const [expResp, indResp] = await Promise.allSettled([
        obtenerExpedientePorId(id),
        obtenerIndiciosPorExpediente(id),
      ]);

      if (expResp.status === "fulfilled") {
        const dataExp = expResp.value.data.data ?? expResp.value.data;
        setExpediente(dataExp);
      } else {
        setError("No se pudo cargar el expediente");
      }

      if (indResp.status === "fulfilled") {
        const dataInd = indResp.value.data.data ?? indResp.value.data;
        setIndicios(dataInd || []);
      }
    } catch (err) {
      setError("Error cargando información");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, [id]);

  const handleChangeIndicio = (e) => {
    const { name, value } = e.target;
    setFormIndicio((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitIndicio = async (e) => {
    e.preventDefault();
    setErrorIndicio("");
    setAccionEstadoError("");

    if (!expedienteEditable) {
      setErrorIndicio(
        "El expediente ya no permite el registro de nuevos indicios."
      );
      return;
    }

    setSavingIndicio(true);

    if (!formIndicio.descripcion.trim()) {
      setErrorIndicio("La descripción es obligatoria");
      setSavingIndicio(false);
      return;
    }

    try {
      await crearIndicio({
        idExpediente: parseInt(id, 10),
        descripcion: formIndicio.descripcion.trim(),
        color: formIndicio.color || null,
        tamano: formIndicio.tamano || null,
        peso: formIndicio.peso ? Number(formIndicio.peso) : null,
        ubicacion: formIndicio.ubicacion || null,
      });

      setFormIndicio({
        descripcion: "",
        color: "",
        tamano: "",
        peso: "",
        ubicacion: "",
      });

      await cargar();
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Error al guardar el indicio";
      setErrorIndicio(msg);
    } finally {
      setSavingIndicio(false);
    }
  };

  const handleEnviarRevision = async () => {
    setAccionEstadoError("");
    setAccionEstadoLoading(true);

    try {
      await enviarARevision(id);
      setMostrandoRechazo(false);
      setJustificacionRechazo("");
      await cargar();
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Error al enviar el expediente a revisión";
      setAccionEstadoError(msg);
    } finally {
      setAccionEstadoLoading(false);
    }
  };

  const handleAprobar = async () => {
    setAccionEstadoError("");
    setAccionEstadoLoading(true);
    try {
      await aprobarExpediente(id);
      setMostrandoRechazo(false);
      setJustificacionRechazo("");
      await cargar();
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Error al aprobar el expediente";
      setAccionEstadoError(msg);
    } finally {
      setAccionEstadoLoading(false);
    }
  };

  const handleRechazar = async () => {
    setAccionEstadoError("");

    if (!justificacionRechazo.trim()) {
      setAccionEstadoError(
        "Debe ingresar una justificación para rechazar el expediente."
      );
      return;
    }

    setAccionEstadoLoading(true);

    try {
      await rechazarExpediente(id, justificacionRechazo.trim());
      setMostrandoRechazo(false);
      setJustificacionRechazo("");
      await cargar();
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        "Error al rechazar el expediente";
      setAccionEstadoError(msg);
    } finally {
      setAccionEstadoLoading(false);
    }
  };

  return (
    <Layout>
      <h2>Detalle de expediente</h2>

      <div style={{ marginBottom: 16 }}>
        <Link to="/expedientes" className="exp-back-btn">
          ← Volver a expedientes
        </Link>
      </div>

      {loading && <p>Cargando...</p>}
      {error && (
        <p style={{ color: "red", marginBottom: 10 }}>{error}</p>
      )}

      {!loading && !error && expediente && (
        <>
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              background: "#f9fafb",
            }}
          >
            <p>
              <strong>Código:</strong> {expediente.CodigoExpediente}
            </p>
            <p>
              <strong>Descripción:</strong> {expediente.Descripcion}
            </p>
            <p>
              <strong>Estado actual:</strong>{" "}
              {expediente.EstadoDescripcion}
            </p>
            <p>
              <strong>Fecha registro:</strong>{" "}
              {formatearFecha(expediente.FechaRegistro)}
            </p>
            {expediente.JustificacionRechazo && (
              <p>
                <strong>Justificación rechazo:</strong>{" "}
                {expediente.JustificacionRechazo}
              </p>
            )}
          </div>

          {accionEstadoError && (
            <p style={{ color: "red", marginBottom: 10 }}>
              {accionEstadoError}
            </p>
          )}

          {puedeEnviarRevision && (
            <div style={{ marginBottom: 16 }}>
              <button
                onClick={handleEnviarRevision}
                disabled={accionEstadoLoading}
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  border: "none",
                  cursor: accionEstadoLoading ? "default" : "pointer",
                  background: "#059669",
                  color: "#f9fafb",
                  fontSize: 14,
                  fontWeight: 600,
                  marginRight: 8,
                }}
              >
                {accionEstadoLoading
                  ? "Enviando a revisión..."
                  : "Finalizar registro y enviar a revisión"}
              </button>
            </div>
          )}

          {puedeRevisar && (
            <div
              style={{
                marginBottom: 16,
                padding: 12,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
                background: "#f3f4f6",
              }}
            >
              <h4 style={{ marginTop: 0, marginBottom: 8 }}>
                Revisión del coordinador
              </h4>
              <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                <button
                  onClick={handleAprobar}
                  disabled={accionEstadoLoading}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    cursor: accionEstadoLoading ? "default" : "pointer",
                    background: "#16a34a",
                    color: "#f9fafb",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {accionEstadoLoading
                    ? "Procesando..."
                    : "Aprobar expediente"}
                </button>
                <button
                  type="button"
                  onClick={() => setMostrandoRechazo((v) => !v)}
                  disabled={accionEstadoLoading}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    cursor: accionEstadoLoading ? "default" : "pointer",
                    background: "#b91c1c",
                    color: "#f9fafb",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {mostrandoRechazo
                    ? "Cancelar rechazo"
                    : "Rechazar expediente"}
                </button>
              </div>

              {mostrandoRechazo && (
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: 13,
                      marginBottom: 4,
                    }}
                  >
                    Justificación de rechazo
                  </label>
                  <textarea
                    rows={3}
                    value={justificacionRechazo}
                    onChange={(e) =>
                      setJustificacionRechazo(e.target.value)
                    }
                    style={{
                      width: "100%",
                      fontSize: 14,
                      padding: 6,
                      borderRadius: 6,
                      border: "1px solid #d1d5db",
                      marginBottom: 8,
                    }}
                  />
                  <button
                    onClick={handleRechazar}
                    disabled={accionEstadoLoading}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 999,
                      border: "none",
                      cursor: accionEstadoLoading ? "default" : "pointer",
                      background: "#b91c1c",
                      color: "#f9fafb",
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    {accionEstadoLoading
                      ? "Rechazando..."
                      : "Confirmar rechazo"}
                  </button>
                </div>
              )}
            </div>
          )}

          <h3>Indicios</h3>

          {indicios.length === 0 ? (
            <p>No hay indicios registrados.</p>
          ) : (
            <table
              border="1"
              cellPadding="5"
              cellSpacing="0"
              width="100%"
              style={{ marginBottom: 20 }}
            >
              <thead>
                <tr>
                  <th>Descripción</th>
                  <th>Color</th>
                  <th>Tamaño</th>
                  <th>Peso</th>
                  <th>Ubicación</th>
                  <th>Fecha registro</th>
                </tr>
              </thead>
              <tbody>
                {indicios.map((ind) => (
                  <tr key={ind.IdIndicio}>
                    <td>{ind.Descripcion}</td>
                    <td>{ind.Color}</td>
                    <td>{ind.Tamano}</td>
                    <td>{ind.Peso}</td>
                    <td>{ind.Ubicacion}</td>
                    <td>{formatearFecha(ind.FechaRegistro)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {puedeAgregarIndicio && (
            <div
              style={{
                marginTop: 10,
                padding: 14,
                borderRadius: 8,
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 style={{ marginTop: 0, marginBottom: 10 }}>
                Agregar indicio
              </h4>

              {errorIndicio && (
                <p style={{ color: "red", marginBottom: 8 }}>
                  {errorIndicio}
                </p>
              )}

              <form onSubmit={handleSubmitIndicio}>
                <div style={{ marginBottom: 8 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 13,
                      marginBottom: 2,
                    }}
                  >
                    Descripción
                  </label>
                  <textarea
                    name="descripcion"
                    value={formIndicio.descripcion}
                    onChange={handleChangeIndicio}
                    rows={3}
                    style={{
                      width: "100%",
                      fontSize: 14,
                      padding: 6,
                      borderRadius: 6,
                      border: "1px solid #d1d5db",
                    }}
                    required
                  />
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        marginBottom: 2,
                      }}
                    >
                      Color
                    </label>
                    <input
                      name="color"
                      value={formIndicio.color}
                      onChange={handleChangeIndicio}
                      style={{
                        width: "100%",
                        fontSize: 14,
                        padding: 6,
                        borderRadius: 6,
                        border: "1px solid #d1d5db",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        marginBottom: 2,
                      }}
                    >
                      Tamaño
                    </label>
                    <input
                      name="tamano"
                      value={formIndicio.tamano}
                      onChange={handleChangeIndicio}
                      style={{
                        width: "100%",
                        fontSize: 14,
                        padding: 6,
                        borderRadius: 6,
                        border: "1px solid #d1d5db",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 13,
                        marginBottom: 2,
                      }}
                    >
                      Peso
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      name="peso"
                      value={formIndicio.peso}
                      onChange={handleChangeIndicio}
                      style={{
                        width: "100%",
                        fontSize: 14,
                        padding: 6,
                        borderRadius: 6,
                        border: "1px solid #d1d5db",
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 10 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 13,
                      marginBottom: 2,
                    }}
                  >
                    Ubicación
                  </label>
                  <input
                    name="ubicacion"
                    value={formIndicio.ubicacion}
                    onChange={handleChangeIndicio}
                    style={{
                      width: "100%",
                      fontSize: 14,
                      padding: 6,
                      borderRadius: 6,
                      border: "1px solid #d1d5db",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingIndicio}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: "none",
                    cursor: savingIndicio ? "default" : "pointer",
                    background: "#111827",
                    color: "#f9fafb",
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  {savingIndicio ? "Guardando..." : "Guardar indicio"}
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </Layout>
  );
}
