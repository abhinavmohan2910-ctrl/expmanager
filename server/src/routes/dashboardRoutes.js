import express from "express";
import { exportCsv, getDashboard } from "../controllers/dashboardController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.get("/", getDashboard);
router.get("/export", exportCsv);

export default router;
