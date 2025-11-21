-----------------------------------------
-- CREAR BASE DE DATOS
-----------------------------------------
IF DB_ID('DICRI_ADMIN') IS NULL
BEGIN
    CREATE DATABASE DICRI_ADMIN;
END;
GO

USE DICRI_ADMIN;
GO

-----------------------------------------
-- TABLA: Usuarios
-----------------------------------------
IF OBJECT_ID('Usuarios', 'U') IS NULL
CREATE TABLE Usuarios (
    IdUsuario INT IDENTITY(1,1) PRIMARY KEY,
    NombreCompleto VARCHAR(150),
    Usuario VARCHAR(50) UNIQUE,
    Correo VARCHAR(150),
    PasswordHash VARCHAR(250),
    IdRol INT,
    Activo BIT DEFAULT 1,
    FechaRegistro DATETIME DEFAULT SYSDATETIME()
);
GO

-----------------------------------------
-- TABLA: Roles
-----------------------------------------
IF OBJECT_ID('Roles', 'U') IS NULL
CREATE TABLE Roles (
    IdRol INT IDENTITY(1,1) PRIMARY KEY,
    Nombre VARCHAR(50)
);
GO

INSERT INTO Roles (Nombre)
SELECT 'ADMIN' UNION ALL
SELECT 'TECNICO' UNION ALL
SELECT 'COORDINADOR';
GO

-----------------------------------------
-- TABLA: EstadosExpediente
-----------------------------------------
IF OBJECT_ID('EstadosExpediente', 'U') IS NULL
CREATE TABLE EstadosExpediente (
    IdEstado INT IDENTITY(1,1) PRIMARY KEY,
    CodigoEstado VARCHAR(50),
    Descripcion VARCHAR(100)
);
GO

INSERT INTO EstadosExpediente (CodigoEstado, Descripcion)
VALUES 
('CREADO', 'Expediente creado por técnico'),
('EN_REVISION', 'Pendiente de revisión'),
('APROBADO', 'Expediente aprobado'),
('RECHAZADO', 'Expediente rechazado');
GO

-----------------------------------------
-- TABLA: Expedientes
-----------------------------------------
IF OBJECT_ID('Expedientes', 'U') IS NULL
CREATE TABLE Expedientes (
    IdExpediente INT IDENTITY(1,1) PRIMARY KEY,
    Codigo VARCHAR(50),
    Descripcion VARCHAR(500),
    FechaCreacion DATETIME DEFAULT SYSDATETIME(),
    IdEstado INT FOREIGN KEY REFERENCES EstadosExpediente(IdEstado),
    IdTecnico INT FOREIGN KEY REFERENCES Usuarios(IdUsuario)
);
GO

-----------------------------------------
-- TABLA: Indicios
-----------------------------------------
IF OBJECT_ID('Indicios', 'U') IS NULL
CREATE TABLE Indicios (
    IdIndicio INT IDENTITY(1,1) PRIMARY KEY,
    IdExpediente INT FOREIGN KEY REFERENCES Expedientes(IdExpediente),
    Descripcion VARCHAR(500),
    Color VARCHAR(20),
    Tamano VARCHAR(50),
    Peso VARCHAR(50),
    Ubicacion VARCHAR(150),
    FechaRegistro DATETIME DEFAULT SYSDATETIME()
);
GO

-----------------------------------------
-- TABLA: RevisionExpediente
-----------------------------------------
IF OBJECT_ID('RevisionExpediente', 'U') IS NULL
CREATE TABLE RevisionExpediente (
    IdRevision INT IDENTITY(1,1) PRIMARY KEY,
    IdExpediente INT FOREIGN KEY REFERENCES Expedientes(IdExpediente),
    IdRevisor INT FOREIGN KEY REFERENCES Usuarios(IdUsuario),
    Aprobado BIT,
    MotivoRechazo VARCHAR(500),
    FechaRevision DATETIME DEFAULT SYSDATETIME()
);
GO

