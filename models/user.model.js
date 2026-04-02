

const mongoose = require("mongoose");

// create the schema

const userSchema = new mongoose.Schema({
    name: { type: String, required: true},
    email: {type: String, required: true, unique: true},
    age: {type: Number}
}, {
    timestamps: true
})

// create the model

const User = mongoose.model("Users", userSchema);

module.exports = User