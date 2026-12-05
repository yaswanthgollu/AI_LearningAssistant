import { Router } from "express";
import { uploadMaterial, listMaterials, getMaterialById } from "../controllers/materialController.js";
import { uploadStudyFile } from "../middleware/upload.js";
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get("/", protect, listMaterials);
router.get("/:id", protect, getMaterialById);
router.post("/upload", protect, uploadStudyFile.single("file"), uploadMaterial);

export default router;
