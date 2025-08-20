const express = require("express");
const routes = express.Router();
const PersonaController = require("../controllers/PersonaController.js");

routes.get("/", PersonaController.getPersonas);
routes.get("/:id", PersonaController.getPersonaById);
routes.post("/", PersonaController.create);
routes.put("/:id", PersonaController.update);
routes.delete("/:id", PersonaController.delete);

module.exports = routes;
