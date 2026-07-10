const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const router = require('./router/userRouter');
const RoomRouter = require('./router/roomRouter');
const { connectDB } = require('./db');

const app = express();
app.set("view engine", "ejs");   // <-- this line must exist and be active

connectDB();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))

app.use(methodOverride("_method"));

app.use("/",router);
app.use("/",RoomRouter);

app.listen(4000,()=>{
    console.log("Server is Running..");
});