const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { dbConnection } = require("./database/config");

// |NOTE Crear el servidor de express
const app = express();

// **Base de datos
dbConnection();

// *Configuración CORS
app.use(cors());

// *Middlewares
// Lectura y parseo del body
app.use(express.json());

// *Rutas
// Auth
app.use("/api/auth", require("./routes/auth"));
// CRUD Eventos
app.use("/api/events", require("./routes/events"));


// Starting the server
app.listen(process.env.PORT, () => {
  console.log("Server running on port 4000");
});
