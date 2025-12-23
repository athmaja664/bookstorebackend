//1 import express
const express=require('express')
const bookController=require('../controllers/bookController')
const userController=require('../controllers/userController')
const jwtMiddleware=require('../middlewares/jwtMiddleware')
const adminJwtMiddleware=require('../middlewares/adminJwtMiddleware')
const multerConfig = require('../middlewares/multerMiddleware')
const jobController=require('../controllers/jobController')
//const { deleteJob } = require('../controllers/jobController');

//2 create router
const router = express.Router()
//3 define routes
//register user

router.post('/api/register',userController.registerUser)
router.post('/api/login',userController.loginUser)
router.post('/api/google-login',userController.googleAuth)
router.post('/api/addBook',jwtMiddleware,multerConfig.array("uploadImage",3),bookController.addBook)
router.get('/api/all',jwtMiddleware, bookController.getAllBooks);//get all
//router.get('/api/homeBooks', bookController.getHomeBooks);//get homebooks
router.get('/api/homeBooks', bookController.getHomeBooks);
router.get('/api/viewBooks/:id',jwtMiddleware, bookController.viewABooks);
//admin
router.get('/api/allbookadmin',adminJwtMiddleware, bookController.getAllAdminBooks);//get all books-admin side
router.get('/api/allbookuser',adminJwtMiddleware, bookController.getAllAdminUsers);//get all users - admin side
//add job
router.post('/api/addjob',adminJwtMiddleware,jobController.addJob)
//get job-user
router.get('/api/getjobs',jwtMiddleware, jobController.getAllJobs);
//get job-admin side
router.get('/api/getadminjobs',adminJwtMiddleware, jobController.getAllJobs);
//delete
router.delete('/api/deleteJob/:id',adminJwtMiddleware, jobController.deleteJob);
//update 
router.put('/api/updateAdmin',adminJwtMiddleware,multerConfig.single('profile'), jobController.updateAdmin);
//payment
router.put('/api/makePayment',jwtMiddleware,bookController.makePayment);
//5 export router
module.exports=router;