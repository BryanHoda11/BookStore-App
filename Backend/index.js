import express from "express"
const app = express()
const port = 3000
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import path from "path";

dotenv.config()
const URI=process.env.MongoDBURI;
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// import booksRoute from "./route/books.route.js"
import publishRoute from "./route/books.route.js"

app.get('/', (req, res) => {
  res.send('This is a full stack book store app')
})

// Connect to MongoDB
try {
    mongoose.connect(URI);
    console.log("Connected to MongoDB")
} catch (error) {
    console.log("Error :" , error)
}

// app.use("/books" , booksRoute);
app.use("/books" , publishRoute)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})