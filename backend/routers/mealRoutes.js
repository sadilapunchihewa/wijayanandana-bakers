import express from "express";
import {
  listMeals,
  createMeal,
  updateMeal,
  deleteMeal,
} from "../controllers/mealController.js";
import adminOnly from "../middlewares/adminMiddleware.js";
import protect from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", listMeals);
router.post("/", protect, adminOnly, createMeal);
router.put("/:id", protect, adminOnly, updateMeal);
router.delete("/:id", protect, adminOnly, deleteMeal);

export default router;
