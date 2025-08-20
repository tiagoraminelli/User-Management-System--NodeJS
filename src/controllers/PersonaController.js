const model = require("../models/Persona.js");

module.exports = {
    getPersonas: async (req, res, next) => {
        try {
            const personas = await model.getPersonas();
            res.status(200).json(personas);
        } catch (err) {
            next(err); // delega al middleware de errores
        }
    },

    getPersonaById: async (req, res, next) => {
        try {
            const persona = await model.getPersonaById(req.params.id);
            res.status(200).json(persona);
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    },

    create: async (req, res, next) => {
        try {
            const result = await model.create(req.body);
            res.status(201).json(result);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    update: async (req, res, next) => {
        try {
            const updated = await model.update(req.params.id, req.body);
            res.status(200).json({ message: "Persona actualizada", data: updated });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    },

    delete: async (req, res, next) => {
        try {
            await model.delete(req.params.id);
            res.status(200).json({ message: `Persona eliminada con ID: ${req.params.id}` });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
};
