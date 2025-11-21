import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(usuario, password);
      const token = result?.token;
      if (token) {
        localStorage.setItem("token", token);
      }
      navigate("/");
    } catch (err) {
      const msg = err?.response?.data?.message || "Credenciales incorrectas";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #111827 0%, #1f2937 40%, #0f172a 100%)",
        padding: "16px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI'",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "380px",
          background: "#ffffff",
          borderRadius: "16px",
          padding: "28px 32px 32px",
          boxShadow: "0 18px 45px rgba(15,23,42,0.35)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 999,
              background: "#111827",
              color: "#f9fafb",
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 10,
            }}
          >
            D
          </div>
          <h1
            style={{
              fontSize: "1.4rem",
              margin: 0,
              color: "#111827",
              fontWeight: 700,
            }}
          >
            Ingreso DICRI
          </h1>
          <p
            style={{
              marginTop: 6,
              marginBottom: 0,
              fontSize: 13,
              color: "#6b7280",
            }}
          >
            Accede con tus credenciales asignadas
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 500,
                color: "#374151",
                marginBottom: 4,
              }}
            >
              Usuario
            </label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
              autoComplete="username"
              style={{
                width: "100%",
                padding: "9px 10px",
                borderRadius: 8,
                border: "1px solid #d1d5db",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: 10 }}>
            <label
              style={{
                display: "block",
                fontSize: 13,
                fontWeight: 500,
                color: "#374151",
                marginBottom: 4,
              }}
            >
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              style={{
                width: "100%",
                padding: "9px 10px",
                borderRadius: 8,
                border: "1px solid #d1d5db",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>

          {error && (
            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: 13,
                borderRadius: 8,
                padding: "8px 10px",
                marginBottom: 12,
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "9px 0",
              borderRadius: 999,
              border: "none",
              fontWeight: 600,
              fontSize: 14,
              cursor: loading ? "default" : "pointer",
              background: loading
                ? "linear-gradient(135deg,#9ca3af,#6b7280)"
                : "linear-gradient(135deg,#111827,#1f2937)",
              color: "#f9fafb",
              transition: "transform 120ms ease, box-shadow 120ms ease",
              boxShadow: loading
                ? "0 0 0 rgba(0,0,0,0)"
                : "0 10px 22px rgba(15,23,42,0.45)",
            }}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}
