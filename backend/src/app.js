import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import multer from "multer";
import chatRoutes from "./routes/chatRoutes.js";
import materialRoutes from "./routes/materialRoutes.js";
import studyToolsRoutes from "./routes/studyToolsRoutes.js";
import authRoutes from './routes/authRoutes.js';

const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "2mb" }));

const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 25, // 25 requests per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a moment and try again." },
});

// Mount the chat routes with the rate limiter
app.use("/api/chat", apiLimiter, chatRoutes);
// Mount the material routes
app.use("/api/materials", materialRoutes);
// Mount the study tools routes
app.use('/api/study-tools', apiLimiter, studyToolsRoutes);
// Mount auth routes
app.use("/api/auth", authRoutes);

// api health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "AI learning assistant is running." });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);
  if (err instanceof multer.MulterError) {
    return res.status(400).json({ error: `Upload error: ${err.message}` });
  }
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error",
  });
});

export default app;
