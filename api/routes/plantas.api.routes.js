import express from "express"
import * as controllers from "../controllers/plantas.api.controllers.js"
import { validateId, validatePlanta } from "../../middlewares/planta.validate.js"
import { validateToken } from "../../middlewares/token.validate.js"

const router = express.Router()

router.get("/", controllers.getPlantas)
router.get("/:id", [validateToken, validateId], controllers.getPlantasById)
router.post("/", [validatePlanta, validateToken], controllers.createPlant)
router.delete("/:id", [validateToken, validateId], controllers.deletePlant)
router.put("/:id", [validateToken, validateId], controllers.reemplazarPlant)
router.patch("/:id", [validateToken, validateId], controllers.actualizarPlant)
export default router