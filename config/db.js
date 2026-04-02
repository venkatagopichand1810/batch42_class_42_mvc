
// import mongoose

const mongoose = require("mongoose");

// function to connect DB
const connectDB = async () => {
    try {
        // connect to mongodb
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongodb connected successfully")

    } catch(error){
        console.log("error connecting to database")
    }
}

// export the function 
module.exports = connectDB;