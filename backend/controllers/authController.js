import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { isAdminEmail, normalizeEmail } from "../config/admin.js";
import User from "../models/user.js";

const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign(
    {
      id: user._id,
      email: normalizeEmail(user.email),
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const sanitizeUser = (userDoc) => ({
  _id: userDoc._id,
  name: userDoc.name,
  email: normalizeEmail(userDoc.email),
  isAdmin: isAdminEmail(userDoc.email),
  createdAt: userDoc.createdAt,
  updatedAt: userDoc.updatedAt,
});

const verifyGoogleToken = async (credential) => {
  const googleClientId = process.env.GOOGLE_CLIENT_ID;

  if (!googleClientId) {
    throw new Error("GOOGLE_CLIENT_ID is not configured");
  }

  const response = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
  );
  const profile = await response.json();

  if (!response.ok) {
    throw new Error(profile?.error_description || "Invalid Google token");
  }

  if (profile.aud !== googleClientId) {
    throw new Error("Google client ID does not match");
  }

  if (profile.email_verified !== "true") {
    throw new Error("Google email is not verified");
  }

  return {
    googleId: profile.sub,
    name: profile.name || profile.email,
    email: normalizeEmail(profile.email),
  };
};


// REGISTER
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!name || !normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    // check user
    const userExists = await User.findOne({ email: normalizedEmail });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
    });
    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token,
      user: sanitizeUser(user),
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// LOGIN
const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;
    const normalizedEmail = normalizeEmail(email);

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // check email
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: sanitizeUser(user),
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const googleLoginUser = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Google credential is required",
      });
    }

    const googleProfile = await verifyGoogleToken(credential);
    let user = await User.findOne({ email: googleProfile.email });

    if (!user) {
      const generatedPassword = await bcrypt.hash(
        `${googleProfile.googleId}:${Date.now()}:${Math.random()}`,
        10
      );

      user = await User.create({
        name: googleProfile.name,
        email: googleProfile.email,
        password: generatedPassword,
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      success: true,
      message: "Google login successful",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message,
    });
  }
};

export {
  generateToken,
  registerUser,
  loginUser,
  googleLoginUser,
};
