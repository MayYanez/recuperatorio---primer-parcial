import express from "express"
import * as controllers from "../controllers/usuarios.api.controllers.js"
import { validateUsuarios, validateLogin } from "../../middlewares/usuarios.validate.js"

const router = express.Router()

router.get("/", controllers.getUsuarios)
router.post("/", controllers.createUsuario)
router.post("/login", [validateLogin], controllers.login)

router.delete("/:id", controllers.deleteUsuario)
router.put("/:id", controllers.reemplazarUsuario)
router.patch("/:id", controllers.actualizarUsuario)


router.get("/:id/miJardin", controllers.getMiJardin)
router.get("/:id", controllers.getUsuarioById)


router.post("/:idUsuario/miJardin", controllers.agregarPlanta)

export default router