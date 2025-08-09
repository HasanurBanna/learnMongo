import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config();

import { MongoClient, ServerApiVersion } from "mongodb";
const uri = process.env.MONGO_URL;
const client = new MongoClient(uri);

async function run() {
  try {

    const database = client.db("learnMonDb");
    const user = database.collection("userCollection");
    const users = user.insertOne({
        name: "Hasnaur",
        age: "33",
        adress: "Dhaka, Bangladesh",
        mobile: "016*********"
    });
 

    console.log("InserData", (await users).insertedId);
  } finally {
    await client.close();
  }
}
run().catch(console.dir);
