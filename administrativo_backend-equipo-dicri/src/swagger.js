// swagger.js
const swaggerJsdoc = require("swagger-jsdoc");

const port = process.env.PORT || 4000;
const serverUrl = process.env.SWAGGER_SERVER_URL || `http://localhost:${port}`;

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API DICRI Administrativo",
      version: "1.0.0",
      description:
        "API para gestión de expedientes, indicios y flujo de revisión de la prueba técnica DICRI.",
    },
    servers: [
      {
        url: serverUrl,
        description: "Servidor principal",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  // Archivos donde va a buscar los comentarios @openapi
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
