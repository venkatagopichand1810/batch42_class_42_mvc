const express = require("express");
const router = express.Router(); // to add the routing

// import the controller
const userController = require("../controllers/user.controller")

// define the routes

// create the user
router.post("/", userController.createUser);

// get all the users
router.get("/", userController.getUsers)

router.get("/:id", userController.getUserId);

router.delete("/:id", userController.deleteUser)


module.exports = router;
