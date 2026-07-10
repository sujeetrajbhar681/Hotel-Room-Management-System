const mongoose = require("mongoose");

const roomSchema = mongoose.Schema(
  {
    roomNo: {
      type: Number,
      required: true,
    },
    roomType: {
      type: String,
      required: true,
    },
    PPNight: {
      type: String,
      required: true,
    },
    Capacity: {
      type: String,
      required: true,
    },
    // Tracks which logged-in user added this room
    // (needed for the edit/delete ownership check used in dashboard.ejs)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "hoteluser",
    },
  },
  { timestamps: true }
);

// Model renamed from "roomUser" -> "room" (it stores rooms, not users)
const roomModel = mongoose.model("room", roomSchema);

module.exports = roomModel;