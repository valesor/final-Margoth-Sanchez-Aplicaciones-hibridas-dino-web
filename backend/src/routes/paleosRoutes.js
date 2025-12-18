import express from "express";
import {
  createPaleo,
  listPaleos,
  deletePaleo,
  getPaleo,
  updatePaleo,
} from "../controllers/paleosController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", listPaleos);
router.get("/:id", getPaleo);

router.post("/", authMiddleware, createPaleo);
router.put("/:id", authMiddleware, updatePaleo);
router.delete("/:id", authMiddleware, deletePaleo);

export default router;
