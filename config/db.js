require('dotenv').config();
//1 import mongoose
const mongoose=require('mongoose')
const dns=require('dns')
dns.setServers(['8.8.8.8','8.8.4.4'])

dbString=process.env.connectionString

//connect to mongodb database
mongoose.connect(dbString).then(()=>{
    console.log('Connected to MongoDb');
    
}).catch((err)=>{
    console.log('Error connecting to MongoDB:',err);
    
})