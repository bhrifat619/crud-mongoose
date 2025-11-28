const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        // Create a Mongoose client with a MongoClientOptions object to set the Stable API version
        await mongoose.connect(process.env.MONGO_DB_URI);
        await mongoose.connection.db.admin().command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } catch (error) {
        console.log("Database Connection Error:", error.message);
        process.exit(1);
    }
}

module.exports = connectDB;
// all done here