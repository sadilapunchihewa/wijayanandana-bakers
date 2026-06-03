import express from "express";
import {
  listOrders,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../controllers/orderController.js";
import adminOnly from "../middlewares/adminMiddleware.js";
import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protect, adminOnly, listOrders);
router.post("/", createOrder);
router.put("/:id", protect, adminOnly, updateOrder);
router.delete("/:id", protect, adminOnly, deleteOrder);

export default router;
