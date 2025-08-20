const DataBase = require("../config/DataBase.js");

class Persona {

    static getPersonas() {
        return new Promise((resolve, reject) => {
            const stmt = "SELECT * FROM persona WHERE status = TRUE";
            DataBase.query(stmt, (err, results) => {
                if (err) return reject(err);
                resolve(results);
            });
        });
    }

    static getPersonaById(id) {
        return new Promise((resolve, reject) => {
            // el id es obligatorio
            if (!id) return reject(new Error("El ID es obligatorio"));
            // buscamos la persona

            const stmt = "SELECT * FROM persona WHERE id = ? AND status = TRUE";
            // llamamos a la base de datos
            DataBase.query(stmt, [id], (errores, results) => {
               // manejo de errores
                if (errores) return reject(errores);
                // si no encontramos resultados
                if (results.length === 0) return reject(new Error("Persona no encontrada"));
                // devolvemos la persona encontrada
                resolve(results[0]);
            });
        });
    }

    static create(data) {
      // creamos la promesa
        return new Promise((resolve, reject) => {
            // extraemos los campos
            const { nombre, apellidos, telefono, email } = data;

            // validamos los campos
            if (!nombre || !apellidos) {
                return reject(new Error("Nombre y apellidos son obligatorios"));
            }
            if (nombre && typeof nombre !== "string") {
                return reject(new Error("Nombre debe ser una cadena"));
            }
            if (apellidos && typeof apellidos !== "string") {
                return reject(new Error("Apellidos debe ser una cadena"));
            }
            if (telefono && !/^\d{10}$/.test(telefono)) {
                return reject(new Error("Teléfono no es válido"));
            }
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return reject(new Error("Email no es válido"));
            }
            // insertamos en la base de datos

            const stmt = "INSERT INTO persona (nombre, apellidos, telefono, email, created_at, updated_at, status) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, TRUE)";
            DataBase.query(stmt, [nombre, apellidos, telefono || null, email || null], (err, result) => {
                if (err) return reject(err);
                resolve({ id: result.insertId, nombre, apellidos, telefono, email });
            });
        });
    }

    static update(id, data) {
        return new Promise(async (resolve, reject) => {
            if (!id) return reject(new Error("El ID es obligatorio"));

            const { nombre, apellidos, telefono, email } = data;
            if (!nombre && !apellidos && !telefono && !email) {
                return reject(new Error("Debe enviar al menos un campo para actualizar"));
            }
            if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                return reject(new Error("Email no es válido"));
            }

            try {
                const personaActual = await this.getPersonaById(id);

                const nuevosDatos = {
                    nombre: nombre || personaActual.nombre,
                    apellidos: apellidos || personaActual.apellidos,
                    telefono: telefono !== undefined ? telefono : personaActual.telefono,
                    email: email !== undefined ? email : personaActual.email,
                };

                const stmt = "UPDATE persona SET nombre=?, apellidos=?, telefono=?, email=?, updated_at=CURRENT_TIMESTAMP WHERE id=?";
                DataBase.query(
                    stmt,
                    [nuevosDatos.nombre, nuevosDatos.apellidos, nuevosDatos.telefono, nuevosDatos.email, id],
                    (err, result) => {
                        if (err) return reject(err);
                        resolve({ id, ...nuevosDatos });
                    }
                );
            } catch (err) {
                reject(err);
            }
        });
    }

static delete(id) {
    return new Promise((resolve, reject) => {
        if (!id) return reject(new Error("El ID es obligatorio"));

        const stmt = "UPDATE persona SET status = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
        DataBase.query(stmt, [id], (err, result) => {
            if (err) return reject(err);
            if (result.affectedRows === 0) return reject(new Error("Persona no encontrada"));
            resolve({ message: `Persona con ID ${id} eliminada (soft delete)` });
        });
    });
}



} // fin de la clase

module.exports = Persona;
