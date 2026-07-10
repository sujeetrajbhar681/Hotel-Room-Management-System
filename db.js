const { log } = require('console');
const mongoose = require('mongoose');

const connectDB = ()=>{
    mongoose.connect("mongodb://localhost:27017/HotelRoomManagement").then((result) => {
        console.log("Connected..");
        
    }).catch((err) => {
        console.log(err);
        
    });
}

module.exports = {connectDB};