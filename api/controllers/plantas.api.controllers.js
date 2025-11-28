import * as services from "../../services/plantas.services.js"

export function getPlantas(req, res) {
  services.getPlantas(req.query)
    .then(plantas => res.status(200).json(plantas))
}

export function getPlantasById(req, res) {
  const id = req.params.id
  services.getPlantasById(id)
    .then(planta => {
      if (planta) {
        res.status(200).json(planta)
      } else {
        res.status(404).json({ message: "Recurso no encontrado" })
      }
    })
    .catch(() => res.status(418).json({ message: "Producto no encontrado" }))
}


export function createPlant(req, res) {
  const planta = {
    nombre: req.body.nombre,
    categoria: req.body.categoria,
    tipo: req.body.tipo,
    imagen: req.body.imagen,
    descripcion: req.body.descripcion,
    link: req.body.link
  }
  services.guardarPlanta(planta)
    .then((nuevaPlanta) => res.status(201).json(nuevaPlanta))
    .catch(err => res.status(500).json({ message: err }))
}

export function deletePlant(req, res) {
  const id = req.params.id
  services.borrarPlanta(id)
    .then((idBorrado) => res.status(202).json({ message: `el id:${idBorrado} se eliminó correctamente` }))
    .catch((err) => res.status(500).json({ message: `No se pudo eliminar el id:${id}` }))
}

export function reemplazarPlant(req, res) {
  const _id = req.params.id
  const planta = {
    nombre: req.body.nombre,
    categoria: req.body.categoria,
    tipo: req.body.tipo,
    imagen: req.body.imagen,
    descripcion: req.body.descripcion,
    link: req.body.link
  }
  services.editarPlanta(_id, planta)
    .then(plantaEditada => res.status(200).json(plantaEditada))
    .catch(err => res.status(500).json({ message: "No se pudo actualizar." }))
}


export function actualizarPlant(req, res) {
  const id = req.params.id
  const planta = {
    id: id,
    nombre: req.body.nombre,
    categoria: req.body.categoria,
    tipo: req.body.tipo,
    Imagen: req.body.imagen,
    descripcion: req.body.descripcion,
    link: req.body.link
  }
  services.actualizarPlant(planta)
    .then(plantaEditada => res.status(200).json(plantaEditada))
    .catch(err => res.status(500).json({ message: err }))
}