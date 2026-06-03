import express from "express";
import {
  listBakeryProducts,
  createBakeryProduct,
  updateBakeryProduct,
  deleteBakeryProduct,
} from "../controllers/bakeryProductController.js";
import adminOnly from "../middlewares/adminMiddleware.js";
import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", listBakeryProducts);
router.post("/", protect, adminOnly, createBakeryProduct);
router.put("/:id", protect, adminOnly, updateBakeryProduct);
router.delete("/:id", protect, adminOnly, deleteBakeryProduct);

export default router;
