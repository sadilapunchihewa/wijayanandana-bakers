import express from "express";
import mongoose from "mongoose";
import dns from "dns";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routers/authRoutes.js";
import userRoutes from "./routers/userRoutes.js";
import productRoutes from "./routers/productRoutes.js";
import orderRoutes from "./routers/orderRoutes.js";
import mealRoutes from "./routers/mealRoutes.js";
import bakeryProductRoutes from "./routers/bakeryProductRoutes.js";
import reviewRoutes from "./routers/reviewRoutes.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/bakery-products", bakeryProductRoutes);
app.use("/api/reviews", reviewRoutes);


// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/wijayanandanaDB";

mongoose.connect(MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    if (MONGO_URI.startsWith("mongodb+srv://")) {
        console.error("Check Atlas network access, IP whitelist, DNS support, and credentials.");
    } else {
        console.error("Check that MongoDB is running locally and the connection string is correct.");
    }
});
