import express from "express"
import plantasRoute from "./routes/plantas.routes.js"
import PlantasApiRoute from "./api/routes/plantas.api.routes.js"
import UsuariosApiRoute from "./api/routes/usuarios.api.routes.js"
import cors from 'cors'

const app = express();

const corsOptions = {
  origin: ["http://localhost:5173"],
  methods: "GET, POST, PUT, PATCH, DELETE"
}
app.use(cors(corsOptions))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use(plantasRoute)


app.use("/api/plantas", PlantasApiRoute)
app.use("/api/usuarios", UsuariosApiRoute)

app.listen(3333, () => {
  console.log("Servidor escuchando en http://localhost:3333")
})
























// const http = require("http")

// const productos = require("./data/productos")
// const pages = require("./pages/utils")
// import http from "http"

// import express from "express"
// import { readFile } from "node:fs/promises"

// const app = express()

// app.use(express.urlencoded({ "extended": true }))
// app.use(express.json())
// app.use("/home", express.static("public"))

// // app.get("/:nombre", (req, res) => {
// //   console.log("Hola mundo!", req.params)
// //   res.send("Hola!")
// // })
// app.get("/", (req, res) => {
//   console.log("Hola mundo!", req.query)
//   res.send("Hola!" + req.query.key)
// })
// app.post("/", (req, res) => {
//   console.log(req.body)
//   res.send("hola!")
// })






// import productos from "./data/productos.js"
// import { createPage, createProductList } from "./pages/utils.js"

//



// const server = http.createServer(function (request, response) {
//   console.log("Hola mundo!", request.url)
//   switch (request.url) {
//     case "/":
//       response.write(createPage("Home", "Nombre y Apellido"))
//       response.end()
//       break
//     case "/materia":
//       response.write(createPage("Materia", "Esta materia es aplicaciones híbridas"))
//       response.end()
//       break
//     case "/profesor":
//       response.write(createPage("Profesor", "El profesor es Victor Emanuel Villafañe"))
//       response.end()
//       break
//     case "/productos":
//       response.write(createPage("Productos", `<table>
//         <tr>
//           <th>ID</th>
//           <th>Nombre</th>
//           <th>Precio</th>
//         </tr>`))
//       response.write(createProductList(productos))
//       response.write(`</table>`)
//       response.end()
//       break
//     case "/index.html":
//
//       break
//     case "/contacto.html":
//       readFile("public/contacto.html", function (err, data) {
//         if (err) console.error("No se encontró el archivo o no tiene permisos")
//         response.write(data)
//         response.end()
//       })
//       break
//     case "/style.css":
//       readFile("public/style.css", function (err, data) {
//         if (err) console.error("No se encontró el archivo o no tiene permisos")
//         response.write(data)
//         response.end()
//       })
//       break
//     case "/img/ejemplo.png":
//       readFile("public/img/ejemplo.png", function (err, data) {
//         if (err) {
//           console.error("ERROR:", err.message)  // ← Esto te dará más información
//           console.error("No se encontró el archivo o no tiene permisos")
//           response.write(data)
//           response.end()
//           return
//         }
//       })
//       break
//     default:
//       response.write(createPage("404", "Ruta no encontrada"))
//       break
//   }

// })

