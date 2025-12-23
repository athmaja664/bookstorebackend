require('dotenv').config();
//1 import mongoose
const mongoose=require('mongoose')

dbString=process.env.connectionString

//connect to mongodb database
mongoose.connect(dbString).then(()=>{
    console.log('Connected to MongoDb');
    
}).catch((err)=>{
    console.log('Error connecting to MongoDB:',err);
    
})