-----------------------------------------
-- INSERTAR USUARIOS INICIALES
-----------------------------------------
INSERT INTO Usuarios (NombreCompleto, Usuario, Correo, PasswordHash, IdRol)
VALUES
('Administrador General', 'admin', 'admin@dicri.test', '$2b$10$Q6G/KS/Rx...', 1),
('Técnico Operativo', 'tecnico1', 'tecnico1@dicri.test', '$2b$10$Q6G/KS/Rx...', 2),
('Coordinador de Revisión', 'coord1', 'coord1@dicri.test', '$2b$10$Q6G/KS/Rx...', 3);
GO

-----------------------------------------
-- STORED PROCEDURES DEL SISTEMA
-----------------------------------------

-- Crear expediente
CREATE OR ALTER PROCEDURE sp_dicri_crear_expediente
 @Codigo VARCHAR(50),
 @Descripcion VARCHAR(500),
 @IdTecnico INT
AS
BEGIN
 INSERT INTO Expedientes (Codigo,Descripcion,IdEstado,IdTecnico)
 VALUES (@Codigo,@Descripcion,1,@IdTecnico);

 SELECT * FROM Expedientes WHERE IdExpediente = SCOPE_IDENTITY();
END;
GO

-- Listar expedientes
CREATE OR ALTER PROCEDURE sp_dicri_listar_expedientes
AS
BEGIN
 SELECT E.IdExpediente,E.Codigo,E.Descripcion,E.FechaCreacion,
        EE.CodigoEstado Estado,U.NombreCompleto Tecnico
 FROM Expedientes E
 JOIN EstadosExpediente EE ON E.IdEstado=EE.IdEstado
 JOIN Usuarios U ON E.IdTecnico=U.IdUsuario
 ORDER BY E.FechaCreacion DESC;
END;
GO

-- Obtener expediente por ID
CREATE OR ALTER PROCEDURE sp_dicri_expediente_por_id
 @IdExpediente INT
AS
BEGIN
 SELECT * FROM Expedientes WHERE IdExpediente=@IdExpediente;
END;
GO

-- Insertar indicio
CREATE OR ALTER PROCEDURE sp_dicri_insertar_indicio
 @IdExpediente INT,
 @Descripcion VARCHAR(500),
 @Color VARCHAR(20),
 @Tamano VARCHAR(50),
 @Peso VARCHAR(50),
 @Ubicacion VARCHAR(150)
AS
BEGIN
 INSERT INTO Indicios (IdExpediente,Descripcion,Color,Tamano,Peso,Ubicacion)
 VALUES (@IdExpediente,@Descripcion,@Color,@Tamano,@Peso,@Ubicacion);

 SELECT * FROM Indicios WHERE IdIndicio=SCOPE_IDENTITY();
END;
GO

-- Aprobar expediente
CREATE OR ALTER PROCEDURE sp_dicri_aprobar_expediente
 @IdExpediente INT,
 @IdRevisor INT
AS
BEGIN
 UPDATE Expedientes SET IdEstado = 3 WHERE IdExpediente=@IdExpediente;

 INSERT INTO RevisionExpediente(IdExpediente,IdRevisor,Aprobado,FechaRevision)
 VALUES (@IdExpediente,@IdRevisor,1,SYSDATETIME());
END;
GO

-- Rechazar expediente
CREATE OR ALTER PROCEDURE sp_dicri_rechazar_expediente
 @IdExpediente INT,
 @IdRevisor INT,
 @Motivo VARCHAR(500)
AS
BEGIN
 UPDATE Expedientes SET IdEstado = 4 WHERE IdExpediente=@IdExpediente;

 INSERT INTO RevisionExpediente(IdExpediente,IdRevisor,Aprobado,MotivoRechazo,FechaRevision)
 VALUES (@IdExpediente,@IdRevisor,0,@Motivo,SYSDATETIME());
END;
GO
