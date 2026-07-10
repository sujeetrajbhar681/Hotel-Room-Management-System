const mongoose = require('mongoose');
const { type } = require('node:os');

const userSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    Email:{
        type:String,
        required:true
    },
    Password:{
        type:String,
        required:true
    },
});

const userModel = mongoose.model("hoteluser",userSchema);

module.exports = userModel;