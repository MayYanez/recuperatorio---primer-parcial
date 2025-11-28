import express from "express"
import * as controller from '../controllers/plantas.controller.js'


const route = express.Router();
route.get("/plantas", controller.getPlantas)
route.get("/plantas/nuevo", controller.formularioNuevaPlanta)
route.post("/plantas/nuevo", controller.guardarPlanta)
route.get("/plantas/editar/:id", controller.formularioEditarPlanta)
route.post("/plantas/editar/:id", controller.editarPlanta)
route.get("/plantas/borrar/:id", controller.formularioBorrarPlanta)
route.post("/plantas/borrar/:id", controller.borrarPlanta)
route.get("/plantas/:id", controller.getPlantasById)
export default route