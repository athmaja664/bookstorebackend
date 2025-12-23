const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    noOfPages: {
        type: Number,
        required: true
    },
    imageUrl: {
        type: String,
        required: false
    },
    price: {
        type: Number,
        required: true
    },
    discountPrice: {
        type: Number,
        required: true
    },

    // 🔧 FIXED: abstract is no longer required
    abstract: {
        type: String,
        required: false
    },

    publisher: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    isbn: {
        type: Number ,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    uploadImage: {
        type: [String],
        required: true
    },
    status: {
        type: String,
        default: 'Pending'
    },
    userMail: {
        type: String,
        required: true
    },
    bought: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model('Books', bookSchema);
