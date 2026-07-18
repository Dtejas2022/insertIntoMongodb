const express = require('express');
const dotenv = require('dotenv');
dotenv.config(); 
const app = express();
const connectDB = require('./db/db')
const userRoutes = require('./routes/userRoutes');
const PORT = process.env.PORT || 3000;


connectDB();

app.use(express.json());

app.use('/api/insert', userRoutes);

// app.get('/', (req, res)=>{
//     res.send("hello world!");
// });

app.listen(process.env.PORT || PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
});