const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        trim : true,
    },
    price : {
        type: Number,
        required : true,
        min: [1, "The Price can't be negative"],
    },
    img : {
        type: String,
        required : true,
        trim: true,
    },
    desc: {
        type: String,
        required : true,
        trim: true,
    },
});

module.exports = productSchema;

