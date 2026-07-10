const express = require('express');
const { register, login, dashboard, logout } = require('../controller/userController');
const { editRoom, deleteRoom } = require('../controller/roomController');


const RoomRouter = express.Router()

RoomRouter.get("/",dashboard);
RoomRouter.get("room/:id",editRoom);
RoomRouter.patch("room/:id",editRoom);
RoomRouter.delete("room/:id",deleteRoom);

module.exports = RoomRouter;

