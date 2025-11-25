import { config } from "../config.mjs";
import MongoDB from "mongodb";

let db;

export async function connectDB() {
  return MongoDB.MongoClient.connect(config.db.host).then((client) => {
    db = client.db("aidetect");
  });
}

export function getUsers() {
  return db.collection("users"); // 없다면 만들고 있으면 가져옴
}

export function getPosts() {
  return db.collection("posts");
}
