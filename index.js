const express = require("express")
const servidor = express()
const path = require("path")
const util = require('util')
const mysql = require("mysql2")
servidor.listen(80)
servidor.set("view engine" , "hbs")
servidor.use(express.static(path.join(__dirname,"/frontend")))
const conexion = mysql.createConnection({
  host: "localhost",      // Dirección del servidor MySQL
  user: "root",     // Usuario de la base de datos
  password: "Nacional22",// Contraseña
  database: "pasajelista"       // Nombre de la base de datos
})

const connectar = util.promisify(conexion.connect).bind(conexion);
servidor.get("/",(req,res)=>{
    res.render("index.hbs")
})
connectar()
  .then(() => {
    console.log("Conectado a la base de datos MySQL");
  })
  .catch((error) => {
    console.error("Error al conectar a MySQL:", error);
  });
servidor.get("/buscar_estudiante",(req,res)=>{
    res.send("Buscar Estudiante")
})

servidor.get("/estudiantes", async (req, res) => {
  try {
    const resultados = await query("SELECT * FROM estudiantes ORDER BY nombre");
    res.json(resultados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
