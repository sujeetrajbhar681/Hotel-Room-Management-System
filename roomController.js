const roomModel = require("../model/roomModel");

const addRoom = async (req, resp) => {
  try {
    const { roomNo,roomType,PPNoght,Capacity} = req.body;
    await roomModel.create({ roomNo,roomType,PPNoght,Capacity,  user: req.session.user._id});
    
    resp.redirect("/dashboard");
  } catch (error) {
    console.log(error);
  }
};

const showRoom = async (req, resp) => {
  try {
    const data = await roomModel.findById(req.params.id);
    resp.render("show", { data });
  } catch (error) {
    console.log(error);
  }
};

const deleteRoom = async (req, resp) => {
  try {
    await roomModel.findByIdAndDelete(req.params.id);
    resp.redirect("/dashboard");
  } catch (error) {
    console.log(error);
  }
};

const editRoom = async (req, resp) => {
  try {
    await roomModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    resp.redirect("/dashboard");
  } catch (error) {
    console.log(error);
  }
};

module.exports = {addRoom,showRoom,deleteRoom,editRoom};
