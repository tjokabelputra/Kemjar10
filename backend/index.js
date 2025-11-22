require("dotenv").config()
const cors = require("cors")

const express = require("express")
const userRoutes = require("./routes/userRoutes")
const detailRoutes = require("./routes/detailRoutes")

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

app.use("/users", userRoutes)
app.use("/detail", detailRoutes)

app.listen(3000, () => {
    console.log("✅ Server running at http://localhost:3000");
})