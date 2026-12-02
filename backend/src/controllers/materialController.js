import { extractTextFromFile } from "../services/pdfService.js";

export async function uploadMaterial(req, res, next) {
  try {
    const result = await extractTextFromFile(req.file);

    res.status(201).json({
      id: Date.now().toString(),
      title: result.fileName.replace(/\.(pdf|txt|md)$/i, ""),
      fileName: result.fileName,
      charCount: result.charCount,
      content: result.extractedText,
    });
  } catch (error) {
    error.status = error.status || 400;
    next(error);
  }
}
