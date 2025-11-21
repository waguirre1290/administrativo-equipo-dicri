import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getRolCodigo = () => {
    if (user?.rolCodigo) return user.rolCodigo;
    if (user?.idRol === 1) return "ADMIN";
    if (user?.idRol === 2) return "TECNICO";
    if (user?.idRol === 3) return "COORDINADOR";
    return "";
  };

  const rolCodigo = getRolCodigo();

  const navItems = [
    { to: "/expedientes", label: "Expedientes" },
    { to: "/revision", label: "Revisión" },
    { to: "/reportes", label: "Reportes" },
  ];

  const isActive = (path) => location.pathname.startsWith(path);

  const userName = user?.nombreCompleto || user?.nombre || "Usuario";

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily:
          "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        background: "#f3f4f6",
      }}
    >
      <aside
        style={{
          width: 240,
          background: "linear-gradient(180deg,#020617,#0f172a)",
          color: "#e5e7eb",
          padding: 16,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ marginBottom: 24, display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "999px",
              background: "#facc15",
              color: "#111827",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              marginRight: 10,
              fontSize: 16,
            }}
          >
            D
          </div>
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 0.4,
              }}
            >
              DICRI Admin
            </div>
            <div
              style={{
                fontSize: 11,
                color: "#9ca3af",
                marginTop: 2,
              }}
            >
              Panel administrativo
            </div>
          </div>
        </div>

        <nav>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {navItems.map((item) => (
              <li key={item.to} style={{ marginBottom: 4 }}>
                <Link
                  to={item.to}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 10px",
                    borderRadius: 8,
                    textDecoration: "none",
                    fontSize: 14,
                    color: isActive(item.to) ? "#f9fafb" : "#e5e7eb",
                    backgroundColor: isActive(item.to)
                      ? "rgba(55,65,81,0.85)"
                      : "transparent",
                    transition: "background-color 120ms ease, color 120ms ease",
                  }}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ marginTop: "auto", fontSize: 11, color: "#6b7280" }}>
          <div style={{ height: 1, background: "#1f2937", margin: "12px 0" }} />
          <div>MA. ING. WILMER AGUIRRE</div>
        </div>
      </aside>

      <main
        style={{
          flex: 1,
          padding: 20,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div>
            {/* espacio para breadcrumbs o título si luego quieres */}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {user && (
              <>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#111827",
                    }}
                  >
                    {userName}
                  </span>
                  {rolCodigo && (
                    <span
                      style={{
                        marginTop: 2,
                        fontSize: 11,
                        padding: "2px 8px",
                        borderRadius: 999,
                        background: "#e5e7eb",
                        color: "#374151",
                        textTransform: "uppercase",
                        letterSpacing: 0.6,
                      }}
                    >
                      {rolCodigo}
                    </span>
                  )}
                </div>
                <button
                  onClick={logout}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: "none",
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                    background: "#111827",
                    color: "#f9fafb",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span>Salir</span>
                </button>
              </>
            )}
          </div>
        </header>

        <div
          style={{
            flex: 1,
            background: "#ffffff",
            borderRadius: 12,
            padding: 16,
            boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
}
