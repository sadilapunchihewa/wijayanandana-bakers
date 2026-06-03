import express from "express";
import { googleLoginUser, loginUser, registerUser } from "../controllers/authController.js";

const router = express.Router();

// routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleLoginUser);


export default router;
