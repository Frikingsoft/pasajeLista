const express = require("express")
const hbs = require("hbs")
const servidor = express()
const path = require("path")
const util = require('util')
const mysql = require("mysql2")
const PORT = 80

// Middleware para parsear JSON
servidor.use(express.json());
servidor.use(express.urlencoded({ extended: true }));

// Manejo de errores
servidor.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Configuración de la conexión MySQL
const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: ""
})

// Promisificar los métodos de conexión
const connectar = util.promisify(conexion.connect).bind(conexion)
const query = util.promisify(conexion.query).bind(conexion)

// Función para conectar a la base de datos
async function inicializarBaseDeDatos() {
  try {
    await connectar()
    console.log("Conectado a la base de datos MySQL")
  } catch (error) {
    console.error("Error al conectar a MySQL:", error)
  }
}

// Inicializar la base de datos
inicializarBaseDeDatos();

servidor.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

servidor.set("view engine", "hbs");
servidor.use(express.static(path.join(__dirname, "views")));

// Ruta principal
servidor.get("/", async (req, res) => {
    try {
  const estudiantes = await query("SELECT * FROM estudiante ORDER BY nombre")
  res.render("index.hbs",{ estudiantes })
  }
  catch (error) {
     console.error("Error al obtener estudiantes:", error)
  }
})

// Cerrar conexión al terminar
process.on('SIGINT', () => {
  conexion.end();
  process.exit();
})


