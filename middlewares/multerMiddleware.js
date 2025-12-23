const multer = require("multer")
const storage=multer.diskStorage({
    destination:(req,file,cb)=>{//destination means where we store,cb-callback
     cb(null,'./uploads')//usually use zero or null only
    },
    filename:(req,file,cb)=>{
        const date=new Date().toDateString()
        cb(null,`IMG-${file.originalname}-${date}`)
    }
    
})
const fileFilter =(req,file,cb)=>{
    if(file.mimetype=='image/png'||file.mimetype=='image/jpg'||file.mimetype=='image/jpeg'){
        cb(null,true)
    }
    else{
        cb(null,false)
    }
}
const multerConfig=multer({
    storage,fileFilter
})
module.exports=multerConfig