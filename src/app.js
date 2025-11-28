const express = require("express")
const cors = require("cors")

const userRoutes = require("./module/user/user.route")

const app = express()

// middleware
app.use(cors())
app.use(express.json())

// routes
app.use("/api/users",userRoutes)

module.exports= app;
// all done here