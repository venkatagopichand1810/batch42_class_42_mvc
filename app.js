
const express = require("express");
const dotenv = require("dotenv");
require('dotenv').config();

const app = express(); //going to create the express app

// import the db
const connectDB = require("./config/db")

connectDB();

// middleware to parse the JSON
app.use(express.json());

// import the routes
const userRoutes = require("./routes/user.routes")

// use the routes
app.use("/api/users", userRoutes)

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log("server is running ")
})
