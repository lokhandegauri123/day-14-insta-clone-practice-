const express = require("express");
const userModel = require("../models/user.model");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

authRouter.post("/register", async (req, res) => {
  const { username, email, password, bio, profile_image } = req.body;

  const isUserExist = await userModel.findOne({
    $or: [
      {
        username,
      },
      {
        email,
      },
    ],
  });

  if (isUserExist) {
    return res.status(409).json({
      message: "user already exist",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    bio,
    profile_image,
    password: hash,
  });

  const token = jwt.sign(
    {
      id: user._id,
      email,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token".token);

  res.status(201).json({
    message: "user registered successfully",
    username,
    email,
    bio,
    profile_image,
  });
});

authRouter.post("/login",async (req, res) => {
  const { email, username, password } = req.body;

  const isUserExist = await userModel.findOne({
    $or: [
      {
        username,
      },
      {
        email,
      },
    ],
  });
//   console.log(isUserExist)
  if (!isUserExist) {
    return res.status(409).json({
      message: "user does not exist",
    });
  }

  const isPass =  bcrypt.compare(password , isUserExist.password)
  if(!isPass){
    return res.status(404).json({
        message : "Invalid password"
    })
  }
  const token = jwt.sign(
    {
      id: isUserExist._id,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token".token);

  res.status(200).json({
    message: "user loggedIn successfully",
  });
});
module.exports = authRouter;
