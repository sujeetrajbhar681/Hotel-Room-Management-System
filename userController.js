const bcrypt = require("bcryptjs");


const register = async (req, resp) => {
  try {
    const { FullName, Email, Password } = req.body;
    const hashPassword = await bcrypt.hash(password, 10);
    await userModel.create({ FullName, Email, password: hashPassword });
    resp.redirect("/login");
  } catch (error) {
    console.log(error);
  }
};

const login = async (req, resp) => {
  try {
    const { FullName, Password } = req.body;
    const user = await userModel.findOne({ FullName });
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
  }
};

const dashboard = async (req, resp) => {
  if (!req.session.user) {
    resp.redirect("/login");
  } else {
    const room = await roomModel.find().populate("room");
    console.log(room);

    resp.render("dashboard", {
      FullName: req.session.user.FullName,
      userId: req.session.user._id,
      room,
    });
  }
};

const logout = (req, resp) => {
  req.session.destroy(() => {
    resp.redirect("/login");
  });
};

module.exports = { register, login, dashboard, logout };
