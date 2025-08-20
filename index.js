import express from "express";
import cors from "cors";
const app = express();
import dotenv from "dotenv";
import ConnetDatabase from "./src/config/db.js";
import userRoute from "./src/routes/user.router.js";
import itemRoute from "./src/routes/item.router.js"



dotenv.config();

// This is a middleware
app.use(express.json());
app.use(cors());

// Database connection
const uri = process.env.MONGO_URL;
ConnetDatabase(uri);

// All routes

app.use("/api/user", userRoute);
app.use("/api/item", itemRoute);





const port = process.env.PORT || 5000;
app.listen(port, ()=>{
  console.log("Server is running on 5000 port");
});