import dns from "dns";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { ADMIN_EMAIL, normalizeEmail } from "../config/admin.js";
import User from "../models/user.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
dotenv.config();

const password = process.env.ADMIN_PASSWORD || process.argv[2];
const email = normalizeEmail(process.env.ADMIN_EMAIL || process.argv[3] || ADMIN_EMAIL);

if (!password) {
  console.error("Missing password. Set ADMIN_PASSWORD or pass it as the first argument.");
  process.exit(1);
}

if (!process.env.MONGO_URI) {
  console.error("MONGO_URI is not configured.");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 15000,
  });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.findOneAndUpdate(
    { email },
    { $set: { password: hashedPassword } },
    { new: true }
  );

  if (!user) {
    console.error(`No user found for ${email}. Register this email first, then run the reset again.`);
    process.exitCode = 1;
  } else {
    const verified = await bcrypt.compare(password, user.password);
    console.log(
      JSON.stringify(
        {
          success: verified,
          message: verified ? "Admin password reset complete." : "Password reset verification failed.",
          email: user.email,
        },
        null,
        2
      )
    );
    process.exitCode = verified ? 0 : 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
