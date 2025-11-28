import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient("mongodb+srv://admin:admin@plantas.rcbvycb.mongodb.net/")
const db = client.db("AH20232CP1")


export async function getPlantas(filter = {}) {

  const filterMongo = { eliminado: { $ne: true } }

  if (filter.categoria != undefined) {
    filterMongo.categoria = { $eq: filter.categoria }
  }

  if (filter.tipo != undefined) {
    filterMongo.tipo = { $eq: filter.tipo }
  }

  await client.connect()
  return db.collection("plantas").find(filterMongo).toArray()

}

export async function getPlantasById(id) {
  await client.connect()
  return db.collection("plantas").findOne({ _id: new ObjectId(id) })
}

export function guardarPlanta(planta) {
  return db.collection("plantas").insertOne(planta)
}


export async function editarPlanta(_id, planta) {
  console.log(planta)
  const plantaEditada = await db.collection("plantas").replaceOne({ _id: new ObjectId(_id) }, planta)
  planta._id = _id
  return planta
}


export function borrarPlanta(id) {
  return db.collection("plantas").updateOne({ _id: new ObjectId(id) }, { $set: { eliminado: true } })
}


export async function actualizarPlant(planta) {
  await client.connect()
  return db.collection("plantas").updateOne({ _id: new ObjectId(id) }, { $set: planta })
}