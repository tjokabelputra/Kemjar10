const express = require("express")
const router = express.Router()
const detailControllers = require("../controllers/detailControllers")

router.get("/get", detailControllers.getDetail)

module.exports = router