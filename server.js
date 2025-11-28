require("dotenv").config() 

const app = require("./src/app")
const connectDB = require("./src/config/connection")

const PORT = process.env.PORT || 5000;

connectDB()
app.listen(PORT,()=>{console.log("Server is running on port 5000")})
// all done here