import express from "express";
import {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import adminOnly from "../middlewares/adminMiddleware.js";
import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", listProducts);
router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

export default router;
