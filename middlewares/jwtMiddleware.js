const jwt=require('jsonwebtoken')
const jwtMiddleware=(req,res,next)=>{
    console.log("inside JWT middleware");
/////find token
    const token=req.headers.authorization.slice(7)
    console.log(token);
    ///verify token
   try{
     const jwtVerification=jwt.verify(token,process.env.jwtKey)
    console.log(jwtVerification);
    req.payload=jwtVerification.userMail
        next()


   }
   catch(err){
    res.status(401).json("Authentication error",err)

   }
    
    
    
}
module.exports=jwtMiddleware