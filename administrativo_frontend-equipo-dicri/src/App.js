import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import ExpedientesPage from "./pages/ExpedientesPage";
import ExpedienteDetallePage from "./pages/ExpedienteDetallePage";
import RevisionPage from "./pages/RevisionPage";
import ReportesPage from "./pages/ReportesPage";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Página principal → Reportes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ReportesPage />
            </ProtectedRoute>
          }
        />

        {/* Login público */}
        <Route path="/login" element={<LoginPage />} />

        {/* Reportes (ruta explícita) */}
        <Route
          path="/reportes"
          element={
            <ProtectedRoute>
              <ReportesPage />
            </ProtectedRoute>
          }
        />

        {/* Expedientes */}
        <Route
          path="/expedientes"
          element={
            <ProtectedRoute>
              <ExpedientesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/expedientes/:id"
          element={
            <ProtectedRoute>
              <ExpedienteDetallePage />
            </ProtectedRoute>
          }
        />

        {/* Revisión */}
        <Route
          path="/revision"
          element={
            <ProtectedRoute>
              <RevisionPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback → siempre manda a / */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
