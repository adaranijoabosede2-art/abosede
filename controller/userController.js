import User from "../model/usermodel.js"; 
import { hashPassword, comparePassword } from "../utills/hash.js";
import { generateToken } from "../utills/token.js";

// Create new account
export const register = async (req, res) => {
  try {
    // Validate input
    const { firstName, lastName, email, password, age } = req.body;

    if (!firstName || !lastName || !email || !password || !age) 
      return res
        .status(400)
        .json({success})
        .json({ success: false, message: "Please fill all required fields" });
    

    // Check if user already existing
    const existing = await User.findOne({ email });
    if (existing) 
      return res
        .status(409)
        .json({ success: false, message: "User already exists" });
       
        // Hash password
        const hashed = await hashPassword(password);
    

    // Create new user
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashed,
      age,
    });

    res.status(200)
    .json({
      success: true,
      message: "User created successfully",
      data: new User,
    });
    
  }catch(err) {
    console.error(err.message);

  }};

// Login as a user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) 
      return res.status(400).json({ success: false, message: "Please fill all required fields" });

    // check if the email exists
    const existingUser = await User.findOne({ email });
    if (!existingUser)
      return res.status(409).json({ success: false, message: "User does not exist" });

    const isMatch = await comparePassword(password, existingUser.password);
    if (!isMatch)
      return res.status(401).json({ success: false, message: "Invalid password" });

    // generate token
    const token = generateToken(existingUser._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 3 * 60 * 60 * 1000,
    });

    res.status(200).json({ success: true, message: "Login successful" , data:existingUser, token});

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


// profile or details of a user
export const profile = async (req, res) => {
  try {
    const user = await user.findById(req.user.id).select("-password");
    if (!user)
      returnres
    .status(404)
    .json({ success: false, message: "user not found"});

    res.status(200).json({
      success: true,
      message: "profile fetched successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message});
  }

  };


