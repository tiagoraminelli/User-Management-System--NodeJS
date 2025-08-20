// creamos la conexion con la base
const mysql = require('mysql');

// definimos la constante para conexion
// usamos la funcion createConnection en el objeto mysql
const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gestion'
});

// checamos la conexion
conexion.connect((error) => {
  // si hay un error
  if (error) {
    console.error('No se pudo conectar a la base de datos:', error);
    return;
  }
  console.log('Conectado a la base de datos');
});

module.exports = conexion;