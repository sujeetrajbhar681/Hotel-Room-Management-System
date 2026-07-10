const express = require('express');
const roomModel = require("../model/roomModel");
const { addRoom, showRoom, deleteRoom, editRoom } = require('../controller/roomController');

const RoomRouter = express.Router();

RoomRouter.get("/addRoom", (req, resp) => {
  resp.render("add");
});

RoomRouter.post("/addRoom", addRoom);

RoomRouter.get("/showRoom/:id", showRoom);

RoomRouter.get("/editRoom/:id", async (req, resp) => {
  try {
    const data = await roomModel.findById(req.params.id);
    resp.render("edit", { data });
  } catch (err) {
    console.log(err);
  }
});

RoomRouter.patch("/update/:id", editRoom);

RoomRouter.delete("/delete/:id", deleteRoom);

module.exports = RoomRouter;