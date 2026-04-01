import { Router } from "express";
import { protect, requireRole } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { createDoubtRules, statusRules } from "../validators/doubtValidators.js";
import { listDoubts, createDoubt, updateStatus, deleteDoubt } from "../controllers/doubtController.js";

const router = Router();

router.get("/", protect, listDoubts);
router.post("/", protect, requireRole("student"), createDoubtRules, validate, createDoubt);

// Teacher actions
router.put("/:id/status", protect, requireRole("teacher"), statusRules, validate, updateStatus);
router.delete("/:id", protect, requireRole("teacher"), deleteDoubt);

export default router;
