import * as service from "../services/plantas.services.js";
import * as views from "../views/plantas.views.js";



export function getPlantas(req, res) {
  service.getPlantas().then((plantas) => {
    res.send(views.createPlantasListPage(plantas));
  })
}

export function getPlantasById(req, res) {
  const id = req.params.id;
  service.getPlantasById(id).then((planta) => {
    if (planta) {
      res.send(views.createDetailPage(planta));
    } else {
      res.send(views.errorPage())
    }
  });
}

export function formularioNuevaPlanta(req, res) {
  res.send(views.formularioNuevaPlanta())
}

export function guardarPlanta(req, res) {
  const planta = {
    nombre: req.body.nombre,
    categoria: req.body.categoria,
    tipo: req.body.tipo,
    Imagen: req.body.imagen,
    descripcion: req.body.descripcion,
    link: req.body.link
  }
  service.guardarPlanta(planta)
    .then(plantaGuardado => res.send(views.createDetailPage(plantaGuardado)))
}


export function formularioEditarPlanta(req, res) {
  const id = req.params.id
  service.getPlantasById(id)
    .then((planta) => res.send(views.formularioEditarPlanta(planta)))
}

export function editarPlanta(req, res) {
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
  service.editarPlanta(planta, id)
    .then(plantaEditada => res.send(views.createDetailPage(plantaEditada)))
}

export function formularioBorrarPlanta(req, res) {
  const id = req.params.id
  service.getPlantasById(id)
    .then((planta) => res.send(views.formularioBorrarPlanta(planta)))
}

export function borrarPlanta(req, res) {
  const id = req.params.id
  service.borrarPlanta(id)
    .then((id) => res.send(views.borrarExito(id)))
}