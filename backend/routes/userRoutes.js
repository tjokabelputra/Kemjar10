const express = require("express")
const router = express.Router()
const userController = require("../controllers/userControllers")

router.get("/login", userController.loginUser)
router.post("/create", userController.createUser)

module.exports = router