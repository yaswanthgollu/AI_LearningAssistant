import { Router } from "express";
import { uploadMaterial, listMaterials, getMaterialById } from "../controllers/materialController.js";
import { uploadStudyFile } from "../middleware/upload.js";

const router = Router();

router.get("/", listMaterials);
router.get("/:id", getMaterialById);
router.post("/upload", uploadStudyFile.single("file"), uploadMaterial);

export default router;
