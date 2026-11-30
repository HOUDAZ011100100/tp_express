import express from "express";
import {
  getAllCategories,
  getCategorieById,
  addCategorie,
} from "../controllers/categorieController.js";

const router = express.Router();

router.get("/", getAllCategories);
router.get("/:id", getCategorieById);
router.post("/", addCategorie);

export default router;