const UserModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUserContrller(req, res) {
  var { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "please provide username, email and password",
    });
  }

  var isuserAlreadyExists = await UserModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isuserAlreadyExists) {
    return res.status(400).json({
        message:"Account exists with this email address or username"
    });
  }

  var hash = await bcrypt.hash(password, 10);

  var user = await UserModel.create({
    username,
    email,
    password: hash,
  });

  var token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,{ expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User Registered Succesfully",
    use: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

async function loginUserController(req, res) {
  var { email, password } = req.body;

  var user = await UserModel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Invalid email or password ",
    });
  }

  const isPasswordvalid = await bcrypt.compare(password, user.password);

  if (!isPasswordvalid) {
    return res.status(400).json({
      message: "Invalid email or password ",
    });
  }

  var token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,{ expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User LogIn Successfully",
    use: {
      id: user._id,
      username: user.username,
      email: user.email,
    }
  })
}

module.exports = { registerUserContrller ,
                   loginUserController};
