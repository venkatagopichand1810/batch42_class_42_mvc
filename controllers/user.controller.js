
const User = require("../models/user.model");

// create the user
exports.createUser = async(req, res) => {

    try {
        // get the data from the request body
        const {name, email, age} = req.body;

        // create the new user
        const user = await User.create({ name, email, age});

        res.status(201).json({
            success: true, 
            data: user
        })

    } catch(error){
        console.log(error)
    }
}

exports.getUsers = async(req, res) => {
    try {
        const users = await User.find();
        
        res.status(200).json({
            success: true, 
            data: users
        })

    } catch(error){
        console.log(error)
    }
}

// get the single user
exports.getUserId = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if(!user){
            return res.status(404).json({
                message: "user is not found"
            })
        }
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}

// delete the user
exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "User is deleted successfully"
        })
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}