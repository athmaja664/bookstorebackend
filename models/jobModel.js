const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    jobtitle: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    jobtype: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: false
    },
    qualification: {
        type: String,
        required: true
    },
    experince: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    }
   
    
});

module.exports = mongoose.model('Jobs', jobSchema);
