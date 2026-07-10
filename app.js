const express = require('express');
const session = require('express-session');
const router = require('./route/userRouter');
const RoomRouter = require('./route/roomRouter');
const { connectDB } = require('./db');
const { log } = require('console');

const app = express();
app.set("view engine","ejs");

app.use(express.json);
app.use(express.urlencoded({extended:true}));

app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))

app.use(methodOverride("_method"));

app.use("/",router);
app.use("/",RoomRouter);

connectDB();

app.listen(4000,()=>{
    console.log("Server is Running..");
    
});
