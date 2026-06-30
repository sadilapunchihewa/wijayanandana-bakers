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
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/wijayanandanaDB";
const mongoOptions = {
    serverSelectionTimeoutMS: 15000,
};

if (process.env.MONGO_TLS_ALLOW_INVALID_CERTIFICATES === "true") {
    mongoOptions.tlsAllowInvalidCertificates = true;
}

// Middleware
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        server: "online",
        database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    });
});

app.use("/api", (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            success: false,
            message: "Database unavailable. Check your MongoDB connection and try again.",
        });
    }

    next();
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/meals", mealRoutes);
app.use("/api/bakery-products", bakeryProductRoutes);
app.use("/api/reviews", reviewRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// MongoDB Connection
mongoose.connect(MONGO_URI, mongoOptions)
.then(() => {
    console.log("MongoDB connected");
})
.catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    if (MONGO_URI.startsWith("mongodb+srv://")) {
        console.error("Check Atlas network access, IP whitelist, DNS support, and credentials.");
    } else {
        console.error("Check that MongoDB is running locally and the connection string is correct.");
    }
});
