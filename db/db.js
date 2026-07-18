const mongoose = require('mongoose');
const dotenv = require('dotenv');



const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected succesfully");
    } catch (error) {
        console.log("Failed to connect database", error.message);
        // process.exit(1);
    }
};


// Replace with your local database URI or MongoDB Atlas connection string

// Establish connection using Promise-based syntax



module.exports=connectDB;