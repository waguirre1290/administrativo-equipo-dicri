const jwt = require("jsonwebtoken");

function authRequired(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No autorizado" });
  }

  const token = header.substring(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const idRol =
      payload.idRol ||
      payload.IdRol ||
      payload.rol ||
      payload.role ||
      payload.roleId ||
      payload.id_rol ||
      null;

    // MAPEADO CORRECTO según tu tabla
    const rolCodigo =
      payload.rolCodigo ||
      (idRol == 1
        ? "ADMIN"
        : idRol == 2
        ? "TECNICO"
        : idRol == 3
        ? "COORDINADOR"
        : null);

    req.user = {
      idUsuario: payload.idUsuario || payload.IdUsuario,
      nombre: payload.nombre || payload.NombreCompleto,
      idRol,
      rolCodigo,
    };

    next();
  } catch (err) {
    console.error("Error verificando token", err);
    return res.status(401).json({ error: "Token inválido" });
  }
}

function requireRole(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.user || !rolesPermitidos.includes(req.user.rolCodigo)) {
      return res.status(403).json({ error: "Sin permisos" });
    }
    next();
  };
}

module.exports = {
  authRequired,
  requireRole,
};
