import { MongoClient, ObjectId } from "mongodb"
import bcrypt from 'bcrypt'
import { createToken } from "./token.services.js"
import * as servicePlantas from "./plantas.services.js"


const client = new MongoClient("mongodb+srv://admin:admin@usuarios.rcbvycb.mongodb.net/")
const db = client.db("AH20232CP1")


export async function getUsuarios(filter = {}) {

  const filterMongo = { eliminado: { $ne: true } }
  await client.connect()
  return db.collection("usuarios").find(filterMongo).toArray()

}

export async function getUsuarioById(id) {
  await client.connect()
  return db.collection("usuarios").findOne({ _id: new ObjectId(id) })
}



export async function guardarUsuario(usuario) {
  await client.connect()
  const existe = await db.collection("usuarios").findOne({ email: usuario.email })
  if (existe) throw new Error("No puedes registrarte con este email.")

  const nuevoUsuario = { ...usuario, password: undefined, passwordConfirm: undefined }

  nuevoUsuario.password = await bcrypt.hash(usuario.password, 10)

  await db.collection("usuarios").insertOne(nuevoUsuario)
  return { ...nuevoUsuario, password: undefined }
}




export async function login(usuario) {
  await client.connect()

  const existe = await db.collection("usuarios").findOne({ email: usuario.email })
  if (!existe) throw new Error("No se pudo ingresar a la cuenta")

  const token = await createToken(existe)

  return { ...existe, password: undefined, passwordConfirm: undefined, token }
}



export function editarUsuario(usuario, id) {
  return db.collection("usuarios").replaceOne({ _id: new ObjectId(id) }, usuario)
}





export function borrarUsuario(id) {
  return db.collection("usuarios").updateOne({ _id: new ObjectId(id) }, { $set: { eliminado: true } })
}





export function actualizarUser(id, usuario) {
  return db.collection("usuarios").updateOne({ _id: new ObjectId(id) }, { $set: usuario })
}




export async function agregarPlanta(idUsuarios, idPlanta) {
  await client.connect()

  const planta = await servicePlantas.getPlantasById(idPlanta)

  if (!planta) {
    throw new Error("La planta no existe en la base de datos")
  }

  return db.collection("usuarios").updateOne(
    { _id: new ObjectId(idUsuarios) },
    { $addToSet: { miJardin: planta } }
  )
}

export async function getPlantasPorUsuario(id) {
  try {
    const usuario = await getUsuarioById(id)
    return usuario.miJardin || []
  } catch (error) {
    return null
  }
}
