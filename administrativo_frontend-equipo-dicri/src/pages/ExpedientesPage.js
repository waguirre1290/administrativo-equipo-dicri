// src/pages/ExpedientesPage.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import {
  obtenerExpedientes,
  crearExpediente,
} from "../api/expedientes.api";
import "../styles/expedientes.css";

export default function ExpedientesPage() {
  const { user } = useAuth();

  const [expedientes, setExpedientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    codigoExpediente: "",
    descripcion: "",
  });
  const [saving, setSaving] = useState(false);
  const [errorForm, setErrorForm] = useState("");

  const rolCodigo =
    user?.rolCodigo ||
    (user?.idRol === 1
      ? "ADMIN"
      : user?.idRol === 2
      ? "TECNICO"
      : user?.idRol === 3
      ? "COORDINADOR"
      : null);

  const puedeRegistrar =
    rolCodigo === "TECNICO" || rolCodigo === "ADMIN";

  const cargar = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await obtenerExpedientes();
      const lista = data.data ?? data;
      setExpedientes(lista || []);
    } catch (err) {
      console.error("Error cargando expedientes:", err);
      setError("Error cargando expedientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorForm("");

    if (!form.codigoExpediente.trim()) {
      setErrorForm("El código del expediente es obligatorio");
      return;
    }

    try {
      setSaving(true);

      await crearExpediente({
        codigoExpediente: form.codigoExpediente.trim(),
        descripcion: form.descripcion.trim() || null,
      });

      setForm({ codigoExpediente: "", descripcion: "" });
      await cargar();
    } catch (err) {
      console.error("Error creando expediente:", err);
      const msg =
        err?.response?.data?.error || "Error al registrar el expediente";
      setErrorForm(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="exp-page">
        <header className="exp-header">
          <div>
            <h2>Expedientes</h2>
            <p className="exp-subtitle">
              Gestiona los expedientes registrados en el sistema.
            </p>
          </div>

          <div className="exp-header-meta">
            <span className="exp-pill">
              Total: <strong>{expedientes.length}</strong>
            </span>
            {rolCodigo && (
              <span className="exp-role-pill">
                Rol: <strong>{rolCodigo}</strong>
              </span>
            )}
          </div>
        </header>

        {/* Si NO puede registrar → mensaje informativo */}
        {!puedeRegistrar && (
          <div className="exp-alert exp-alert-info">
            Los coordinadores pueden ver todos los expedientes, pero no pueden crear nuevos.
          </div>
        )}

        {/* Grid con ancho dinámico */}
        <div className={`exp-grid ${!puedeRegistrar ? "exp-grid-full" : ""}`}>
          
          {/* Formulario solo si puede registrar */}
          {puedeRegistrar && (
            <section className="exp-card exp-card-form">
              <h3>Nuevos expedientes</h3>
              <p className="exp-card-text">
                Crea un expediente con código único y una breve descripción.
              </p>

              {errorForm && (
                <div className="exp-alert exp-alert-error">{errorForm}</div>
              )}

              <form onSubmit={handleSubmit} className="exp-form">
                <div className="exp-field">
                  <label>Código del expediente</label>
                  <input
                    name="codigoExpediente"
                    value={form.codigoExpediente}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="exp-field">
                  <label>Descripción</label>
                  <textarea
                    name="descripcion"
                    value={form.descripcion}
                    onChange={handleChange}
                    rows={3}
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="exp-btn-primary"
                >
                  {saving ? "Guardando..." : "Guardar expediente"}
                </button>
              </form>
            </section>
          )}

          {/* Tabla SIEMPRE al ancho completo */}
          <section className="exp-card exp-card-table">
            <div className="exp-card-header">
              <h3>Listado de expedientes</h3>
            </div>

            {loading && <p className="exp-info">Cargando...</p>}

            {error && !loading && (
              <div className="exp-alert exp-alert-error">{error}</div>
            )}

            {!loading && !error && (
              <div className="exp-table-wrapper">
                <table className="exp-table">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Descripción</th>
                      <th>Estado</th>
                      <th>Fecha registro</th>
                      <th></th>
                    </tr>
                  </thead>

                  <tbody>
                    {expedientes.map((exp) => (
                      <tr key={exp.IdExpediente}>
                        <td className="exp-col-code">{exp.CodigoExpediente}</td>
                        <td className="exp-col-desc">{exp.Descripcion}</td>
                        <td>
                          <span className={`exp-chip exp-chip-${exp.EstadoDescripcion}`}>
                            {exp.EstadoDescripcion}
                          </span>
                        </td>
                        <td>{exp.FechaRegistro}</td>
                        <td className="exp-col-actions">
                          <Link
                            to={`/expedientes/${exp.IdExpediente}`}
                            className="exp-link-btn"
                          >
                            Ver detalle
                          </Link>
                        </td>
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
