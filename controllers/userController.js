const Users=require('../models/userModel')
//impoet jwt for jwt token creation
const jwt = require('jsonwebtoken');
//register user-create-post(username,email,password) request body

exports.registerUser=async(req,res)=>{
    console.log('Inside Register User');
    console.log(req.body);//{username:'...',email:'...',password:'...'}
    const{username,email,password}=req.body;//destructing
    try{
        //check if user already exists with same email
    const existingUser=await Users.findOne({email})
     //if user exists,send error response
    if(existingUser){
        res.status(401).json({message:"User already exists with this email"}) //client side error
    }
    else{
        //create new user
        const newUser= new Users({username,email,password});
        await newUser.save();//save to database(mongodb)
        res.status(201).json(newUser)//Send created user as response
    }
    }
    catch(err){
     res.status(500).json({message:'Error Registering user',error:err.message})
    }
   
    
    // res.send('User Register Successfully')
    
}


exports.loginUser=async(req,res)=>{
    console.log('inside login');//backemt test cheyumbo crt fnn akath varunnon enn ariyan
    console.log(req.body);
    const{email,password}=req.body
    try{
        const existingUser=await Users.findOne({email})
        if(existingUser){
            if(existingUser.password==password){
                //token generation
                const token=jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)//emial,role => a unquie to identify and process.env.jwtKet means that from .env file
               // console.log(token); when you use this we can run in the backend terminal that show  the o/p -(token)
                  
                res.status(200).json({message:"login success",user:existingUser,token })//token called
                  
            }
        else{
           
             res.status(401).json({message:"password incorrrect"})
        }
    }
    else{
       res.status(401).json({message:"user not find"})
    }
    
}
 catch(err){
     res.status(500).json({message:'Error Registering user',error:err.message})
    }
    
    
}

exports.googleAuth=async(req,res)=>{
    console.log('inside google login user');
    const{email,password,username,profile}=req.body
    try{
        const existingUser=await Users.findOne({email})
 if(existingUser){
const token=jwt.sign({userMail:existingUser.email,role:existingUser.role},process.env.jwtKey)//emial,role => a unquie to identify and process.env.jwtKet means that from .env file
        console.log(token); //when you use this we can run in the backend terminal that show  the o/p -(token)
                  
                res.status(200).json({message:"login success",user:existingUser,token })//token called
    }
    else{
        //create new user
        const newUser= new Users({email,password,username,profile});
        await newUser.save();//save to database(mongodb)
        //token generate
         const token=jwt.sign({userMail:newUser.email,role:newUser.role},process.env.jwtKey)
         console.log(token);
         res.status(201).json({message:"login success",user:newUser,token })//Send created user as response
    }
    }
  catch(err){
   res.status(500).json({ message: "Google login failed", error: err.message })
}

    
}