//const { default: Profile } = require('../../bookstore-frontend/src/users/pages/Profile');
const Jobs=require ('../models/jobModel')
// controllers/jobController.js
const Users = require('../models/userModel'); // adjust the path if needed

//add job
exports.addJob = async (req, res) => { 
  console.log("Inside Add job"); 
  //console.log(req.files);

  const {jobtitle,location,jobtype,salary,qualification,experince,description} = req.body;

  

  console.log(
     jobtitle,location, jobtype,salary, qualification, experince,description);

  try {
    const existingJob = await Jobs.findOne({ jobtitle });

    if (existingJob) {
      return res.status(401).json("You have already added the job");
    }

    const newJob = new Jobs({jobtitle,location,jobtype,salary,qualification,experince,description
    });

    await newJob.save();
    res.status(200).json({ message: "Job Added", newJob });

  } catch (err) {
    console.log("Error:", err);
    res.status(500).json(err);
  }
};

//get job
exports.getAllJobs = async (req, res)=>{
  console.log("inside all jobs");
  try {
    const jobs = await Jobs.find();   
    res.status(200).json(jobs);
  } catch (err) {
    res.status(500).json(err);
  }
}
//delete job
exports.deleteJob=async(req,res)=>{
  // const params=useParams()
  // console.log(useParams);
  
  console.log(req.params);
  const{id}=req.params
  

try{
  const deleteJob=await Jobs.findByIdAndDelete({_id:id})
  console.log(deleteJob);
  res.status(200).json({message:"job deleted",deleteJob})
}catch(err){
  res.status(500).json("err"+err)
}
}
//update user
exports.updateAdmin=async(req,res)=>{
  console.log(req.body);
  const{username,password,profile}=req.body
  //res.json("request received")
  const email=req.payload
  const role=req.role
  const uploadProfile=req.file?req.file.filename:profile
  try{
    const adminData=await Users.findOneAndUpdate({email},{username,email,password,profile:uploadProfile,role})
    await adminData.save()
    res.status(200).json({message:"admin details updated...",adminData})
  }catch(err){
    res.status(500).json("err"+err)
  }
}

// exports.updateAdmin = async (req, res) => {
//   const { username, password, profile } = req.body;
//   const email = req.userMail; // from JWT middleware
//   const role = req.role;      // from JWT middleware
//   const uploadProfile = req.file ? req.file.filename : profile;

//   try {
//     const adminData = await Users.findOneAndUpdate(
//       { email }, // find by email from JWT
//       { username, email, password, profile: uploadProfile, role },
//       { new: true } // return updated document
//     );

//     if (!adminData) return res.status(404).json({ message: "Admin not found" });

//     res.status(200).json({ message: "Admin details updated", adminData });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };