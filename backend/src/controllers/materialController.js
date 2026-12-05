import Material from "../models/Material.js";
import { extractTextFromFile } from "../services/pdfService.js";

export async function uploadMaterial(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No study file uploaded." });
    }

    const parsed = await extractTextFromFile(req.file);
    const extractedText =
      typeof parsed === "string" ? parsed : parsed?.extractedText || "";
    const charCount =
      typeof parsed === "object" && typeof parsed?.charCount === "number"
        ? parsed.charCount
        : extractedText.length;

    const title = req.file.originalname.replace(/\.[^/.]+$/, "");

    const savedMaterial = await Material.create({
      userId: req.userId,
      title,
      fileName: parsed?.fileName || req.file.originalname,
      mimeType: parsed?.mimeType || req.file.mimetype,
      content: extractedText,
      charCount,
    });

    res.status(201).json({
      id: savedMaterial._id,
      title: savedMaterial.title,
      fileName: savedMaterial.fileName,
      charCount: savedMaterial.charCount,
      content: savedMaterial.content,
      createdAt: savedMaterial.createdAt,
    });
  } catch (error) {
    next(error);
  }
}

export async function listMaterials(req, res, next) {
  try {
    const materials = await Material.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .select("title fileName charCount content createdAt");
    res.json({ materials });
  } catch (error) {
    next(error);
  }
}

export async function getMaterialById(req, res, next) {
  try {
    const material = await Material.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!material) {
      return res.status(404).json({ error: "Material not found." });
    }
    res.json({ material });
  } catch (error) {
    next(error);
  }
}
