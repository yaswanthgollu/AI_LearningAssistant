import { PDFParse } from "pdf-parse";

export async function extractTextFromFile(file) {
  if (!file) {
    throw new Error("No file provided.");
  }

  let rawText = "";

  if (file.mimetype === "application/pdf") {
    const parser = new PDFParse({ data: file.buffer });
    try {
      const parsed = await parser.getText();
      rawText = parsed.text || "";
    } finally {
      await parser.destroy();
    }
  } else {
    rawText = file.buffer.toString("utf-8");
  }

  // Collapse excessive blank lines/spaces while preserving readability
  const cleanedText = rawText
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (!cleanedText) {
    throw new Error(
      "Could not extract readable text from this file (it may be a scanned image PDF).",
    );
  }

  return {
    fileName: file.originalname,
    mimeType: file.mimetype,
    charCount: cleanedText.length,
    extractedText: cleanedText,
  };
}
