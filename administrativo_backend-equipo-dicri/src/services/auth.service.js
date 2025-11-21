const { getConnection, sql } = require("../config/db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.login = async ({ usuario, password }) => {
  const pool = await getConnection();

  // Buscamos al usuario en la tabla Usuarios
  const result = await pool
    .request()
    .input("Usuario", sql.VarChar, usuario)
    .query(`
      SELECT TOP 1
        IdUsuario,
        NombreCompleto,
        Usuario,
        Correo,
        PasswordHash,
        IdRol,
        Activo
      FROM Usuarios
      WHERE Usuario = @Usuario AND Activo = 1
    `);

  if (result.recordset.length === 0) {
    throw new Error("Usuario no encontrado");
  }

  const user = result.recordset[0];

  // Validamos contraseña
  const match = await bcrypt.compare(password, user.PasswordHash);
  if (!match) {
    throw new Error("Credenciales inválidas");
  }

  const payload = {
    idUsuario: user.IdUsuario,
    nombre: user.NombreCompleto,
    idRol: user.IdRol,
  };

  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "8h" }
  );

  return {
    token,
    user: payload,
  };
};
