import { Router } from "express";
import { uploadMaterial } from "../controllers/materialController.js";
import { uploadStudyFile } from "../middleware/upload.js";

const router = Router();

router.post("/upload", uploadStudyFile.single("file"), uploadMaterial);

export default router;
