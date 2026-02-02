import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

// LOGIN USER FUNCTION
const loginUser = async (req, resp) => {
  const { email, password } = req.body;
  try {
    // if email is not valid
    if (!validator.isEmail(email)) {
      return resp.json({
        success: false,
        message: "Please enter a valid email!",
      });
    }
    const user = await userModel.findOne({ email }); // user ka email store krega
    // if user bina registeration ke login krega tab
    if (!user) {
      return resp.json({ success: false, message: "User does not exixt!" });
    }

    // ye dono password match hoga to isMatch true return karega
    const isMatch = await bcrypt.compare(password, user.password);

    // if password is not match
    if (!isMatch) {
      return resp.json({ success: false, message: "Incorrect Password!" });
    }

    // if password is match
    const token = createToken(user._id);
    resp.json({ success: true, token });
  } catch (error) {
    console.log(error);
    resp.json({ success: false, message: "Error loginUser" });
  }
};

// this function is used for generating token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET);
};

// REGISTER USER FUNCTION
const registerUser = async (req, resp) => {
  const { name, password, email } = req.body;
  try {
    // checking user already exist or not.
    const exist = await userModel.findOne({ email });
    if (exist) {
      return resp.json({ success: false, message: "User already exists" });
    }
    // validating email format and strong password.
    if (!validator.isEmail(email)) {
      return resp.json({
        success: false,
        message: "Please enter a valid email!",
      });
    }
    if (password.length < 8) {
      return resp.json({
        success: false,
        message: "Password must be strong",
      });
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = createToken(user._id);
    resp.json({ success: true, token });
  } catch (error) {
    console.log(error);
    resp.json({ success: false, message: "Error registerUser" });
  }
};

export { loginUser, registerUser, createToken };
