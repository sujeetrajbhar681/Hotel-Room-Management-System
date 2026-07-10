const bcrypt = require("bcryptjs");
const userModel = require("../model/userModel");
const roomModel = require("../model/roomModel");

const register = async (req, resp) => {
  try {
    const { FullName, Email, Password } = req.body;
    const hashPassword = await bcrypt.hash(Password, 10);
    await userModel.create({ FullName, Email, Password: hashPassword });
    resp.redirect("/login");
  } catch (error) {
    console.log(error);
    resp.redirect("/");
  }
};

const login = async (req, resp) => {
  try {
    // Spec: "Authenticate users using Email and Password"
    const { Email, Password } = req.body;
    const user = await userModel.findOne({ Email });

    if (user && (await bcrypt.compare(Password, user.Password))) {
      req.session.user = {
        _id: user._id,
        FullName: user.FullName,
      };
      resp.redirect("/dashboard");
    } else {
      resp.redirect("/login");
    }
  } catch (error) {
    console.log(error);
    resp.redirect("/login");
  }
};

const dashboard = async (req, resp) => {
  if (!req.session.user) {
    return resp.redirect("/login");
  }
  try {
    const room = await roomModel.find().populate("user");

    resp.render("dashboard", {
      FullName: req.session.user.FullName,
      userId: req.session.user._id,
      room,
    });
  } catch (error) {
    console.log(error);
  }
};

const logout = (req, resp) => {
  req.session.destroy(() => {
    resp.redirect("/login");
  });
};

module.exports = { register, login, dashboard, logout };