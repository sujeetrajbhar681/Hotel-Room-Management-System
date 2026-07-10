const mongoose = require('mongoose');
const { type } = require('node:os');

const roomSchema = mongoose.Schema({
    roomNo:{
        type:Number,
        required:true
    },
    roomType:{
        type:String,
        required:true
    },
    PPNight:{
        type:String,
        required:true
    },
    Capacity:{
        type:String,
        required:true
    }
});

const roomModel = mongoose.model("roomUser",roomSchema);

module.exports = roomModel;