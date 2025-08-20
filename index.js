// llamamos los archivos

const express = require("express");
const bodyParser = require("body-parser");
const PersonaRoutes = require("./src/routes/PersonaRoutes.js");

// creamos la configuracion
const app = express();
const port = 3000;

// usamos body parse
app.use(bodyParser.json());

// Rutas
app.use("/api/persona", PersonaRoutes);

// iniciamos el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});