import { plantaSchema } from "../schemas/plantas.js"


export function validatePlanta(req, res, next) {
  console.log("Validando......")
  plantaSchema.validate(req.body, { abortEarly: false, stripUnknown: true })
    .then(() => next())
    .catch((err) => res.status(400).json({ message: err.errors }))
}



export function validateId(req, res, next) {
  if (req.params.id) {
    next()
  } else {
    res.status(400).json({ message: "El id es obligatorio" })
  }
}