---------------------------------------
-- ROLES
---------------------------------------
IF NOT EXISTS (SELECT 1 FROM Roles WHERE IdRol = 1)
INSERT INTO Roles (IdRol, Codigo, Descripcion)
VALUES (1, 'ADMIN', 'Administrador');

IF NOT EXISTS (SELECT 1 FROM Roles WHERE IdRol = 2)
INSERT INTO Roles (IdRol, Codigo, Descripcion)
VALUES (2, 'TECNICO', 'Técnico');

IF NOT EXISTS (SELECT 1 FROM Roles WHERE IdRol = 3)
INSERT INTO Roles (IdRol, Codigo, Descripcion)
VALUES (3, 'COORDINADOR', 'Coordinador');


---------------------------------------
-- ESTADOS DE EXPEDIENTE
---------------------------------------
IF NOT EXISTS (SELECT 1 FROM EstadosExpediente WHERE IdEstado = 1)
INSERT INTO EstadosExpediente (IdEstado, CodigoEstado, Descripcion)
VALUES (1, 'REGISTRADO', 'Registrado');

IF NOT EXISTS (SELECT 1 FROM EstadosExpediente WHERE IdEstado = 2)
INSERT INTO EstadosExpediente (IdEstado, CodigoEstado, Descripcion)
VALUES (2, 'EN_REVISION', 'En revisión');

IF NOT EXISTS (SELECT 1 FROM EstadosExpediente WHERE IdEstado = 3)
INSERT INTO EstadosExpediente (IdEstado, CodigoEstado, Descripcion)
VALUES (3, 'APROBADO', 'Aprobado');

IF NOT EXISTS (SELECT 1 FROM EstadosExpediente WHERE IdEstado = 4)
INSERT INTO EstadosExpediente (IdEstado, CodigoEstado, Descripcion)
VALUES (4, 'RECHAZADO', 'Rechazado');


---------------------------------------
-- USUARIOS
---------------------------------------
DECLARE @HASH VARCHAR(200) = '$2a$10$aFqJxYe4keJytPyChHMhf.eXT9PlnFlj.4uUUPGEqBZwGeF/O5L.W'

IF NOT EXISTS (SELECT 1 FROM Usuarios WHERE Usuario = 'admin')
INSERT INTO Usuarios (NombreCompleto, Usuario, Correo, PasswordHash, IdRol, Activo, FechaRegistro)
VALUES ('Administrador DICRI', 'admin', 'admin@dicri.test', @HASH, 1, 1, GETDATE());

IF NOT EXISTS (SELECT 1 FROM Usuarios WHERE Usuario = 'tecnico1')
INSERT INTO Usuarios (NombreCompleto, Usuario, Correo, PasswordHash, IdRol, Activo, FechaRegistro)
VALUES ('Técnico DICRI', 'tecnico1', 'tecnico1@dicri.test', @HASH, 2, 1, GETDATE());

IF NOT EXISTS (SELECT 1 FROM Usuarios WHERE Usuario = 'coord1')
INSERT INTO Usuarios (NombreCompleto, Usuario, Correo, PasswordHash, IdRol, Activo, FechaRegistro)
VALUES ('Coordinador DICRI', 'coord1', 'coord1@dicri.test', @HASH, 3, 1, GETDATE());
