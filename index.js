// 1 import express//import from node_modules
const express = require("express")

//6 import db connection
//chcek the condition in db.js inside config
const db=require('./config/db')

//7 import cors//cors to connnect 2 different port like a middleware
const cors=require('cors')

//8 import routes
const router=require('./router/route')
// const appMiddleware =require('./middlewares/appMiddleware')

//2 app creation
const bookstoreServer=express()

//9 use cors
bookstoreServer.use(cors())

//10 use json middleware
bookstoreServer.use(express.json())//also a ,iddleware-buildin middleware

//12 implementing middleware (must in between express.js & routes)
// bookstoreServer.use(appMiddleware)
//11 use routes
bookstoreServer.use(router)

bookstoreServer.use('/uploads',express.static('./uploads'))

//3 port define
const PORT= 3000

//4 server start
bookstoreServer.listen(PORT,()=>{
    console.log(`Bookstore server started on port ${PORT}`);
    
})