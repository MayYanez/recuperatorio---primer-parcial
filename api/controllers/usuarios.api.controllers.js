import * as services from "../../services/usuarios.service.js"

export function getUsuarios(req, res) {
  services.getUsuarios(req.query)
    .then(usuarios => res.status(200).json(usuarios))
}

export function getUsuarioById(req, res) {
  const id = req.params.id
  services.getUsuarioById(id)
    .then(usuario => {
      if (usuario) {
        res.status(200).json(usuario)
      } else {
        res.status(404).json({ message: "Usuario no encontrado" })
      }
    })
}

export function createUsuario(req, res) {
  const usuario = {
    nombre: req.body.nombre,
    email: req.body.email,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
    foto: req.body.foto || null,
    descripcion: req.body.descripcion || null,
    rol: "comun",
    miJardin: [],
    eliminado: false
  };

  services.guardarUsuario(usuario)
    .then((nuevoUsuario) => res.status(201).json(nuevoUsuario))
    .catch(err => res.status(500).json({ message: err.message }));
}


export function login(req, res) {
  services.login(req.body)
    .then(usuario => res.status(201).json(usuario))
    .catch(err => res.status(400).json({ message: err.message }))
}


export function deleteUsuario(req, res) {
  const id = req.params.id
  services.borrarUsuario(id)
    .then((idBorrado) => res.status(202).json({ message: `el id:${idBorrado} se eliminó correctamente` }))
    .catch((err) => res.status(500).json({ message: `No se pudo eliminar el id:${id}` }))
}

export function reemplazarUsuario(req, res) {
  const id = req.params.id
  const usuario = {
    id: id,
    nombre: req.body.nombre,
    foto: req.body.foto,
    descripcion: req.body.descripcion
  }
  services.editarUsuario(usuario, id)
    .then(usuarioEditado => res.status(200).json(usuarioEditado))
    .catch(err => res.status(500).json({ message: "No se pudo actualizar el usuario." }))
}


export function actualizarUsuario(req, res) {
  const id = req.params.id
  const usuario = {
    id: id,
    nombre: req.body.nombre,
    foto: req.body.foto,
    descripcion: req.body.descripcion
  }
  services.actualizarUser(id, usuario)
    .then(usuarioActualizado => res.status(200).json(usuarioActualizado))
    .catch(err => res.status(500).json({ message: err }))
}


export function agregarPlanta(req, res) {
  services.agregarPlanta(req.params.idUsuario, req.body.idPlanta)
    .then(usuarios => res.status(200).json(usuarios))
}



export function getMiJardin(req, res) {
  const id = req.params.id
  services.getPlantasPorUsuario(id)
    .then(plantas => {
      if (plantas != null) {
        res.status(200).json(plantas)
      } else {
        res.status(404).json({ "message": "No hay plantas en el jardin o no se encontraron." })
      }
    })
    .catch(err => res.status(500).json({ "error": "No se pudo obtener las plantas" }))
}